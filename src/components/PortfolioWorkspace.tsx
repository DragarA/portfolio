'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Briefcase,
  Camera,
  Code2,
  Compass,
  Download,
  FileText,
  Layers,
  Mail,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  ArtifactId,
  PROFILE,
  SIDEBAR_ORDER,
  THREADS,
} from '@/data/portfolio';
import { getThreadInit, resolvePrompt } from '@/engine/router';
import { ArtifactContent, getArtifactHeading } from './ArtifactContent';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  displayedText?: string;
  streaming?: boolean;
  artifactId?: ArtifactId | null;
}

const ARTIFACT_ICONS: Record<ArtifactId, React.ReactNode> = {
  overview: <FileText size={16} />,
  'ai-workflow': <Sparkles size={16} />,
  vyne: <Layers size={16} />,
  rider: <Compass size={16} />,
  repos: <Code2 size={16} />,
  experience: <Briefcase size={16} />,
  photos: <Camera size={16} />,
  contact: <Mail size={16} />,
};

function makeInitialMessages(id: ArtifactId): ChatMessage[] {
  const thread = THREADS[id];
  const init = getThreadInit(id);
  return [
    {
      id: `u-init-${id}`,
      role: 'user',
      text: thread.defaultPrompt,
    },
    {
      id: `a-init-${id}`,
      role: 'assistant',
      text: init.reply,
      displayedText: init.reply,
      streaming: false,
      artifactId: init.artifactId,
    },
  ];
}

