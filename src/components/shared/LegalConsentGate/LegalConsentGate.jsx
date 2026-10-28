import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { FileText } from 'lucide-react';
import { db } from '../../../config/firebase';
import { useAuth } from '../../../context/AuthContext';
import { LEGAL_VERSION, LEGAL_ENABLED } from '../../../legal/legalTexts';

/**
 * Quem tem conta e ainda não aceitou a versão atual dos Termos e da Política
 * (contas antigas ou após uma mudança relevante) aceita aqui antes de seguir.
 * Novos cadastros aceitam já no "Complete seu perfil".
 */
export default function LegalConsentGate() {
  const { user, userProfile } = useAuth();
  const [accepted, setAccepted] = useState(false);
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!LEGAL_ENABLED || !user || !userProfile?.profileCompleted || accepted) return null;
  if ((userProfile.legalTermsVersion || 0) >= LEGAL_VERSION) return null;

  const accept = async () => {
    setSaving(true);
    setError('');
    try {
      await updateDoc(doc(db, 'users', user.uid), { legalTermsVersion: LEGAL_VERSION, legalAcceptedAt: serverTimestamp() });
      setAccepted(true);
    } catch {
      setError('Não foi possível registrar o aceite. Tente de novo.');
      setSaving(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] modal-overlay p-4 font-sf"
      style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
      <div role="dialog" aria-modal="true" aria-labelledby="legal-gate-title"
        className="fade-in-up w-full max-w-[480px] rounded-[20px] overflow-hidden"
        style={{ background: 'var(--surface-grouped-secondary)', boxShadow: '0 24px 70px rgba(0,0,0,0.35)' }}>
        <div className="px-6 py-5 flex items-center gap-2.5" style={{ borderBottom: '1px solid var(--separator)' }}>
          <FileText size={20} style={{ color: 'var(--apple-blue)' }} />
          <h2 id="legal-gate-title" className="font-bold" style={{ fontSize: '19px', color: 'var(--text-primary)' }}>
            Termos de Uso e Privacidade
          </h2>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.55 }}>
          <p>
            Para continuar usando o Pets, leia e aceite os{' '}
            <Link to="/termos" target="_blank" className="font-semibold" style={{ color: 'var(--apple-blue)' }}>Termos de Uso</Link> e a{' '}
            <Link to="/privacidade" target="_blank" className="font-semibold" style={{ color: 'var(--apple-blue)' }}>Política de Privacidade</Link>.
            Eles explicam como seus dados e os do seu pet são usados e guardados.
          </p>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1 w-4 h-4 flex-shrink-0" />
            <span>Li e aceito os Termos de Uso e a Política de Privacidade.</span>
          </label>
          {error && <p style={{ color: 'var(--apple-red)', fontSize: '13px' }}>{error}</p>}
          <button type="button" onClick={accept} disabled={!checked || saving}
            className="px-4 py-3 rounded-[12px] font-semibold"
            style={{ fontSize: '15px', color: '#fff', background: 'var(--apple-blue)', opacity: !checked || saving ? 0.5 : 1 }}>
            {saving ? 'Salvando…' : 'Aceitar e continuar'}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
