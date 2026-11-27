'use client';

import React, { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AI_WORKFLOW,
  ArtifactId,
  EXPERIENCE,
  PHOTOS,
  PROFILE,
  REPOS,
  THREADS,
} from '@/data/portfolio';

interface ArtifactContentProps {
  artifactId: ArtifactId;
  viewMode: 'preview' | 'json';
  onNavigateArtifact: (id: ArtifactId) => void;
}

function getArtifactJson(id: ArtifactId): unknown {
  switch (id) {
    case 'overview':
      return {
        name: PROFILE.name,
        title: PROFILE.title,
        location: PROFILE.location,
        availability: PROFILE.availability,
        stats: PROFILE.stats,
        skills: PROFILE.skills,
        education: PROFILE.education,
      };
    case 'ai-workflow':
      return AI_WORKFLOW;
    case 'vyne':
      return EXPERIENCE.find((e) => e.id === 'povio-vyne');
    case 'rider':
      return REPOS.find((r) => r.name === 'rider-app');
    case 'repos':
      return { github: PROFILE.links.github, repositories: REPOS };
    case 'experience':
      return { timeline: EXPERIENCE, education: PROFILE.education };
    case 'photos':
      return {
        camera: 'Sony α7 III (ILCE-7M3)',
        photos: PHOTOS,
      };
    case 'contact':
      return {
        email: PROFILE.email,
        location: PROFILE.location,
        availability: PROFILE.availability,
        links: PROFILE.links,
        endpoint: '/api/contact',
      };
  }
}

