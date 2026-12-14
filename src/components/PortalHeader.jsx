import React from 'react';
import { UGM_ASSETS } from '../data/assets';

export default function PortalHeader({
  lang,
  onChangeLang,
  onNavigateHome,
}) {
  return (
    <header className="portal-header" role="banner">
      <button
        type="button"
        className="portal-brand"
        onClick={onNavigateHome}
        aria-label="Biro Transformasi Digital - Universitas Gadjah Mada Beranda"
        style={{ padding: '6px 10px', height: 'auto' }}
      >
        <img
          src={UGM_ASSETS.lambangPutih}
          alt="Logo Universitas Gadjah Mada"
          className="portal-brand-logo"
        />
        <span className="portal-brand-name">BIRO TRANSFORMASI DIGITAL</span>
      </button>

      <div className="portal-utilities">
        <div className="portal-lang-switch" role="group" aria-label="Pilihan bahasa">
          <button
            type="button"
            className="portal-lang-btn"
            aria-pressed={lang === 'id'}
            onClick={() => onChangeLang('id')}
          >
            ID
          </button>
          <button
            type="button"
            className="portal-lang-btn"
            aria-pressed={lang === 'en'}
            onClick={() => onChangeLang('en')}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
