import React, { useMemo, useState, useEffect } from 'react';
import {
  X,
  Search,
  ArrowUpRight,
  Send,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { DTS_CATEGORIES, DTS_SOLUTIONS } from '../data/dtsCatalogData';
import {
  DTS_ASSISTANT_PROMPTS,
  DTS_ECOSYSTEM_DRAWER,
  DTS_NAV_MENUS,
} from '../data/dtsNavData';

export function GlobalSearchModal({ lang = 'id', open, initialQuery = '', onClose, onSelectCategory }) {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catHits = DTS_CATEGORIES.filter(
      (c) =>
        !q ||
        c.titleId.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        c.descId.toLowerCase().includes(q)
    ).map((c) => ({
      type: 'category',
      typeLabel: lang === 'id' ? 'Kategori' : 'Category',
      title: `${c.id}. ${lang === 'id' ? c.titleId : c.titleEn}`,
      desc: lang === 'id' ? c.descId : c.descEn,
      color: c.color,
      category: c,
    }));

    const solHits = DTS_SOLUTIONS.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.longDesc.toLowerCase().includes(q) ||
        s.stack.some((st) => st.toLowerCase().includes(q))
    ).map((s) => {
      const cat = DTS_CATEGORIES.find((c) => c.id === s.categoryId);
      return {
        type: 'solution',
        typeLabel: lang === 'id' ? 'Solusi' : 'Solution',
        title: s.name,
        desc: s.shortDesc,
        color: cat?.color || '#0A97D9',
        category: cat,
      };
    });

    const combined = [...solHits, ...catHits];
    if (tab === 'all') return combined.slice(0, 16);
    return combined.filter((r) => r.type === tab).slice(0, 16);
  }, [query, tab, lang]);

  if (!open) return null;

  return (
    <div className="portal-modal-backdrop" onClick={onClose}>
      <div
        className="portal-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={lang === 'id' ? 'Pencarian global DTS Katalog' : 'Global Search DTS Catalog'}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            paddingBottom: '16px',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <Search size={18} color="#64748b" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Cari aplikasi, kategori, atau teknologi (Vue, GPU, OCR, LLM)...'
                : 'Search apps, categories, or stack (Vue, GPU, OCR, LLM)...'
            }
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#0f172a',
              fontSize: '15px',
            }}
          />
          <button type="button" className="platform-drawer-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', margin: '14px 0', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: lang === 'id' ? 'Semua' : 'All' },
            { id: 'solution', label: lang === 'id' ? 'Solusi' : 'Solutions' },
            { id: 'category', label: lang === 'id' ? 'Kategori' : 'Categories' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: tab === item.id ? '1px solid #0f172a' : '1px solid #e2e8f0',
                background: tab === item.id ? '#0f172a' : '#f8fafc',
                color: tab === item.id ? '#ffffff' : '#475569',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase' }}>
          {query.trim()
            ? (lang === 'id' ? 'Hasil Pencarian' : 'Search Results')
            : (lang === 'id' ? 'Akses cepat' : 'Quick Access')}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {results.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
              {lang === 'id' ? `Tidak ditemukan hasil untuk "${query}".` : `No results found for "${query}".`}
            </div>
          ) : (
            results.map((item, i) => (
              <button
                key={`${item.title}-${i}`}
                type="button"
                onClick={() => {
                  onSelectCategory(item.category);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'background 0.16s ease, border-color 0.16s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '999px',
                      background: item.color,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>{item.title}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    background: '#e2e8f0',
                    color: '#334155',
                    fontWeight: 500,
                  }}
                >
                  {item.typeLabel}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* WHITE PLATFORM DRAWER */
export function PlatformEcosystemModal({ lang = 'id', open, onClose }) {
  if (!open) return null;

  return (
    <div className="platform-drawer-backdrop" onClick={onClose}>
      <div
        className="platform-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={lang === 'id' ? 'Ekosistem DTS Lab BTD UGM' : 'DTS Lab BTD UGM Ecosystem'}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingBottom: '18px',
            borderBottom: '1px solid rgba(20, 36, 58, 0.12)',
            marginBottom: '20px',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#75859a',
                textTransform: 'uppercase',
              }}
            >
              {lang === 'id' ? 'EKOSISTEM DTS LAB' : 'DTS LAB ECOSYSTEM'}
            </span>
            <h2 style={{ margin: '4px 0 6px', fontSize: '20px', fontWeight: 600, color: '#14243a' }}>
              {lang === 'id' ? 'Platform Unggulan BTD UGM' : 'BTD UGM Flagship Platforms'}
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: '#475b73', lineHeight: 1.5 }}>
              {lang === 'id'
                ? 'Akses cepat ke layanan utama Data Science Hub, AI Gateway, dan dokumentasi DTS Lab.'
                : 'Quick access to Data Science Hub, AI Gateway, and DTS Lab documentation.'}
            </p>
          </div>
          <button
            type="button"
            className="platform-drawer-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {DTS_ECOSYSTEM_DRAWER.map((group) => {
            const catTitle = lang === 'id' ? group.categoryId : group.categoryEn;
            return (
              <div key={catTitle}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: '#75859a',
                    marginBottom: '10px',
                  }}
                >
                  {catTitle}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {group.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="platform-drawer-item"
                    >
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: '#14243a' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#475b73', marginTop: '3px', lineHeight: 1.45 }}>
                          {lang === 'id' ? item.descId : item.descEn}
                        </div>
                      </div>
                      <ArrowUpRight size={15} color="#1e64a6" style={{ flexShrink: 0, marginTop: '2px' }} />
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* MINIMALIST WHITE ASSISTANT DRAWER */
export function AssistantModal({ lang = 'id', open, onClose, onSelectCategory }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || (prev.length === 1 && prev[0].isGreeting)) {
        return [
          {
            role: 'assistant',
            isGreeting: true,
            text:
              lang === 'id'
                ? 'Halo! Saya Asisten Katalog DTS Lab BTD UGM. Tanyakan solusi digital apa yang Anda cari (misalnya OCR, GPU, AI Gateway, atau analitik DSH).'
                : 'Hello! I am the DTS Lab BTD UGM Assistant. Ask about any digital solution you need (e.g., OCR, GPU, AI Gateway, or DSH analytics).',
          },
        ];
      }
      return prev;
    });
  }, [lang]);

  if (!open) return null;

  const replyFor = (text) => {
    const q = text.toLowerCase();
    const matchedSol = DTS_SOLUTIONS.find(
      (s) =>
        q.includes(s.name.toLowerCase()) ||
        s.stack.some((st) => q.includes(st.toLowerCase())) ||
        (q.includes('ocr') && s.id === 'docling-ocr') ||
        (q.includes('gpu') && s.id === 'jupyterhub-gpu') ||
        (q.includes('dsh') && s.id === 'dsh-analytics')
    );
    if (matchedSol) {
      const cat = DTS_CATEGORIES.find((c) => c.id === matchedSol.categoryId);
      return {
        role: 'assistant',
        text: `${matchedSol.name} (${lang === 'id' ? cat?.titleId : cat?.titleEn}): ${matchedSol.longDesc}`,
        category: cat,
      };
    }
    return {
      role: 'assistant',
      text: lang === 'id'
        ? 'Anda dapat membuka Pencarian Global untuk menelusuri seluruh solusi DTS Lab.'
        : 'You can open Global Search to browse all DTS Lab solutions.',
    };
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, replyFor(trimmed)]);
    setInput('');
  };

  const prompts = DTS_ASSISTANT_PROMPTS[lang] || DTS_ASSISTANT_PROMPTS.id;

  return (
    <div className="platform-drawer-backdrop" onClick={onClose}>
      <div
        className="assistant-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={lang === 'id' ? 'Asisten DTS Lab' : 'DTS Lab Assistant'}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '18px 20px',
            background: '#f8fafc',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={18} color="#1e64a6" />
            <div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a' }}>
                {lang === 'id' ? 'Asisten DTS Lab' : 'DTS Lab Assistant'}
              </div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>
                {lang === 'id' ? 'Berbasis data Katalog BTD UGM' : 'Powered by BTD UGM Catalog'}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="platform-drawer-close"
              title={lang === 'id' ? 'Percakapan baru' : 'New chat'}
              onClick={() =>
                setMessages([
                  {
                    role: 'assistant',
                    isGreeting: true,
                    text: lang === 'id'
                      ? 'Percakapan baru dimulai. Silakan tanyakan aplikasi atau layanan di DTS Lab.'
                      : 'New conversation started. Ask about any app or service in DTS Lab.',
                  },
                ])
              }
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              className="platform-drawer-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '18px 20px',
            overflowY: 'auto',
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                padding: '10px 14px',
                borderRadius: '14px',
                background: m.role === 'user' ? '#1e64a6' : '#f1f5f9',
                color: m.role === 'user' ? '#ffffff' : '#0f172a',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              <div>{m.text}</div>
              {m.category && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(m.category);
                    onClose();
                  }}
                  style={{
                    marginTop: '8px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: 'none',
                    background: m.category.color,
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {lang === 'id'
                    ? `Buka Kategori ${m.category.titleId} ->`
                    : `Open ${m.category.titleEn} ->`}
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ padding: '14px 20px 20px', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {prompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '999px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#334155',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{
              display: 'flex',
              gap: '8px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '6px 8px 6px 14px',
              border: '1px solid #cbd5e1',
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'id' ? 'Tulis pertanyaan Anda...' : 'Write your question...'}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#0f172a',
                fontSize: '13px',
              }}
            />
            <button
              type="submit"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: 'none',
                background: '#1e64a6',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
              aria-label="Send"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* MINIMALIST WHITE MOBILE MENU DRAWER */
export function MobileMenuDrawer({ open, onClose, lang, onChangeLang, onSelectCategoryById }) {
  if (!open) return null;

  return (
    <div className="mobile-sheet-backdrop" onClick={onClose}>
      <div
        className="mobile-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Menu DTS Lab"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '14px',
            borderBottom: '1px solid #e2e8f0',
            marginBottom: '16px',
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: '#64748b' }}>
            MENU DTS LAB - BTD UGM
          </span>
          <button type="button" className="platform-drawer-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
          <button
            type="button"
            onClick={() => onChangeLang('id')}
            style={{
              padding: '8px 14px',
              borderRadius: '999px',
              border: lang === 'id' ? '1px solid #0f172a' : '1px solid #e2e8f0',
              background: lang === 'id' ? '#0f172a' : '#f8fafc',
              color: lang === 'id' ? '#ffffff' : '#475569',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Bahasa Indonesia
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            style={{
              padding: '8px 14px',
              borderRadius: '999px',
              border: lang === 'en' ? '1px solid #0f172a' : '1px solid #e2e8f0',
              background: lang === 'en' ? '#0f172a' : '#f8fafc',
              color: lang === 'en' ? '#ffffff' : '#475569',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            English
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {DTS_NAV_MENUS.map((m) => (
            <div
              key={m.id}
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', marginBottom: '8px' }}>
                {lang === 'id' ? m.labelId : m.labelEn}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {m.sections.flatMap((s) => s.items).map((item) => {
                  const lbl = lang === 'id' ? item.labelId : item.labelEn;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        if (item.categoryId) onSelectCategoryById(item.categoryId);
                        onClose();
                      }}
                      style={{
                        padding: '6px 8px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'transparent',
                        color: '#475569',
                        fontSize: '12px',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
