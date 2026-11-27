import { ArtifactId, PROFILE, THREADS } from '../data/portfolio';

export interface RouterResponse {
  reply: string;
  artifactId: ArtifactId | null;
  suggestions: string[];
  matchedRule?: string;
}

interface IntentRule {
  id: string;
  artifactId: ArtifactId;
  keywords: string[];
  phrases?: string[];
  weight?: number;
  customReply?: string;
  suggestions?: string[];
}

const SLASH_MAP: Record<string, ArtifactId> = {
  '/overview': 'overview',
  '/about': 'overview',
  '/cv': 'overview',
  '/resume': 'overview',
  '/stack': 'overview',
  '/skills': 'overview',
  '/ai': 'ai-workflow',
  '/workflow': 'ai-workflow',
  '/tooling': 'ai-workflow',
  '/vyne': 'vyne',
  '/dental': 'vyne',
  '/povio': 'vyne',
  '/rider': 'rider',
  '/ride': 'rider',
  '/repos': 'repos',
  '/github': 'repos',
  '/projects': 'repos',
  '/experience': 'experience',
  '/career': 'experience',
  '/work': 'experience',
  '/photos': 'photos',
  '/photo': 'photos',
  '/dog': 'photos',
  '/contact': 'contact',
  '/hire': 'contact',
  '/email': 'contact',
};

const INTENT_RULES: IntentRule[] = [
  {
    id: 'ai-tooling',
    artifactId: 'ai-workflow',
    phrases: ['ai tooling', 'ai workflow', 'ai agent', 'coding agent', 'current role', 'full stack', '2026', 'llm', 'openrouter', 'claude code', 'codex'],
    keywords: ['ai', 'agent', 'agentic', 'prompt', 'claude', 'codex', 'openrouter', 'copilot', 'fullstack', 'current', 'now', 'today'],
    weight: 1.3,
  },
  {
    id: 'contact-hire',
    artifactId: 'contact',
    phrases: ['get in touch', 'reach out', 'work together', 'available for', 'contact form', 'freelance rate'],
    keywords: ['contact', 'hire', 'freelance', 'consulting', 'email', 'reach', 'message', 'available', 'availability', 'rate', 'book', 'opportunity', 'role'],
    weight: 1.25,
  },
  {
    id: 'vyne-dental',
    artifactId: 'vyne',
    phrases: ['vyne dental', 'dental clinic', 'dental saas', 'multi-tenant', 'millions of requests'],
    keywords: ['vyne', 'dental', 'povio', 'clinic', 'clinics', 'sqs', 'sns', 'ecs', 'scale', 'scaling', 'distributed', 'scheduling', 'aws', 'cloudwatch', 'sentry'],
    weight: 1.15,
  },
  {
    id: 'rider-app',
    artifactId: 'rider',
    phrases: ['ride planner', 'rider app', 'rider-app', 'side project', 'favorite project', 'best project'],
    keywords: ['rider', 'ride', 'graphhopper', 'postgis', 'maplibre', 'openfreemap', 'hono', 'drizzle', 'spatial', 'map', 'maps', 'routing', 'slovenian'],
    weight: 1.2,
  },
  {
    id: 'csharp-dotnet-erp',
    artifactId: 'experience',
    phrases: ['document management', 'sql server', 'asp.net', 'legacy migration'],
    keywords: ['c#', 'csharp', '.net', 'dotnet', 'aspnet', 'rrc', 'erp', 'ocr', 'mssql', 'azure'],
    weight: 1.2,
    customReply:
      'Before focusing on TypeScript/Node.js, Anže spent nearly 6 years at RRC (2016–2021) building enterprise C# / ASP.NET Core web apps, tuning high-traffic MS SQL Server databases, and architecting an ERP Document Management System with OCR and multi-level approval workflows. I opened his 10-year timeline on the right.',
    suggestions: ['Walk me through Vyne Dental', 'What is he doing in 2026?', 'Show his GitHub repos'],
  },
  {
    id: 'education',
    artifactId: 'overview',
    phrases: ['computer science', 'university of ljubljana'],
    keywords: ['education', 'degree', 'university', 'ljubljana', 'fri', 'cert', 'certification', 'mcsd', 'microsoft', 'study', 'studied'],
    weight: 1.2,
    customReply:
      'Anže holds a B.Sc. in Computer and Information Science from the University of Ljubljana (FRI, 2018) and earned the Microsoft Certified Solutions Developer: App Builder certification in 2020. Both are listed in his Profile Dossier on the right.',
    suggestions: ['View 10-year career timeline', 'See AI-native workflow', 'Download resume / overview'],
  },
  {
    id: 'github-repos',
    artifactId: 'repos',
    phrases: ['open source', 'public repo', 'github repo', 'side projects', 'raycast extension'],
    keywords: ['github', 'repo', 'repos', 'repository', 'code', 'fotomania', 'riding-tracker', 'stable', 'ranch', 'scheduler', 'link-router', 'swift', 'raycast', 'curl', 'nestjs', 'openapi', 'sdk', 'projects', 'project'],
    weight: 1.1,
  },
  {
    id: 'experience-timeline',
    artifactId: 'experience',
    phrases: ['work history', 'career timeline', 'where have you worked', 'how many years'],
    keywords: ['experience', 'career', 'timeline', 'history', 'years', 'worked', 'jobs', 'previous', 'background', 'mentor'],
    weight: 1.0,
  },
  {
    id: 'photos-personal',
    artifactId: 'photos',
    phrases: ['off the clock', 'outside of work', 'free time', 'other interests'],
    keywords: ['photo', 'photos', 'photography', 'camera', 'dog', 'hobby', 'hobbies', 'personal', 'interests', 'fun', 'gallery'],
    weight: 1.2,
  },
  {
    id: 'overview-cv-stack',
    artifactId: 'overview',
    phrases: ['tech stack', 'download resume', 'who is', 'about anze'],
    keywords: ['overview', 'about', 'summary', 'cv', 'resume', 'pdf', 'stack', 'skills', 'technologies', 'postgres', 'postgresql', 'typescript', 'node', 'react', 'next', 'docker', 'slovenia'],
    weight: 0.95,
  },
];

