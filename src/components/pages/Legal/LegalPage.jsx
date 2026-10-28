import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PRIVACY, TERMS, LEGAL_VERSION, LEGAL_UPDATED_AT } from '../../../legal/legalTexts';

// Destaca campos [A PREENCHER] — não podem ir ao ar sem revisão.
function withPlaceholders(text) {
  return String(text).split(/(\[[^\]]+\])/g).map((part, i) => (
    /^\[[^\]]+\]$/.test(part)
      ? <mark key={i} style={{ background: 'rgba(255,149,0,0.25)', color: 'inherit', padding: '0 3px', borderRadius: '4px' }}>{part}</mark>
      : <React.Fragment key={i}>{part}</React.Fragment>
  ));
}

export function LegalBody({ doc }) {
  return (
    <div className="flex flex-col gap-6" style={{ color: 'var(--text-primary)' }}>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>{withPlaceholders(doc.intro)}</p>
      {doc.sections.map((s) => (
        <section key={s.title} className="flex flex-col gap-2.5">
          <h2 className="font-semibold" style={{ fontSize: '17px' }}>{s.title}</h2>
          {s.body.map((b, i) => (b.list ? (
            <ul key={i} className="flex flex-col gap-1.5 pl-5" style={{ listStyle: 'disc', fontSize: '15px', lineHeight: 1.6 }}>
              {b.list.map((li) => <li key={li}>{withPlaceholders(li)}</li>)}
            </ul>
          ) : (
            <p key={i} style={{ fontSize: '15px', lineHeight: 1.7 }}>{withPlaceholders(b)}</p>
          )))}
        </section>
      ))}
    </div>
  );
}

export default function LegalPage({ kind }) {
  const doc = kind === 'termos' ? TERMS : PRIVACY;
  const other = kind === 'termos' ? { to: '/privacidade', label: 'Política de Privacidade' } : { to: '/termos', label: 'Termos de Uso' };
  return (
    <div className="min-h-screen font-sf" style={{ background: 'var(--surface-grouped)' }}>
      <div className="max-w-[760px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link to="/home" className="inline-flex items-center gap-1.5 mb-6 font-medium" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          <ArrowLeft size={16} /> Voltar
        </Link>
        <article className="rounded-[20px] p-5 md:p-10" style={{ background: 'var(--surface-grouped-secondary)', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <h1 className="font-bold" style={{ fontSize: 'clamp(26px, 5vw, 32px)', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{doc.title}</h1>
          <p className="mt-1 mb-8" style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            Versão {LEGAL_VERSION} · atualizada em {LEGAL_UPDATED_AT}
          </p>
          <LegalBody doc={doc} />
          <p className="mt-10 pt-6" style={{ fontSize: '14px', borderTop: '1px solid var(--separator)' }}>
            Veja também: <Link to={other.to} className="font-semibold" style={{ color: 'var(--apple-blue)' }}>{other.label}</Link>
          </p>
        </article>
      </div>
    </div>
  );
}
