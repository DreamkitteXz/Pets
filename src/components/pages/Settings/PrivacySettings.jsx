import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { httpsCallable } from 'firebase/functions';
import { Download, Trash2, FileText, Mail, AlertTriangle, Check } from 'lucide-react';
import { functions } from '../../../config/firebase';
import { CONTROLLER, LEGAL_ENABLED } from '../../../legal/legalTexts';

const exportFn = httpsCallable(functions, 'exportMyData', { timeout: 120000 });
const deleteFn = httpsCallable(functions, 'requestAccountDeletion', { timeout: 20000 });

const card = { background: 'var(--surface-grouped-secondary)', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' };

function DeleteModal({ onClose, onDone }) {
  const [reason, setReason] = useState('');
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const send = async () => {
    setBusy(true);
    setError('');
    try {
      await deleteFn({ reason });
      onDone();
    } catch (err) {
      setError(err?.message || 'Não foi possível registrar o pedido.');
      setBusy(false);
    }
  };
  return createPortal(
    <div className="fixed inset-0 z-50 modal-overlay p-4 font-sf"
      style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      onClick={busy ? undefined : onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="del-title" className="fade-in-up w-full max-w-[480px] rounded-[20px] overflow-hidden"
        style={{ background: 'var(--surface-grouped-secondary)', boxShadow: '0 24px 70px rgba(0,0,0,0.35)' }} onClick={(e) => e.stopPropagation()}>
        <div className="px-6 py-5" style={{ borderBottom: '1px solid var(--separator)' }}>
          <h2 id="del-title" className="font-bold" style={{ fontSize: '19px', color: 'var(--text-primary)' }}>Excluir minha conta</h2>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.55 }}>
          <div className="flex gap-2 px-3 py-2.5 rounded-[12px]" style={{ background: 'rgba(255,149,0,0.10)' }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--apple-orange)' }} />
            <span>
              Seu login e seus dados de cadastro (CPF, telefone, endereço) serão apagados.
              O <strong>prontuário</strong> (vacinas, consultas, pesagens e mensagens com conteúdo clínico) fica guardado
              pelo prazo das normas do CFMV — no mínimo 5 anos após o último atendimento — e depois é eliminado.
            </span>
          </div>
          <label className="flex flex-col gap-1.5">
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Motivo (opcional)</span>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={2} maxLength={500}
              className="w-full rounded-[12px] px-3.5 py-2.5 outline-none resize-none"
              style={{ fontSize: '16px', background: 'var(--surface-secondary)', color: 'var(--text-primary)', border: 'none' }} />
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1 w-4 h-4 flex-shrink-0" />
            <span>Entendi e quero excluir minha conta.</span>
          </label>
          {error && <p style={{ color: 'var(--apple-red)', fontSize: '13px' }}>{error}</p>}
          <div className="flex justify-end gap-2.5">
            <button type="button" onClick={onClose} disabled={busy} className="px-4 py-2.5 rounded-[12px] font-semibold"
              style={{ fontSize: '15px', background: 'var(--surface-secondary)', color: 'var(--text-primary)' }}>Cancelar</button>
            <button type="button" onClick={send} disabled={!checked || busy} className="px-4 py-2.5 rounded-[12px] font-semibold"
              style={{ fontSize: '15px', color: '#fff', background: 'var(--apple-red)', opacity: !checked || busy ? 0.5 : 1 }}>
              {busy ? 'Enviando…' : 'Pedir exclusão'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function PrivacySettings() {
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [requested, setRequested] = useState(false);

  const download = async () => {
    setExporting(true);
    setExportError('');
    try {
      const { data } = await exportFn();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `meus-dados-pets-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setExportError('Não foi possível gerar o arquivo. Tente de novo.');
    } finally {
      setExporting(false);
    }
  };

  const row = 'px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3';
  return (
    <div className="space-y-4 font-sf">
      <div className="rounded-[16px] overflow-hidden" style={card}>
        <div className={row} style={{ borderBottom: '1px solid var(--separator)' }}>
          <div>
            <div style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Baixar meus dados</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Arquivo com seu perfil, pets, registros e conversas (LGPD, art. 18).</div>
            {exportError && <div style={{ fontSize: '13px', color: 'var(--apple-red)' }}>{exportError}</div>}
          </div>
          <button type="button" onClick={download} disabled={exporting}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] font-semibold flex-shrink-0"
            style={{ fontSize: '14px', color: 'var(--apple-blue)', background: 'rgba(0,122,255,0.08)', opacity: exporting ? 0.5 : 1 }}>
            <Download size={15} /> {exporting ? 'Gerando…' : 'Baixar'}
          </button>
        </div>
        <div className={row}>
          <div>
            <div style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Excluir minha conta</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {requested ? 'Pedido registrado. Vamos responder em até 15 dias pelo seu e-mail.' : 'Apaga seu login e seus dados de cadastro; o prontuário segue o prazo legal.'}
            </div>
          </div>
          {requested ? (
            <span className="self-start md:self-auto inline-flex items-center gap-1 font-semibold" style={{ fontSize: '14px', color: 'var(--apple-green)' }}>
              <Check size={15} /> Pedido enviado
            </span>
          ) : (
            <button type="button" onClick={() => setDeleteOpen(true)}
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] font-semibold flex-shrink-0"
              style={{ fontSize: '14px', color: 'var(--apple-red)', background: 'rgba(255,59,48,0.08)' }}>
              <Trash2 size={15} /> Pedir exclusão
            </button>
          )}
        </div>
      </div>

      <div className="rounded-[16px] p-5 flex flex-col gap-2.5" style={{ ...card, fontSize: '14px', color: 'var(--text-primary)' }}>
        {LEGAL_ENABLED && (
          <div className="flex items-center gap-2"><FileText size={15} style={{ color: 'var(--text-tertiary)' }} />
            <Link to="/privacidade" target="_blank" style={{ color: 'var(--apple-blue)' }}>Política de Privacidade</Link>
            <span style={{ color: 'var(--text-tertiary)' }}>·</span>
            <Link to="/termos" target="_blank" style={{ color: 'var(--apple-blue)' }}>Termos de Uso</Link>
          </div>
        )}
        <div className="flex items-center gap-2"><Mail size={15} style={{ color: 'var(--text-tertiary)' }} />
          Encarregado de dados: <a href={`mailto:${CONTROLLER.dpoEmail}`} style={{ color: 'var(--apple-blue)' }}>{CONTROLLER.dpoEmail}</a>
        </div>
      </div>

      {deleteOpen && <DeleteModal onClose={() => setDeleteOpen(false)} onDone={() => { setDeleteOpen(false); setRequested(true); }} />}
    </div>
  );
}
