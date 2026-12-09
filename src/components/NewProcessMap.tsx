import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import { BrandMode, getNewMapStop, NewScenario } from '../data/processData';
import {
  GraduateCharacter,
  OutcomeStationIcon,
  PortalLinkIcon,
  RadarReviewIcon,
  ShieldCheckIcon,
  StillosDbIcon,
} from './SystemIcons';

export const NewProcessMap: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isWalking, setIsWalking] = useState<boolean>(false);
  const [scenario, setScenario] = useState<NewScenario>('ok');
  const [brand, setBrand] = useState<BrandMode>('stillos');
  const walkTimeoutRef = useRef<number | null>(null);

  const stops = [1, 2, 3, 4, 5].map((id) => getNewMapStop(id, scenario, brand));
  const currentStop = stops[activeIdx - 1];
  const primaryColor = brand === 'mack' ? '#c8102e' : '#b80d57';

  const moveToStep = (nextIdx: number) => {
    const clamped = Math.min(5, Math.max(1, nextIdx));
    if (clamped !== activeIdx) {
      setIsWalking(true);
      if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
      walkTimeoutRef.current = window.setTimeout(() => setIsWalking(false), 1150);
    }
    setActiveIdx(clamped);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= 5) {
          setIsPlaying(false);
          return prev;
        }
        setIsWalking(true);
        if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
        walkTimeoutRef.current = window.setTimeout(() => setIsWalking(false), 1150);
        return prev + 1;
      });
    }, 3400);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setIsPlaying(false);
        moveToStep(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        setIsPlaying(false);
        moveToStep(activeIdx - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx]);

  useEffect(() => {
    return () => {
      if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeIdx >= 5) moveToStep(1);
      setIsPlaying(true);
    }
  };

  const renderStationIcon = (id: number) => {
    switch (id) {
      case 1:
        return <PortalLinkIcon brand={brand} />;
      case 2:
        return <ShieldCheckIcon />;
      case 3:
        return <StillosDbIcon />;
      case 4:
        return <RadarReviewIcon />;
      default:
        return <OutcomeStationIcon scenario={scenario} />;
    }
  };

  // For station 5 position on the map canvas (always anchored on the right even if character loops back in scenario 'fix')
  const stationPositions: Record<number, { x: string; y: string }> = {
    1: { x: '9.8%', y: '63%' },
    2: { x: '29.5%', y: '31%' },
    3: { x: '50.4%', y: '66%' },
    4: { x: '71.4%', y: '31%' },
    5: { x: '90.2%', y: '63%' },
  };

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="bg-white border border-[#dfd8e7] rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            style={{ backgroundColor: primaryColor }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 text-white text-xs font-bold transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar Tour' : 'Iniciar Tour pelo Novo Mapa'}
          </button>

          <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                moveToStep(activeIdx - 1);
              }}
              disabled={activeIdx <= 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold text-[#1d192b] hover:bg-white disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                moveToStep(activeIdx + 1);
              }}
              disabled={activeIdx >= 5}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold text-[#1d192b] hover:bg-white disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Próxima Parada
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scenario & Dynamic Brand Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#5f5872]">Cenário</span>
            <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setScenario('ok')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenario === 'ok'
                    ? 'bg-white text-[#147a49] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Aprovação (A4)
              </button>
              <button
                type="button"
                onClick={() => setScenario('fix')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenario === 'fix'
                    ? 'bg-white text-[#9a5708] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Troca Foto (1h)
              </button>
              <button
                type="button"
                onClick={() => setScenario('exp')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenario === 'exp'
                    ? 'bg-white text-[#c52828] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Prazo Expirado
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#5f5872]">Marca</span>
            <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setBrand('stillos')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  brand === 'stillos'
                    ? 'bg-white text-[#b80d57] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                Stillos
              </button>
              <button
                type="button"
                onClick={() => setBrand('mack')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  brand === 'mack'
                    ? 'bg-white text-[#c8102e] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                Final F (Mackenzie)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Map Stage */}
      <div className="bg-white border border-[#dfd8e7] rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(29,25,43,0.06)]">
        <div className="bg-[#1d192b] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-balance">
              Mapa 2 — Novo Portal Integrado (Fluxo Contínuo, Sem BD Manual e Sem Script de TI)
            </h2>
            <p className="text-xs sm:text-sm text-[#cfc8df] mt-0.5">
              Do link da turma direto para o{' '}
              <span className="font-mono text-white bg-white/10 px-1.5 py-0.5 rounded">
                stillos3
              </span>{' '}
              com conferência humana na fila (15s) e emissão em massa automática.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-[#8de2b5] font-semibold whitespace-nowrap shrink-0">
            Parada {activeIdx} / 5 · {brand === 'mack' ? 'Mackenzie (Final F)' : 'Stillos'}
          </div>
        </div>

        <div
          className="relative w-full aspect-[1120/530] min-h-[450px] overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #ffffff 0%, #f7f3f9 68%, #ede6f3 100%)',
          }}
        >
          <div className="absolute inset-0 map-tactical-grid pointer-events-none" />

          <svg
            className="absolute inset-0 w-full h-full z-[1] pointer-events-none"
            viewBox="0 0 1120 530"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Branded continuous road */}
            <path
              d="M 110 334 C 210 334, 220 165, 330 165 C 440 165, 460 350, 565 350 C 670 350, 690 165, 800 165 C 900 165, 920 334, 1010 334"
              fill="none"
              stroke={brand === 'mack' ? '#f6d5da' : '#f2dbe6'}
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M 110 334 C 210 334, 220 165, 330 165 C 440 165, 460 350, 565 350 C 670 350, 690 165, 800 165 C 900 165, 920 334, 1010 334"
              fill="none"
              stroke={primaryColor}
              strokeWidth="3.5"
              className="road-dash"
            />

            {/* Return arc for 1-hour photo resubmission returning to the same ficha */}
            <path
              d="M 800 125 Q 680 35 565 130 Q 450 205 565 310"
              fill="none"
              stroke="#b4690e"
              strokeWidth={scenario === 'fix' ? '3' : '2'}
              strokeDasharray="6 5"
              opacity={scenario === 'fix' ? '0.92' : '0.2'}
            />

            {/* Pulsing directional arrows */}
            {[
              { x: 218, y: 248, rot: -42 },
              { x: 448, y: 258, rot: 42 },
              { x: 682, y: 258, rot: -42 },
              { x: 905, y: 248, rot: 42 },
            ].map((arr, i) => (
              <g
                key={i}
                className="arrow-pulse"
                transform={`translate(${arr.x}, ${arr.y}) rotate(${arr.rot})`}
              >
                <circle r="13" fill={primaryColor} />
                <path
                  d="M-3 -5 L4 0 L-3 5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Unified Ficha + Foto packet flying directly to stillos3 */}
            <g>
              <rect x="-13" y="-10" width="26" height="20" rx="4" fill="#fff" stroke={primaryColor} strokeWidth="2.2" />
              <circle cx="-5" cy="-1" r="3" fill={primaryColor} />
              <line x1="1" y1="-3" x2="9" y2="-3" stroke="#1d192b" strokeWidth="2" />
              <line x1="1" y1="3" x2="9" y2="3" stroke="#147a49" strokeWidth="2" />
              <animateMotion dur="2s" repeatCount="indefinite" path="M 335 152 Q 450 88 560 315" />
            </g>

            {/* Notification envelope flying from Review Queue to Outcome */}
            <g>
              <rect
                x="-11"
                y="-8"
                width="22"
                height="16"
                rx="3"
                fill={scenario === 'fix' ? '#fff5e3' : scenario === 'exp' ? '#fdecec' : '#eaf8f0'}
                stroke={scenario === 'fix' ? '#b4690e' : scenario === 'exp' ? '#c52828' : '#147a49'}
                strokeWidth="2"
              />
              <path
                d="M-10 -6 L0 2 L10 -6"
                fill="none"
                stroke={scenario === 'fix' ? '#b4690e' : scenario === 'exp' ? '#c52828' : '#147a49'}
                strokeWidth="1.8"
              />
              <animateMotion
                dur="2.2s"
                begin="0.5s"
                repeatCount="indefinite"
                path={
                  scenario === 'fix'
                    ? 'M 800 125 Q 680 35 565 130 Q 450 205 565 310'
                    : 'M 800 152 Q 920 110 1005 300'
                }
              />
            </g>
          </svg>

          {/* 5 Interactive Landmarks */}
          {stops.map((stop) => {
            const pos = stationPositions[stop.id];
            const isActive = stop.id === activeIdx;
            const isDone = stop.id < activeIdx;

            let nodeClasses = 'bg-white border-[#d5cce0]';
            if (isDone) nodeClasses = 'bg-[#eaf8f0] border-[#147a49]';
            if (isActive) {
              if (stop.id === 5 && scenario === 'fix') {
                nodeClasses = 'bg-[#fff5e3] border-[#b4690e] ring-4 ring-[#b4690e]/20 scale-110';
              } else if (stop.id === 5 && scenario === 'exp') {
                nodeClasses = 'bg-[#fdecec] border-[#c52828] ring-4 ring-[#c52828]/20 scale-110';
              } else {
                nodeClasses =
                  brand === 'mack'
                    ? 'bg-white border-[#c8102e] ring-4 ring-[#c8102e]/20 scale-110'
                    : 'bg-white border-[#b80d57] ring-4 ring-[#b80d57]/20 scale-110';
              }
            }

            let badgeBg = '#1d192b';
            if (isDone) badgeBg = '#147a49';
            if (isActive) {
              badgeBg =
                stop.id === 5 && scenario === 'exp'
                  ? '#c52828'
                  : stop.id === 5 && scenario === 'fix'
                  ? '#b4690e'
                  : primaryColor;
            }

            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  moveToStep(stop.id);
                }}
                style={{ left: pos.x, top: pos.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-[4] flex flex-col items-center group cursor-pointer focus-visible:outline-none"
                aria-label={`Parada ${stop.id}: ${stop.label}`}
              >
                <div
                  className={`w-[68px] h-[68px] rounded-[18px] border-[2.5px] shadow-[0_8px_18px_rgba(29,25,43,0.12)] flex items-center justify-center relative transition-all duration-300 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#b80d57]/30 ${nodeClasses}`}
                >
                  <span
                    style={{ backgroundColor: badgeBg }}
                    className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full text-white text-[11px] font-extrabold font-mono tabular-nums flex items-center justify-center border-2 border-white"
                  >
                    {stop.id}
                  </span>
                  {renderStationIcon(stop.id)}
                </div>
                <span className="mt-1.5 bg-[#1d192b]/92 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md whitespace-nowrap shadow-sm">
                  {stop.label}
                </span>
              </button>
            );
          })}

          {/* Articulated Graduate Character */}
          <div
            style={{ left: currentStop.x, top: currentStop.y }}
            className={`absolute z-[6] -translate-x-1/2 -translate-y-[88%] pointer-events-none transition-[left,top] duration-[1150ms] ease-[cubic-bezier(0.35,0.05,0.25,1)] drop-shadow-[0_8px_10px_rgba(29,25,43,0.22)] ${
              isWalking ? 'char-walking' : ''
            }`}
          >
            <GraduateCharacter brand={brand} />
          </div>

          {/* Dynamic Callout Balloon */}
          <div
            key={`${activeIdx}-${scenario}-${brand}`}
            style={{
              left: currentStop.bx,
              top: currentStop.by,
              borderColor:
                activeIdx === 5 && scenario === 'exp'
                  ? '#c52828'
                  : activeIdx === 5 && scenario === 'fix'
                  ? '#b4690e'
                  : primaryColor,
            }}
            className="absolute z-[15] w-[285px] sm:w-[325px] bg-white rounded-xl p-4 shadow-[0_16px_36px_rgba(29,25,43,0.18)] border-2 transition-[left,top] duration-500 balloon-pop"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-1">
              <span
                className="font-mono tabular-nums"
                style={{
                  color:
                    activeIdx === 5 && scenario === 'exp'
                      ? '#c52828'
                      : activeIdx === 5 && scenario === 'fix'
                      ? '#9a5708'
                      : primaryColor,
                }}
              >
                {currentStop.stepText}
              </span>
              <span className="text-[#5f5872]">{currentStop.ownerTag}</span>
            </div>
            <h3 className="text-sm font-extrabold text-[#1d192b] mb-1.5 leading-snug">
              {currentStop.title}
            </h3>
            <p className="text-xs text-[#5f5872] leading-relaxed">{currentStop.description}</p>
            <div className="mt-3 pt-2.5 border-t border-dashed border-[#dfd8e7] flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="text-[#1d192b]">{currentStop.footerLeft}</span>
              <span style={{ color: primaryColor }}>{currentStop.footerRight}</span>
            </div>
          </div>
        </div>

        {/* Bottom Synchronization & Governance Bar */}
        <div className="bg-[#faf8fc] border-t border-[#dfd8e7] px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-white border border-[#dfd8e7] rounded-xl px-4 py-3 flex items-center gap-4">
            <svg width="34" height="34" viewBox="0 0 36 36" className="shrink-0" aria-hidden="true">
              <circle cx="18" cy="18" r="15" fill="#fdf0f6" stroke={primaryColor} strokeWidth="2" />
              <polyline
                points="11 18 16 23 25 13"
                fill="none"
                stroke="#147a49"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1.5">
                <span className="text-[#1d192b] truncate">{currentStop.title}</span>
                <span className="font-mono tabular-nums text-[#147a49] shrink-0">
                  {currentStop.progressPct}%
                </span>
              </div>
              <div className="h-2.5 bg-[#f2eef6] rounded-md overflow-hidden border border-[#e3dceb]">
                <div
                  className="h-full transition-all duration-500 rounded-md"
                  style={{
                    width: `${currentStop.progressPct}%`,
                    background:
                      activeIdx === 5 && scenario === 'exp'
                        ? 'linear-gradient(90deg, #b4690e, #c52828)'
                        : 'linear-gradient(90deg, #147a49, #22a86a)',
                  }}
                />
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-5 border rounded-xl px-4 py-3 flex items-center justify-between gap-4 ${
              currentStop.slaTone === 'danger'
                ? 'bg-[#fdecec] border-[#ebbaba]'
                : 'bg-white border-[#dfd8e7]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#1d192b]">{currentStop.slaTitle}</div>
              <div className="text-[11.5px] text-[#5f5872] mt-0.5">{currentStop.slaDesc}</div>
            </div>
            <div
              className={`text-xs font-mono font-bold whitespace-nowrap shrink-0 ${
                currentStop.slaTone === 'danger' ? 'text-[#c52828]' : 'text-[#147a49]'
              }`}
            >
              {currentStop.slaStatus}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
