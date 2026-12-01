import React from 'react';
import { X, ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react';
import { DTS_CATEGORIES } from '../data/dtsCatalogData';

export default function ProductQuickModal({
  solution,
  onClose,
  onOpenCategory,
  onVisitSolution,
}) {
  if (!solution) return null;
  const cat = DTS_CATEGORIES.find((c) => c.id === solution.categoryId);

  return (
    <div className="portal-modal-backdrop" onClick={onClose}>
      <div
        className="portal-modal-card"
        style={{
          background: '#ffffff',
          color: '#0f172a',
          border: '1px solid #e2e8f0',
          width: 'min(760px, 100%)',
          padding: 0,
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={solution.name}
      >
        {solution.image && (
          <div
            style={{
              height: '240px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              overflow: 'hidden',
            }}
          >
            <img
              src={solution.image}
              alt={solution.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
              }}
            />
          </div>
        )}

        <div style={{ padding: '24px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: cat?.color || '#0A97D9',
                  color: '#fff',
                  marginBottom: '8px',
                }}
              >
                {cat?.titleId}
              </span>
              <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 600, color: '#0f172a' }}>
                {solution.name}
              </h2>
            </div>

            <button
              type="button"
              className="platform-drawer-close"
              onClick={onClose}
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
            {solution.stack.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: '#f1f5f9',
                  color: '#334155',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <p style={{ margin: '0 0 18px', fontSize: '14px', lineHeight: 1.65, color: '#475569' }}>
            {solution.longDesc}
          </p>

          {solution.gallery && solution.gallery.length > 1 && (
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' }}>
                Galeri Tangkapan Layar
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '8px',
                }}
              >
                {solution.gallery.map((imgUrl, idx) => (
                  <img
                    key={idx}
                    src={imgUrl}
                    alt={`${solution.name} ${idx + 1}`}
                    style={{
                      width: '100%',
                      height: '92px',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              paddingTop: '16px',
              borderTop: '1px solid #e2e8f0',
            }}
          >
            {solution.appUrl && (
              <a
                href={solution.appUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => onVisitSolution(solution.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  background: cat?.color || '#0A97D9',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                Open Application <ArrowUpRight size={14} />
              </a>
            )}
            {solution.sourceUrl && (
              <a
                href={solution.sourceUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 14px',
                  borderRadius: '999px',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  fontSize: '12px',
                  fontWeight: 500,
                }}
              >
                <Code2 size={14} /> Source Code
              </a>
            )}
            {solution.detailUrl && (
              <a
                href={solution.detailUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => onVisitSolution(solution.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 14px',
                  borderRadius: '999px',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  fontSize: '12px',
                  fontWeight: 500,
                }}
              >
                <ExternalLink size={14} /> Detail Asli
              </a>
            )}
            {cat && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCategory(cat);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 14px',
                  borderRadius: '999px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#0f172a',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  marginLeft: 'auto',
                }}
              >
                <Layers size={14} /> Lihat Kategori
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
