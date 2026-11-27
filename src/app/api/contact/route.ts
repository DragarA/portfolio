import { NextResponse } from 'next/server';

interface ContactPayload {
  inquiryType?: string;
  email?: string;
  name?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const email = body.email?.trim() ?? '';
    const message = body.message?.trim() ?? '';
    const inquiryType = body.inquiryType?.trim() || 'General Inquiry';
    const name = body.name?.trim() || 'Website Visitor';

    if (!email || !email.includes('@') || message.length < 5) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email and a short message.' },
        { status: 400 }
      );
    }

    // Optional: wire Resend on Vercel by setting RESEND_API_KEY + CONTACT_TO_EMAIL env vars
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'anzedragar12@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio · ${inquiryType}] from ${name}`,
          text: `From: ${name} <${email}>\nType: ${inquiryType}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Resend error:', errText);
        return NextResponse.json(
          { ok: false, error: 'Email delivery failed. Please email directly instead.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: 'resend' });
    }

    // Graceful preview/dev mode when RESEND_API_KEY isn't configured yet
    return NextResponse.json({
      ok: true,
      mode: 'demo',
      note: 'Set RESEND_API_KEY in Vercel env vars to deliver emails automatically.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