export function getThreadInit(id: ArtifactId): RouterResponse {
  const thread = THREADS[id];
  return {
    reply: thread.defaultReply,
    artifactId: id,
    suggestions: thread.followUps,
    matchedRule: `thread:${id}`,
  };
}

export function resolvePrompt(rawInput: string): RouterResponse {
  const trimmed = rawInput.trim();
  const q = trimmed.toLowerCase();

  // 1. Slash commands
  if (q.startsWith('/')) {
    const cmd = q.split(/\s+/)[0];
    if (cmd === '/help') {
      return {
        reply:
          'Available commands: /overview, /ai, /vyne, /rider, /repos, /experience, /photos, /contact. You can also ask normal questions about Anže’s stack, 2026 AI-accelerated full-stack role, AWS/PostgreSQL scale, or availability.',
        artifactId: null,
        suggestions: ['How does he use AI tooling?', 'Walk me through Vyne Dental', 'Open contact form'],
        matchedRule: 'command:/help',
      };
    }
    const mapped = SLASH_MAP[cmd];
    if (mapped) {
      return getThreadInit(mapped);
    }
  }

  // 2. Greeting check
  if (/^(hi|hello|hey|yo|sup|good morning|good afternoon|živo|zdravo)\b[!.? ]*$/i.test(trimmed)) {
    return {
      reply: `Hey! I’m a fast, deterministic guide to ${PROFILE.name}’s work (no LLM hallucinations, zero latency). Pick a thread in the sidebar or ask me about his 2026 AI-accelerated Full Stack role, his 4 years leading backend at Vyne Dental, his GitHub repos, or freelance availability.`,
      artifactId: 'overview',
      suggestions: ['How does he use AI tooling?', 'Walk me through Vyne Dental', 'Show his GitHub repos'],
      matchedRule: 'greeting',
    };
  }

  // 3. Weighted phrase + keyword scoring
  const tokens = q.replace(/[^a-z0-9#+.\-/ ]/g, ' ').split(/\s+/).filter(Boolean);
  let bestRule: IntentRule | null = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    if (rule.phrases) {
      for (const phrase of rule.phrases) {
        if (q.includes(phrase)) score += 3.2;
      }
    }
    for (const kw of rule.keywords) {
      if (tokens.includes(kw)) {
        score += 1.6;
      } else if (kw.length >= 4 && q.includes(kw)) {
        score += 1.0;
      }
    }
    score *= rule.weight ?? 1.0;
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore >= 1.0) {
    const thread = THREADS[bestRule.artifactId];
    return {
      reply: bestRule.customReply ?? thread.defaultReply,
      artifactId: bestRule.artifactId,
      suggestions: bestRule.suggestions ?? thread.followUps,
      matchedRule: `intent:${bestRule.id}`,
    };
  }

  // 4. Honest fallback (transparently deterministic)
  return {
    reply:
      'I’m a deterministic local portfolio assistant — not a live LLM — so I stick strictly to verified facts about Anže instead of making things up. Try asking about his 2026 AI-assisted Full Stack work, Vyne Dental (AWS/PostgreSQL), Slovenian Ride Planner, his C#/.NET background, or how to contact him.',
    artifactId: null,
    suggestions: [
      'How does he use AI tooling?',
      'Walk me through Vyne Dental',
      'Show Slovenian Ride Planner',
      'Open contact form',
    ],
    matchedRule: 'fallback',
  };
}