export function ArtifactContent({
  artifactId,
  viewMode,
  onNavigateArtifact,
}: ArtifactContentProps) {
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [repoFilter, setRepoFilter] = useState<'all' | 'app' | 'utility'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + PHOTOS.length) % PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  // Contact form state
  const [inquiryType, setInquiryType] = useState('Freelance / Architecture Consulting');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  if (viewMode === 'json') {
    const serialized = JSON.stringify(getArtifactJson(artifactId), null, 2);
    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(serialized);
        setCopiedJson(true);
        setTimeout(() => setCopiedJson(false), 1800);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    };

    return (
      <div className="json-wrap">
        <button className="json-copy-btn" onClick={handleCopy} type="button">
          {copiedJson ? <Check size={12} /> : <Copy size={12} />}
          {copiedJson ? 'Copied' : 'Copy JSON'}
        </button>
        <pre className="json-pre">{serialized}</pre>
      </div>
    );
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitState(null);

    try {
      const targetUrl = PROFILE.contactFormEndpoint || '/api/contact';
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          inquiryType,
          name: senderName,
          email: senderEmail,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; mode?: string; error?: string };

      if (!res.ok || data.ok === false) {
        setSubmitState({
          type: 'error',
          text: data.error || 'Could not send message. Please email directly below.',
        });
      } else if (data.mode === 'demo') {
        setSubmitState({
          type: 'success',
          text: 'Form validated cleanly! Add RESEND_API_KEY in Vercel env vars to deliver directly to your inbox.',
        });
        setMessage('');
      } else {
        setSubmitState({
          type: 'success',
          text: 'Message sent — Anže typically replies within 24 hours (CET).',
        });
        setSenderName('');
        setSenderEmail('');
        setMessage('');
      }
    } catch {
      setSubmitState({
        type: 'error',
        text: 'Network error while sending. You can copy the email address below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  switch (artifactId) {
    case 'overview':
      return (
        <div>
          <div className="doc-eyebrow">Profile Dossier</div>
          <div className="profile-hero-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PROFILE.avatarUrl} alt={PROFILE.name} className="profile-photo-lg" />
            <div>
              <h1 className="doc-h1" style={{ marginBottom: 2 }}>
                {PROFILE.name}
              </h1>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                {PROFILE.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>
                {PROFILE.location}
              </div>
            </div>
          </div>

          <p className="doc-sub">{PROFILE.tagline}</p>

          <div className="stat-grid">
            {PROFILE.stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-val">{s.value}</div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="section-label">Core Daily Stack</div>
          <div className="pill-row">
            {PROFILE.skills.coreDaily.map((skill) => (
              <span className="tag accent" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <div className="section-label">Backend, Data &amp; Cloud</div>
          <div className="pill-row">
            {PROFILE.skills.backendAndCloud.map((skill) => (
              <span className="tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <div className="section-label">Education &amp; Certification</div>
          {PROFILE.education.map((edu) => (
            <div className="doc-card" key={edu.title}>
              <div className="doc-card-head">
                <span className="doc-card-title">{edu.title}</span>
                <span className="doc-card-meta">{edu.year}</span>
              </div>
              <p className="doc-card-body">{edu.institution}</p>
            </div>
          ))}

          <div className="section-label">What I Take On</div>
          <ul className="bullet-list">
            {PROFILE.services.map((svc) => (
              <li key={svc}>{svc}</li>
            ))}
          </ul>

          <div className="cta-row">
            <a className="primary-btn" href={PROFILE.resumeUrl} download>
              <Download size={15} /> Download Resume PDF
            </a>
            <button
              className="secondary-btn"
              type="button"
              onClick={() => onNavigateArtifact('contact')}
            >
              Get in Touch
            </button>
          </div>
        </div>
      );

    case 'ai-workflow':
      return (
        <div>
          <div className="doc-eyebrow">2026 · Current Focus</div>
          <h1 className="doc-h1">{AI_WORKFLOW.headline}</h1>
          <p className="doc-sub">{AI_WORKFLOW.subheadline}</p>

          <div className="doc-card" style={{ borderColor: 'var(--accent-border)' }}>
            <div className="doc-card-head">
              <span
                className="doc-card-title"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Sparkles size={14} style={{ color: 'var(--accent)' }} /> Engineering Philosophy
              </span>
              <span className="tag green">Current Role</span>
            </div>
            <p className="doc-card-body">{AI_WORKFLOW.philosophy}</p>
          </div>

          <div className="section-label">How I Work With AI Tooling</div>
          {AI_WORKFLOW.pillars.map((pillar) => (
            <div className="doc-card" key={pillar.title}>
              <div className="doc-card-head">
                <span className="doc-card-title">{pillar.title}</span>
                <span className="doc-card-meta">{pillar.tag}</span>
              </div>
              <p className="doc-card-body">{pillar.description}</p>
            </div>
          ))}

          <div className="section-label">AI &amp; Modern Tooling Stack</div>
          <div className="pill-row">
            {PROFILE.skills.aiAndTooling.map((item) => (
              <span className="tag accent" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="cta-row">
            <button
              className="primary-btn"
              type="button"
              onClick={() => onNavigateArtifact('rider')}
            >
              Inspect Spec-Driven Repo (rider-app)
            </button>
          </div>
        </div>
      );

    case 'vyne':
      return (
        <div>
          <div className="doc-eyebrow">Production Case Study · Jan 2022 – Early 2026</div>
          <h1 className="doc-h1">Vyne Dental SaaS</h1>
          <p className="doc-sub">
            Lead Backend Engineer at Povio Inc · Multi-tenant dental clinic platform
          </p>

          <div className="arch-box">
            <svg viewBox="0 0 380 156" width="100%" xmlns="http://www.w3.org/2000/svg">
              <rect
                x="6"
                y="14"
                width="98"
                height="46"
                rx="8"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />
              <text
                x="55"
                y="34"
                textAnchor="middle"
                fill="var(--text)"
                fontSize="10.5"
                fontWeight="600"
              >
                Web &amp; Widgets
              </text>
              <text
                x="55"
                y="49"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
              >
                2,000+ clinics
              </text>

              <line
                x1="104"
                y1="37"
                x2="136"
                y2="37"
                stroke="var(--text-muted)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />

              <rect
                x="136"
                y="8"
                width="112"
                height="58"
                rx="8"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text
                x="192"
                y="33"
                textAnchor="middle"
                fill="var(--text)"
                fontSize="11"
                fontWeight="600"
              >
                5+ Core APIs
              </text>
              <text
                x="192"
                y="50"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
              >
                Node.js · TS · AWS ECS
              </text>

              <line
                x1="248"
                y1="37"
                x2="276"
                y2="37"
                stroke="var(--text-muted)"
                strokeWidth="1.2"
              />

              <rect
                x="276"
                y="14"
                width="98"
                height="46"
                rx="8"
                fill="var(--green-soft)"
                stroke="var(--green)"
                strokeWidth="1.2"
              />
              <text
                x="325"
                y="34"
                textAnchor="middle"
                fill="var(--text)"
                fontSize="10.5"
                fontWeight="600"
              >
                PostgreSQL
              </text>
              <text
                x="325"
                y="49"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
              >
                Multi-tenant RDS
              </text>

              <line
                x1="192"
                y1="66"
                x2="192"
                y2="96"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />

              <rect
                x="56"
                y="96"
                width="268"
                height="48"
                rx="8"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text
                x="190"
                y="117"
                textAnchor="middle"
                fill="var(--text)"
                fontSize="10.5"
                fontWeight="600"
              >
                AWS SNS / SQS Async Workers
              </text>
              <text
                x="190"
                y="133"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
              >
                Notifications · Recall Campaigns · CloudWatch
              </text>
            </svg>
          </div>

          <div className="section-label">What I Owned</div>
          <ul className="bullet-list">
            {EXPERIENCE.find((e) => e.id === 'povio-vyne')?.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <div className="section-label">Production Stack</div>
          <div className="pill-row">
            {EXPERIENCE.find((e) => e.id === 'povio-vyne')?.stack.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      );

    case 'rider': {
      const repo = REPOS.find((r) => r.name === 'rider-app')!;
      return (
        <div>
          <div className="doc-eyebrow">Featured Public Repo · TypeScript</div>
          <h1 className="doc-h1">{repo.displayName}</h1>
          <p className="doc-sub">{repo.description}</p>

          <div className="arch-box">
            <svg viewBox="0 0 380 154" width="100%" xmlns="http://www.w3.org/2000/svg">
              <rect
                x="6"
                y="14"
                width="104"
                height="46"
                rx="8"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />
              <text x="58" y="34" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600">
                React + MapLibre
              </text>
              <text x="58" y="49" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8">
                OpenFreeMap tiles
              </text>

              <line x1="110" y1="37" x2="140" y2="37" stroke="var(--text-muted)" strokeWidth="1.2" />

              <rect
                x="140"
                y="10"
                width="100"
                height="54"
                rx="8"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text x="190" y="33" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">
                Hono TS API
              </text>
              <text x="190" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8">
                Form + NL prompts
              </text>

              <line x1="240" y1="37" x2="270" y2="37" stroke="var(--text-muted)" strokeWidth="1.2" />

              <rect
                x="270"
                y="14"
                width="104"
                height="46"
                rx="8"
                fill="var(--green-soft)"
                stroke="var(--green)"
                strokeWidth="1.2"
              />
              <text x="322" y="34" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600">
                GraphHopper
              </text>
              <text x="322" y="49" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8">
                Self-hosted round_trip
              </text>

              <path
                d="M 190 64 L 190 80 M 99 80 L 281 80 M 99 80 L 99 96 M 281 80 L 281 96"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />

              <rect
                x="14"
                y="96"
                width="170"
                height="48"
                rx="8"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text x="99" y="116" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600">
                PostgreSQL + PostGIS
              </text>
              <text x="99" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.6">
                Drizzle ORM · Spatial POIs
              </text>

              <rect
                x="196"
                y="96"
                width="170"
                height="48"
                rx="8"
                fill="var(--surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <text x="281" y="116" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600">
                OpenRouter LLM
              </text>
              <text x="281" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.6">
                Natural-language prompts
              </text>
            </svg>
          </div>

          <div className="section-label">Key Engineering Decisions</div>
          <ul className="bullet-list">
            <li>Self-hosted GraphHopper engine using native round-trip scenic routing with zero paid map tokens</li>
            <li>Dual route generation endpoints: structured form API plus natural-language prompts via OpenRouter</li>
            <li>PostgreSQL + PostGIS spatial storage managed through Drizzle ORM with live POI moderation</li>
            <li>Spec-driven architecture documented in PROJECT_SPEC.md and verified live end-to-end</li>
          </ul>

          <div className="section-label">Tech Stack</div>
          <div className="pill-row">
            {repo.stack.map((s) => (
              <span className="tag accent" key={s}>
                {s}
              </span>
            ))}
          </div>

          <div className="cta-row">
            <a className="primary-btn" href={repo.url} target="_blank" rel="noreferrer">
              View on GitHub <ExternalLink size={14} />
            </a>
            <button
              className="secondary-btn"
              type="button"
              onClick={() => onNavigateArtifact('repos')}
            >
              All 7 Repos
            </button>
          </div>
        </div>
      );
    }

    case 'repos': {
      const visible = REPOS.filter((r) => {
        if (repoFilter === 'all') return true;
        if (repoFilter === 'app') return r.category === 'flagship' || r.category === 'app';
        return r.category === 'utility';
      });

      return (
        <div>
          <div className="doc-eyebrow">Public Repositories · DragarA</div>
          <h1 className="doc-h1">Built in the Open</h1>
          <p className="doc-sub">
            Full-stack apps, contract-first monorepos, and daily developer utilities.
          </p>

          <div className="filter-row">
            <button
              type="button"
              className={`filter-pill ${repoFilter === 'all' ? 'active' : ''}`}
              onClick={() => setRepoFilter('all')}
            >
              All ({REPOS.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${repoFilter === 'app' ? 'active' : ''}`}
              onClick={() => setRepoFilter('app')}
            >
              Apps &amp; APIs (4)
            </button>
            <button
              type="button"
              className={`filter-pill ${repoFilter === 'utility' ? 'active' : ''}`}
              onClick={() => setRepoFilter('utility')}
            >
              Swift &amp; Raycast (3)
            </button>
          </div>

          {visible.map((repo) => (
            <div className="doc-card" key={repo.name}>
              <div className="doc-card-head">
                <span className="doc-card-title">{repo.displayName}</span>
                <span className="doc-card-meta">{repo.language}</span>
              </div>
              <p className="doc-card-body">{repo.description}</p>
              <div className="pill-row" style={{ marginTop: 9 }}>
                {repo.stack.slice(0, 4).map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a
                className="doc-card-link"
                href={repo.url}
                target="_blank"
                rel="noreferrer"
              >
                github.com/DragarA/{repo.name} <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      );
    }

    case 'experience':
      return (
        <div>
          <div className="doc-eyebrow">Career Timeline · Feb 2016 – Present</div>
          <h1 className="doc-h1">10 Years Shipping</h1>
          <p className="doc-sub">
            From enterprise C#/.NET and high-scale AWS backends to AI-accelerated full-stack engineering.
          </p>

          {EXPERIENCE.map((role) => (
            <div
              className="doc-card"
              key={role.id}
              style={role.current ? { borderColor: 'var(--accent-border)' } : undefined}
            >
              <div className="doc-card-head">
                <span className="doc-card-title">{role.role}</span>
                <span className="doc-card-meta">{role.period}</span>
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: role.current ? 'var(--accent)' : 'var(--text-muted)',
                  marginBottom: 8,
                  fontWeight: 500,
                }}
              >
                {role.company} · {role.location}
              </div>
              <p className="doc-card-body" style={{ marginBottom: 9 }}>
                {role.summary}
              </p>
              <ul className="bullet-list" style={{ marginBottom: 10 }}>
                {role.highlights.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="pill-row">
                {role.stack.map((tech) => (
                  <span className={`tag ${role.current ? 'accent' : ''}`} key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="section-label">Education &amp; Certification</div>
          {PROFILE.education.map((edu) => (
            <div className="doc-card" key={edu.title}>
              <div className="doc-card-head">
                <span className="doc-card-title">{edu.title}</span>
                <span className="doc-card-meta">{edu.year}</span>
              </div>
              <p className="doc-card-body">{edu.institution}</p>
            </div>
          ))}
        </div>
      );

    case 'photos': {
      const activePhoto = lightboxIndex !== null ? PHOTOS[lightboxIndex] : null;
      return (
        <div>
          <div className="doc-eyebrow">Personal · Off the Clock</div>
          <h1 className="doc-h1">Through the Lens</h1>
          <p className="doc-sub">
            A few favorite frames — travel, night exposures, and my Australian Shepherd. Click any photo to view full-size.
          </p>

          <div className="photo-grid">
            {PHOTOS.map((photo, idx) => (
              <button
                type="button"
                className={`photo-card ${photo.wide ? 'wide' : ''}`}
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
              >
                <div className="photo-thumb">
                  {photo.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                  ) : (
                    <>
                      <Camera size={20} />
                      <span style={{ fontSize: 11, marginTop: 6 }}>Photo slot ready</span>
                    </>
                  )}
                </div>
                <div className="photo-meta">
                  <div className="photo-title">{photo.title}</div>
                  <div className="photo-exif">{photo.meta}</div>
                </div>
              </button>
            ))}
          </div>

          {activePhoto && activePhoto.src && (
            <div
              className="lightbox-overlay"
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              onClick={() => setLightboxIndex(null)}
            >
              <div
                className="lightbox-frame"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={(e) => setTouchStartX(e.changedTouches[0]?.clientX ?? null)}
                onTouchEnd={(e) => {
                  if (touchStartX === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX;
                  const delta = endX - touchStartX;
                  setTouchStartX(null);
                  if (Math.abs(delta) < 45) return;
                  setLightboxIndex((i) => {
                    if (i === null) return 0;
                    return delta < 0
                      ? (i + 1) % PHOTOS.length
                      : (i - 1 + PHOTOS.length) % PHOTOS.length;
                  });
                }}
              >
                <button
                  type="button"
                  className="lightbox-close"
                  aria-label="Close photo"
                  onClick={() => setLightboxIndex(null)}
                >
                  <X size={18} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav prev"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i === null ? 0 : (i - 1 + PHOTOS.length) % PHOTOS.length
                    )
                  }
                >
                  <ChevronLeft size={20} />
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="lightbox-img"
                />
                <button
                  type="button"
                  className="lightbox-nav next"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i === null ? 0 : (i + 1) % PHOTOS.length
                    )
                  }
                >
                  <ChevronRight size={20} />
                </button>
                <div className="lightbox-caption">
                  <div>
                    <div className="lightbox-title">{activePhoto.title}</div>
                    <div className="lightbox-sub">{activePhoto.caption}</div>
                  </div>
                  <span className="tag">{activePhoto.meta}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    case 'contact':
      return (
        <div>
          <div className="doc-eyebrow">Direct Inquiry</div>
          <h1 className="doc-h1">Let&apos;s Talk</h1>
          <p className="doc-sub">
            Based in Slovenia (CET). Open to selective freelance / architecture consulting and
            compelling engineering roles.
          </p>

          <form onSubmit={handleContactSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="inquiryType">
                Inquiry type
              </label>
              <select
                id="inquiryType"
                className="form-input"
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
              >
                <option>Freelance / Architecture Consulting</option>
                <option>Full-Time Full Stack / Lead Backend Role</option>
                <option>Technical Chat / Coffee</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="senderName">
                Your name
              </label>
              <input
                id="senderName"
                className="form-input"
                type="text"
                placeholder="Jane Doe"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="senderEmail">
                Your email
              </label>
              <input
                id="senderEmail"
                className="form-input"
                type="email"
                placeholder="jane@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">
                What are you building?
              </label>
              <textarea
                id="message"
                className="form-input"
                rows={4}
                placeholder="Share a quick overview of the system, timeline, or role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button className="primary-btn" type="submit" disabled={submitting}>
              <Send size={14} /> {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {submitState && (
            <div className={`status-banner ${submitState.type}`}>{submitState.text}</div>
          )}

          <div className="section-label">Direct Channels</div>
          <div className="cta-row" style={{ marginTop: 0 }}>
            <button className="secondary-btn" type="button" onClick={handleCopyEmail} style={{ flex: 1 }}>
              {copiedEmail ? <Check size={14} /> : <Mail size={14} />}
              {copiedEmail ? 'Email Copied' : PROFILE.email}
            </button>
          </div>
          <div className="cta-row" style={{ marginTop: 8 }}>
            <a
              className="secondary-btn"
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1 }}
            >
              LinkedIn <ExternalLink size={13} />
            </a>
            <a
              className="secondary-btn"
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1 }}
            >
              GitHub <ExternalLink size={13} />
            </a>
          </div>
        </div>
      );
  }
}

export function getArtifactHeading(id: ArtifactId): string {
  return THREADS[id].artifactTitle;
}
