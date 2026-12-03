import React, { useEffect, useState } from 'react';
import { FONT } from './fonts';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const NAV_LINKS = [
  { label: 'Funcionalidades', href: '#servicos' },
  { label: 'Sobre',           href: '#sobre'    },
];

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 40,
    height: '76px',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
    // blur(0px) instead of 'none' so the blur itself can transition
    backdropFilter: scrolled ? 'blur(16px) saturate(1.5)' : 'blur(0px) saturate(1)',
    WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(1.5)' : 'blur(0px) saturate(1)',
    borderBottom: `1px solid ${scrolled ? 'rgba(3,43,67,0.07)' : 'transparent'}`,
    boxShadow: scrolled ? '0 1px 20px rgba(3,43,67,0.06)' : '0 1px 20px rgba(3,43,67,0)',
    transition: 'background-color 200ms ease, box-shadow 200ms ease, border-color 200ms ease, backdrop-filter 200ms ease, -webkit-backdrop-filter 200ms ease',
  };

  return (
    <nav style={navStyle}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '10.68%',
          paddingRight: '10.68%',
        }}
      >
        {/* ── Logo ───────────────────────────────────────────────────────── */}
        <a
          href="#hero"
          style={{
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: '20px',
            color: '#032b43',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
          }}
        >
          Pets
        </a>

        {/* Thin divider */}
        <div style={{ width: '1px', height: '28px', background: 'rgba(3,43,67,0.15)', margin: '0 28px', flexShrink: 0 }} />

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '28px' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className="landing-nav-link">
              {label}
            </a>
          ))}
        </div>

        {/* Auth buttons */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
          <button
            type="button"
            disabled={loading}
            onClick={() => navigate(user ? '/app' : '/auth')}
            className="landing-btn landing-btn--sm landing-btn--glass"
          >
            Entrar
          </button>
          <Link to="/auth" className="landing-btn landing-btn--sm landing-btn--dark">
            Criar conta
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
