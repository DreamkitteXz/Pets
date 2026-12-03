import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FONT } from './fonts';
import useScrollReveal from '../../../hooks/useScrollReveal';

// ─── Assets locais (public/assets/landing/) ──────────────────────────────────
const WAVE_TOP  = '/assets/landing/about_wave.svg';
const DASH_WAVE = '/assets/landing/dash_wave.svg';
const PAW_A = '/assets/landing/icon_patinha2.svg';
const PAW_B = '/assets/landing/icon_patinha3.svg';
const PAW_C = '/assets/landing/icon_patinha4.svg';
const PAW_D = '/assets/landing/icon_patinha5.svg';
const PAW_E = '/assets/landing/icon_patinha6.svg';
const PAW_F = '/assets/landing/icon_patinha7.svg';
const PET_IMAGES = [
  '/assets/landing/step1.png',
  '/assets/landing/step2.png',
  '/assets/landing/step3.png',
  '/assets/landing/step4.png',
  '/assets/landing/step5.png',
];
// ─────────────────────────────────────────────────────────────────────────────

// Signature color of each step's bubble (used for active glow on bubble + paw tint)
const STEP_COLORS = [
  '#5bb8d4', // Step 1 — blue
  '#3dbca3', // Step 2 — teal
  '#1a4a62', // Step 3 — navy
  '#e8a840', // Step 4 — amber
  '#e87040', // Step 5 — orange
];

const STEPS = [
  {
    title: '1° Passo — Cadastro do pet',
    description: 'O tutor cria o perfil do pet no app. Em minutos, já pode registrar vacinas, consultas e dados de saúde.',
  },
  {
    title: '2° Passo — Vínculo veterinário',
    description: 'Ao registrar uma vacina, o tutor vincula o procedimento ao médico-veterinário responsável pela aplicação.',
  },
  {
    title: '3° Passo — Sincronização automática',
    description: 'O registro aparece instantaneamente no painel do veterinário — sem sincronização manual, sem burocracia.',
  },
  {
    title: '4° Passo — Validação profissional',
    description: 'O veterinário revisa e valida o registro com um clique, garantindo a integridade do histórico de saúde.',
  },
  {
    title: '5° Passo — Carteira atualizada',
    description: 'Após a validação, a carteira de vacinação é atualizada em tempo real e disponibilizada para download no app.',
  },
];

const AUTO_ADVANCE_MS = 5000;
const TEXT_SWAP_MS    = 200; // matches .carousel-text transition

// ─── Carousel stage layout (Figma frame 29:603 — 1927 × 787 px) ─────────────
const BUBBLE_CONFIG = [
  { leftPct: '3.61%',  topPct: '38.39%', widthPct: '17.01%' }, // Step 1
  { leftPct: '21.58%', topPct: '24.81%', widthPct: '17.86%' }, // Step 2
  { leftPct: '41.05%', topPct: '19.57%', widthPct: '19.12%' }, // Step 3 — centre / highest
  { leftPct: '61.13%', topPct: '27.15%', widthPct: '17.44%' }, // Step 4
  { leftPct: '79.55%', topPct: '34.82%', widthPct: '18.92%' }, // Step 5

];

// Paw decorations — positioned inside the carousel stage (% of frame)
// `zone` = which step's color glow this paw inherits
const STAGE_PAWS = [
  { src: PAW_A, left: '4.59%',  top: '49.6%', rotate: '-52.79deg', opacity: 1,   zone: 0 },
  { src: PAW_A, left: '10.04%', top: '48.8%', rotate: '-52.79deg', opacity: 1,   zone: 0 },
  { src: PAW_A, left: '5.52%',  top: '61.0%', rotate: '-52.79deg', opacity: 1,   zone: 0 },
  { src: PAW_A, left: '13.83%', top: '37.0%', rotate: '-37.25deg', opacity: 0.5, zone: 0 },
  { src: PAW_B, left: '18.8%',  top: '41.3%', rotate: '-39.45deg', opacity: 1,   zone: 1 },
  { src: PAW_B, left: '24.05%', top: '30.7%', rotate: '-29.78deg', opacity: 1,   zone: 1 },
  { src: PAW_B, left: '29.5%',  top: '35.4%', rotate: '-35.99deg', opacity: 1,   zone: 1 },
  { src: PAW_B, left: '33.9%',  top: '26.9%', rotate: '-28.78deg', opacity: 1,   zone: 1 },
  { src: PAW_C, left: '38.7%',  top: '33.7%', rotate: '-31.64deg', opacity: 1,   zone: 2 },
  { src: PAW_C, left: '53.9%',  top: '29.1%', rotate: '-15.81deg', opacity: 1,   zone: 2 },
  { src: PAW_D, left: '59.6%',  top: '32.1%', rotate: '-3.09deg',  opacity: 1,   zone: 3 },
  { src: PAW_E, left: '62.5%',  top: '40.9%', rotate: '4.14deg',   opacity: 1,   zone: 3 },
  { src: PAW_F, left: '77.2%',  top: '40.2%', rotate: '-14.61deg', opacity: 1,   zone: 3 },
  { src: PAW_F, left: '92.6%',  top: '49.4%', rotate: '-21.66deg', opacity: 1,   zone: 4 },
];