export function PortfolioWorkspace() {
  const [activeArtifact, setActiveArtifact] = useState<ArtifactId>('overview');
  const [artifactOpen, setArtifactOpen] = useState(true);
  const [artifactView, setArtifactView] = useState<'preview' | 'json'>('preview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    makeInitialMessages('overview')
  );
  const [suggestions, setSuggestions] = useState<string[]>(
    THREADS.overview.followUps
  );
  const [input, setInput] = useState('');

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const streamTimerRef = useRef<number | null>(null);

  // Sync persisted theme and responsive breakpoints
  useEffect(() => {
    const saved = window.localStorage.getItem('ad-portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.classList.toggle('light', saved === 'light');
    }

    const compactMq = window.matchMedia('(max-width: 1080px)');
    const mobileMq = window.matchMedia('(max-width: 820px)');

    const syncViewport = () => {
      setIsCompactViewport(compactMq.matches);
      setIsMobileViewport(mobileMq.matches);
    };
    syncViewport();

    // On narrow/tablet screens, start on the chat pane so visitors aren't blocked by an overlay
    if (compactMq.matches) {
      setArtifactOpen(false);
    }

    compactMq.addEventListener('change', syncViewport);
    mobileMq.addEventListener('change', syncViewport);
    return () => {
      compactMq.removeEventListener('change', syncViewport);
      mobileMq.removeEventListener('change', syncViewport);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    window.localStorage.setItem('ad-portfolio-theme', next);
    document.documentElement.classList.toggle('light', next === 'light');
  };

  const stopActiveStream = () => {
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  const streamAssistantReply = (
    userText: string,
    replyText: string,
    artifactId: ArtifactId | null,
    nextSuggestions: string[]
  ) => {
    stopActiveStream();

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: userText,
    };
    const botId = `a-${Date.now() + 1}`;
    const botMsg: ChatMessage = {
      id: botId,
      role: 'assistant',
      text: replyText,
      displayedText: '',
      streaming: true,
      artifactId,
    };

    setMessages((prev) => [
      ...prev.map((m) =>
        m.streaming ? { ...m, displayedText: m.text, streaming: false } : m
      ),
      userMsg,
      botMsg,
    ]);
    setSuggestions(nextSuggestions);

    if (artifactId) {
      setActiveArtifact(artifactId);
      setArtifactView('preview');
      // On desktop, show the artifact immediately alongside the chat.
      // On mobile/tablet, let the user read the reply first and tap the artifact card or header tab.
      if (!window.matchMedia('(max-width: 1080px)').matches) {
        setArtifactOpen(true);
      }
    }

    let cursor = 0;
    const chunkSize = 4;
    streamTimerRef.current = window.setInterval(() => {
      cursor += chunkSize;
      if (cursor >= replyText.length) {
        stopActiveStream();
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId ? { ...m, displayedText: replyText, streaming: false } : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId ? { ...m, displayedText: replyText.slice(0, cursor) } : m
          )
        );
      }
    }, 12);
  };

  const openThread = (id: ArtifactId) => {
    stopActiveStream();
    setActiveArtifact(id);
    setArtifactView('preview');
    setArtifactOpen(true);
    setMobileSidebarOpen(false);
    setMessages(makeInitialMessages(id));
    setSuggestions(THREADS[id].followUps);
  };

  const startFreshChat = () => {
    stopActiveStream();
    setMobileSidebarOpen(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        text: `Hi — I’m a deterministic local guide to ${PROFILE.name}’s portfolio. Ask me about his current 2026 Full Stack & AI-tooling work, his 4 years leading backend at Vyne Dental, his GitHub repos, or type / to jump straight to an artifact.`,
        displayedText: `Hi — I’m a deterministic local guide to ${PROFILE.name}’s portfolio. Ask me about his current 2026 Full Stack & AI-tooling work, his 4 years leading backend at Vyne Dental, his GitHub repos, or type / to jump straight to an artifact.`,
        streaming: false,
        artifactId: 'overview',
      },
    ]);
    setSuggestions([
      'How does he use AI tooling?',
      'Walk me through Vyne Dental',
      'Show Slovenian Ride Planner',
      'Open contact form',
    ]);
  };

  const handlePrompt = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    setInput('');
    const result = resolvePrompt(clean);
    streamAssistantReply(clean, result.reply, result.artifactId, result.suggestions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handlePrompt(input);
  };

  const showSlashMenu = input.startsWith('/') && !input.includes(' ');
  const filteredSlashThreads = showSlashMenu
    ? SIDEBAR_ORDER.map((id) => THREADS[id]).filter((t) =>
        t.slashCommand.startsWith(input.toLowerCase())
      )
    : [];

  const showBackdrop =
    mobileSidebarOpen || (artifactOpen && isCompactViewport && !isMobileViewport);

  return (
    <div className="workspace-root">
      {/* Overlay backdrop for mobile drawer and tablet artifact slide-over */}
      <div
        className={`backdrop ${showBackdrop ? 'visible' : ''}`}
        onClick={() => {
          setMobileSidebarOpen(false);
          if (isCompactViewport && !isMobileViewport) {
            setArtifactOpen(false);
          }
        }}
      />

      {/* Left Sidebar */}
      <aside
        className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${
          mobileSidebarOpen ? 'mobile-open' : ''
        }`}
      >
        <div className="brand-row">
          <div className="brand-identity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PROFILE.avatarUrl} alt={PROFILE.name} className="brand-avatar" />
            {(!sidebarCollapsed || isMobileViewport) && (
              <div style={{ minWidth: 0 }}>
                <div className="brand-name">{PROFILE.name}</div>
                <div className="brand-status">
                  <span className="status-dot" />
                  Open to work
                </div>
              </div>
            )}
          </div>
          <button
            type="button"
            className="icon-ghost-btn desktop-collapse-btn"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed((v) => !v)}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
          <button
            type="button"
            className="icon-ghost-btn mobile-sidebar-close"
            aria-label="Close navigation menu"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <button
          type="button"
          className="new-chat-btn"
          onClick={startFreshChat}
          title="New conversation"
        >
          <Plus size={15} />
          {(!sidebarCollapsed || isMobileViewport) && <span>New conversation</span>}
        </button>

        {(!sidebarCollapsed || isMobileViewport) && (
          <div className="sidebar-section-label">Artifacts &amp; Threads</div>
        )}

        <nav className="nav-list" aria-label="Portfolio threads">
          {SIDEBAR_ORDER.map((id) => {
            const thread = THREADS[id];
            const isActive = activeArtifact === id && artifactOpen;
            return (
              <button
                key={id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => openThread(id)}
                title={thread.navLabel}
              >
                {ARTIFACT_ICONS[id]}
                {(!sidebarCollapsed || isMobileViewport) && <span>{thread.navLabel}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          {!sidebarCollapsed || isMobileViewport ? (
            <>
              <div className="footer-row">
                <a className="footer-pill" href={PROFILE.resumeUrl} download>
                  <Download size={13} /> CV
                </a>
                <a
                  className="footer-pill"
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  className="footer-pill"
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
              <button type="button" className="footer-pill" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                {theme === 'dark' ? 'Switch to Warm Light' : 'Switch to Warm Dark'}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="icon-ghost-btn"
              style={{ margin: '0 auto' }}
              onClick={toggleTheme}
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
        </div>
      </aside>

      {/* Center Chat Pane */}
      <main className="chat-pane">
        <header className="chat-header">
          <div className="chat-header-left">
            <button
              type="button"
              className="icon-ghost-btn mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu size={18} />
            </button>
            <div className="chat-title">{THREADS[activeArtifact].title}</div>
          </div>

          <div className="chat-header-right">
            <span className="engine-badge" title="Deterministic local router — zero LLM latency or hallucination">
              local · deterministic
            </span>
            <div className="seg-tabs mobile-view-switch" role="tablist" aria-label="Workspace view">
              <button
                type="button"
                role="tab"
                aria-selected={!artifactOpen}
                className={`seg-tab ${!artifactOpen ? 'active' : ''}`}
                onClick={() => setArtifactOpen(false)}
              >
                Chat
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={artifactOpen}
                className={`seg-tab ${artifactOpen ? 'active' : ''}`}
                onClick={() => setArtifactOpen(true)}
              >
                Artifact
              </button>
            </div>
            <button
              type="button"
              className="artifact-toggle-btn"
              onClick={() => setArtifactOpen((v) => !v)}
            >
              {artifactOpen ? <PanelRightClose size={15} /> : <PanelRightOpen size={15} />}
              <span>{artifactOpen ? 'Hide Artifact' : 'Open Artifact'}</span>
            </button>
          </div>
        </header>

        <div className="messages-scroll" ref={scrollRef}>
          <div className="messages-inner">
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div className="msg user" key={msg.id}>
                    <div className="msg-bubble-user">{msg.text}</div>
                  </div>
                );
              }

              const shown = msg.displayedText ?? msg.text;
              const linkedThread = msg.artifactId ? THREADS[msg.artifactId] : null;

              return (
                <div className="msg assistant" key={msg.id}>
                  <div className="msg-assistant-head">
                    <Sparkles size={14} className="spark-icon" />
                    <span>Anže&apos;s Portfolio</span>
                  </div>
                  <div className="msg-text">
                    {shown}
                    {msg.streaming && <span className="cursor-blink" />}
                  </div>

                  {linkedThread && !msg.streaming && (
                    <button
                      type="button"
                      className={`artifact-card ${
                        activeArtifact === linkedThread.id && artifactOpen ? 'active' : ''
                      }`}
                      onClick={() => {
                        setActiveArtifact(linkedThread.id);
                        setArtifactView('preview');
                        setArtifactOpen(true);
                      }}
                    >
                      <div className="artifact-card-left">
                        <div className="artifact-card-icon">
                          {ARTIFACT_ICONS[linkedThread.id]}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div className="artifact-card-title">{linkedThread.chipTitle}</div>
                          <div className="artifact-card-sub">{linkedThread.chipSubtitle}</div>
                        </div>
                      </div>
                      <span className="artifact-card-action">Open →</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="composer-section">
          <div className="composer-inner">
            {suggestions.length > 0 && (
              <div className="suggestions-row">
                {suggestions.map((sugg) => (
                  <button
                    key={sugg}
                    type="button"
                    className="suggestion-chip"
                    onClick={() => handlePrompt(sugg)}
                  >
                    {sugg}
                  </button>
                ))}
              </div>
            )}

            {filteredSlashThreads.length > 0 && (
              <div className="slash-popover">
                {filteredSlashThreads.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="slash-item"
                    onClick={() => handlePrompt(t.slashCommand)}
                  >
                    <code>{t.slashCommand}</code>
                    <span>{t.navLabel}</span>
                  </button>
                ))}
              </div>
            )}

            <form className="composer-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="composer-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI workflows, Vyne Dental, PostGIS, C#, or type /..."
                aria-label="Ask about Anže Dragar"
              />
              <button
                type="submit"
                className="send-btn"
                disabled={!input.trim()}
                aria-label="Send prompt"
              >
                <ArrowUp size={17} />
              </button>
            </form>
            <div className="composer-hint">
              Powered by a deterministic local intent router · zero hallucinations · press / for commands
            </div>
          </div>
        </div>
      </main>

      {/* Right Artifact Canvas */}
      {artifactOpen && (
        <section className="artifact-pane" aria-label="Artifact panel">
          <header className="artifact-header">
            <div className="artifact-header-left">
              <button
                type="button"
                className="mobile-back-btn"
                aria-label="Back to chat"
                onClick={() => setArtifactOpen(false)}
              >
                <ArrowLeft size={16} />
                <span>Chat</span>
              </button>
              <div className="artifact-header-title">
                <span className="artifact-header-icon">
                  {ARTIFACT_ICONS[activeArtifact]}
                </span>
                <span>{getArtifactHeading(activeArtifact)}</span>
              </div>
            </div>

            <div className="artifact-controls">
              <div className="seg-tabs">
                <button
                  type="button"
                  className={`seg-tab ${artifactView === 'preview' ? 'active' : ''}`}
                  onClick={() => setArtifactView('preview')}
                >
                  Preview
                </button>
                <button
                  type="button"
                  className={`seg-tab ${artifactView === 'json' ? 'active' : ''}`}
                  onClick={() => setArtifactView('json')}
                >
                  JSON
                </button>
              </div>
              <button
                type="button"
                className="icon-ghost-btn desktop-artifact-close"
                aria-label="Close artifact"
                onClick={() => setArtifactOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
          </header>

          <div className="artifact-body">
            <ArtifactContent
              artifactId={activeArtifact}
              viewMode={artifactView}
              onNavigateArtifact={(nextId) => openThread(nextId)}
            />
          </div>
        </section>
      )}
    </div>
  );
}