const HowItWorksSection = () => {
  const [headRef, headVisible] = useScrollReveal(0.1);
  // `active` drives bubbles/dots immediately (instant feedback);
  // `shown` drives the text, swapped mid-crossfade.
  const [active, setActive]         = useState(0);
  const [shown, setShown]           = useState(0);
  const [textHidden, setTextHidden] = useState(false);
  const [hovered, setHovered]       = useState(false);
  const [focused, setFocused]       = useState(false);
  const [tabHidden, setTabHidden]   = useState(false);
  const swapRef                     = useRef(null);

  const goTo = useCallback((nextIndex) => {
    setActive(nextIndex);
    setTextHidden(true);
    clearTimeout(swapRef.current);
    swapRef.current = setTimeout(() => {
      setShown(nextIndex);
      setTextHidden(false);
    }, TEXT_SWAP_MS);
  }, []);

  // Auto-advance — paused while the user is hovering, focused inside, or on another tab
  const paused = hovered || focused || tabHidden;
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => goTo((active + 1) % STEPS.length), AUTO_ADVANCE_MS);
    return () => clearTimeout(id);
  }, [active, paused, goTo]);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      clearTimeout(swapRef.current);
    };
  }, []);

  const step = STEPS[shown];

  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-white"
      style={{ paddingBottom: '80px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    >
      {/* ── Frame 31:604 — subtle dashed arc separator ────────────────────── */}
      <div
        className="pointer-events-none select-none"
        style={{ position: 'relative', left: '-4px', width: 'calc(100% + 8px)', marginBottom: '-32px' }}
      >
        <img src={WAVE_TOP} alt="" style={{ width: '100%', display: 'block' }} />
      </div>

      {/* ── Section header ────────────────────────────────────────────────── */}
      <div
        ref={headRef}
        className="text-center"
        style={{
          paddingTop: '80px',
          paddingLeft: '16.1%',
          paddingRight: '16.1%',
          position: 'relative',
          zIndex: 1,
          opacity: headVisible ? 1 : 0,
          transform: headVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.7s ease, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <p
          className="font-bold uppercase"
          style={{
            fontFamily: FONT,
            fontSize: 'clamp(11px, 0.833vw, 16px)',
            letterSpacing: '5px',
            color: 'rgba(3,43,67,0.45)',
            marginBottom: '18px',
          }}
        >
          COMO FUNCIONA
        </p>
        <h2
          className="font-bold"
          style={{
            fontFamily: FONT,
            fontSize: 'clamp(22px, 1.875vw, 36px)',
            lineHeight: 1.25,
            color: '#000',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          Documentação veterinária em 5 passos,{' '}
          <span style={{ color: '#80c3e8' }}>sem burocracia</span>
        </h2>
      </div>

      {/* ── Carousel stage ────────────────────────────────────────────────── */}
      {/*
        Aspect-ratio shell (1927:787 ≈ 40.84%) keeps all absolute elements
        proportionally positioned at every viewport width.
      */}
      <div style={{ position: 'relative', width: '100%', marginTop: '40px' }}>
        <div style={{ position: 'relative', width: '100%', paddingBottom: '40.84%', height: 0 }}>
          <div style={{ position: 'absolute', inset: 0 }}>

            {/* Dashed wavy arc background */}
            <img
              src={DASH_WAVE}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'fill',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            />

            {/* Paw decorations — glow in the active step's zone.
                The glow is a static drop-shadow copy underneath; only its opacity animates
                (compositor-only), instead of transitioning `filter` (repaint every frame). */}
            {STAGE_PAWS.map((p, i) => {
              const pawImgStyle = {
                width: 'min(117px, 6.1vw)',
                height: 'min(117px, 6.1vw)',
                display: 'block',
                borderRadius: '50%',
                objectFit: 'cover',
              };
              return (
                <div
                  key={i}
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    position: 'absolute',
                    left: p.left,
                    top: p.top,
                    width: 'min(164px, 8.5vw)',
                    height: 'min(164px, 8.5vw)',
                    opacity: p.opacity,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  <div style={{ position: 'relative', transform: `rotate(${p.rotate})`, flexShrink: 0 }}>
                    <img
                      src={p.src}
                      alt=""
                      aria-hidden="true"
                      style={{
                        ...pawImgStyle,
                        position: 'absolute',
                        inset: 0,
                        filter: `drop-shadow(0px 0px 7px ${STEP_COLORS[p.zone]})`,
                        opacity: p.zone === active ? 1 : 0,
                        transition: 'opacity 300ms ease',
                      }}
                    />
                    <img src={p.src} alt="" style={{ ...pawImgStyle, position: 'relative' }} />
                  </div>
                </div>
              );
            })}

            {/* ── 5 pet bubbles ─────────────────────────────────────────── */}
            {BUBBLE_CONFIG.map((b, i) => {
              const isActive = i === active;
              return (
                <button
                  key={i}
                  type="button"
                  className="carousel-bubble"
                  onClick={() => goTo(i)}
                  aria-label={STEPS[i].title}
                  aria-current={isActive ? 'step' : undefined}
                  style={{
                    position: 'absolute',
                    left: b.leftPct,
                    top: b.topPct,
                    width: b.widthPct,
                    // Scale active up slightly; inactive just slightly smaller — no opacity dimming
                    transform: isActive ? 'scale(1.09)' : 'scale(0.93)',
                    transition: 'transform 300ms cubic-bezier(0.23, 1, 0.32, 1)',
                    zIndex: isActive ? 3 : 1,
                    transformOrigin: 'bottom center',
                  }}
                >
                  {/* Inner div carries the float animation without conflicting with scale */}
                  <div className={isActive ? 'carousel-bubble-float' : ''} style={{ position: 'relative' }}>
                    {/* Active glow — static filter, opacity-only transition */}
                    <img
                      src={PET_IMAGES[i]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        filter: `drop-shadow(0px 12px 28px rgba(0,0,0,0.15)) drop-shadow(0px 0px 18px ${STEP_COLORS[i]}55)`,
                        opacity: isActive ? 1 : 0,
                        transition: 'opacity 300ms ease',
                      }}
                    />
                    <img
                      src={PET_IMAGES[i]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.08))',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Step content ──────────────────────────────────────────────────── */}
      <div
        className="carousel-text"
        data-hidden={textHidden}
        aria-live={paused ? 'polite' : 'off'}
        style={{ textAlign: 'center', padding: '12px 24px 0' }}
      >
        <h3
          className="font-bold"
          style={{
            fontFamily: FONT,
            fontSize: 'clamp(20px, 1.5625vw, 30px)',
            color: '#000',
            marginBottom: '14px',
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontFamily: FONT,
            fontWeight: 500,
            fontSize: 'clamp(14px, 0.9375vw, 18px)',
            lineHeight: 1.75,
            color: 'rgba(0,0,0,0.7)',
            maxWidth: '620px',
            margin: '0 auto',
          }}
        >
          {step.description}
        </p>
      </div>

      {/* ── Dot indicators + nav ──────────────────────────────────────────── */}
      <div
        className="flex flex-col items-center"
        style={{ marginTop: '28px', gap: '16px' }}
      >
        {/* Custom CSS pill dots — replaces pre-rendered Figma images */}
        <div
          className="flex items-center"
          role="tablist"
          aria-label="Navegação do carrossel"
        >
          {STEPS.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              className="carousel-dot"
              aria-selected={i === active}
              aria-label={`Ir para passo ${i + 1}`}
              onClick={() => goTo(i)}
            >
              <span
                style={{
                  display: 'block',
                  width:  i === active ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '99px',
                  background: i === active ? STEP_COLORS[active] : 'rgba(3,43,67,0.2)',
                  boxShadow: i === active ? `0 0 8px ${STEP_COLORS[active]}88` : 'none',
                  transition: 'width 200ms cubic-bezier(0.23, 1, 0.32, 1), background-color 200ms ease, box-shadow 200ms ease',
                }}
              />
            </button>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex" style={{ gap: '10px' }}>
          {[
            { label: 'Passo anterior', delta: -1, path: 'M10 3L5 8L10 13' },
            { label: 'Próximo passo',  delta:  1, path: 'M6 3L11 8L6 13'  },
          ].map(({ label, delta, path }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => goTo((active + delta + STEPS.length) % STEPS.length)}
              className="landing-btn landing-btn--icon"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d={path} stroke="#032b43" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
