import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { OLD_MAP_STOPS } from '../data/processData';
import {
  FormsExcelIcon,
  JsonFastStoneIcon,
  PhotoSystemIcon,
  SqlDatabaseIcon,
  TechOperatorCharacter,
  TiTerminalIcon,
} from './SystemIcons';

export const OldProcessMap: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isWalking, setIsWalking] = useState<boolean>(false);
  const [dupRuns, setDupRuns] = useState<number>(1);
  const walkTimeoutRef = useRef<number | null>(null);

  const currentStop = OLD_MAP_STOPS[activeIdx - 1];
  const isDupDemo = dupRuns > 1;

  const moveToStep = (nextIdx: number, resetDup = true) => {
    const clamped = Math.min(5, Math.max(1, nextIdx));
    if (resetDup) setDupRuns(1);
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
      setDupRuns(1);
      if (activeIdx >= 5) {
        moveToStep(1);
      }
      setIsPlaying(true);
    }
  };

  const triggerDuplicateDemo = () => {
    setIsPlaying(false);
    setDupRuns((prev) => (prev >= 3 ? 2 : prev + 1));
    moveToStep(4, false);
  };

  const renderStationIcon = (id: number) => {
    switch (id) {
      case 1:
        return <FormsExcelIcon />;
      case 2:
        return <SqlDatabaseIcon />;
      case 3:
        return <JsonFastStoneIcon />;
      case 4:
        return <TiTerminalIcon />;
      default:
        return <PhotoSystemIcon />;
    }
  };

  const balloonTitle = isDupDemo
    ? `Impacto da ${dupRuns}ª execução do script do TI`
    : currentStop.title;

  const balloonText = isDupDemo
    ? `Por isso o TI não podia rodar em partes: executar imp_formando.php ${dupRuns} vezes no mesmo lote multiplicava todos os formandos já importados (${dupRuns}x registros na base).`
    : currentStop.description;

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="bg-white border border-[#dfd8e7] rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#b80d57] hover:bg-[#8a0740] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar Tour' : 'Iniciar Tour pelo Mapa'}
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

          <span className="hidden lg:inline text-xs text-[#5f5872] ml-2">
            Clique em qualquer estação ou use as setas do teclado
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerDuplicateDemo}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4690e] ${
              isDupDemo
                ? 'bg-[#fdecec] border-[#e6b3b3] text-[#c52828] hover:bg-[#fadede]'
                : 'bg-[#fff5e3] border-[#ebd099] text-[#9a5708] hover:bg-[#ffedd0]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {isDupDemo
              ? `Simulando ${dupRuns}ª Execução (Clique p/ ${dupRuns === 2 ? '3x' : '2x'})`
              : 'Simular 2ª Execução do Script do TI'}
          </button>

          {isDupDemo && (
            <button
              type="button"
              onClick={() => setDupRuns(1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#dfd8e7] bg-white hover:bg-[#f5f4f8] text-xs font-semibold text-[#1d192b] whitespace-nowrap shrink-0 cursor-pointer"
              title="Restaurar execução única"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Interactive Map Stage */}
      <div className="bg-white border border-[#dfd8e7] rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(29,25,43,0.06)]">
        {/* Dark Executive Strip */}
        <div className="bg-[#1d192b] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-balance">
              Mapa 1 — Processo Anterior (Extração Manual, Banco de Dados e Carga Única pelo TI)
            </h2>
            <p className="text-xs sm:text-sm text-[#cfc8df] mt-0.5">
              Trajeto fragmentado em 13 etapas até o script final rodado via código pelo TI uma única vez ao fim do lote.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-[#f4d498] font-semibold whitespace-nowrap shrink-0">
            Parada {activeIdx} / 5 · Lote Único
          </div>
        </div>

        {/* Tactical Map Viewport */}
        <div
          className="relative w-full aspect-[1120/530] min-h-[450px] overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #fdfcfe 0%, #f3eff5 66%, #e8e1ec 100%)',
          }}
        >
          <div className="absolute inset-0 map-tactical-grid pointer-events-none" />

          {/* Road + Pulsing Arrows + Windows XP Flying File Arcs */}
          <svg
            className="absolute inset-0 w-full h-full z-[1] pointer-events-none"
            viewBox="0 0 1120 530"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 110 334 C 210 334, 220 165, 330 165 C 440 165, 460 350, 565 350 C 670 350, 690 165, 800 165 C 900 165, 920 334, 1010 334"
              fill="none"
              stroke="#d5cce0"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M 110 334 C 210 334, 220 165, 330 165 C 440 165, 460 350, 565 350 C 670 350, 690 165, 800 165 C 900 165, 920 334, 1010 334"
              fill="none"
              stroke="#8c809e"
              strokeWidth="3"
              className="road-dash"
            />

            {/* Directional pulsing arrows */}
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
                <circle r="13" fill="#fff" stroke="#8c809e" strokeWidth="2" />
                <path
                  d="M-4 -5 L4 0 L-4 5"
                  fill="none"
                  stroke="#b80d57"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Windows XP Style Flying Documents & Files */}
            <g opacity="0.92">
              {/* Excel sheet flying from Forms (110,334) to BD (330,165) */}
              <g>
                <rect x="-10" y="-12" width="20" height="24" rx="3" fill="#fff" stroke="#1d7044" strokeWidth="2" />
                <line x1="-5" y1="-4" x2="5" y2="-4" stroke="#1d7044" strokeWidth="2" />
                <line x1="-5" y1="2" x2="5" y2="2" stroke="#1d7044" strokeWidth="2" />
                <animateMotion dur="2.1s" repeatCount="indefinite" path="M 110 295 Q 190 135 325 150" />
              </g>
              <g>
                <rect x="-9" y="-11" width="18" height="22" rx="3" fill="#fff" stroke="#673ab7" strokeWidth="2" />
                <line x1="-4" y1="-3" x2="4" y2="-3" stroke="#673ab7" strokeWidth="2" />
                <animateMotion dur="2.1s" begin="0.95s" repeatCount="indefinite" path="M 110 295 Q 190 135 325 150" />
              </g>

              {/* SQL table packet flying from BD (330,165) to FastStone (565,350) */}
              <g>
                <rect x="-11" y="-9" width="22" height="18" rx="3" fill="#fff5e3" stroke="#b4690e" strokeWidth="2" />
                <circle cx="0" cy="0" r="3" fill="#b4690e" />
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 340 155 Q 480 178 560 320" />
              </g>

              {/* Resized photos flying from FastStone (565,350) to TI Script (800,165) */}
              <g>
                <rect x="-11" y="-9" width="22" height="18" rx="3" fill="#eaf3fc" stroke="#1967b2" strokeWidth="2" />
                <circle cx="-3" cy="-2" r="2.2" fill="#1967b2" />
                <path d="M-7 5 L-1 -1 L4 3 L8 0 L8 6 L-7 6 Z" fill="#1967b2" />
                <animateMotion dur="2.2s" begin="0.4s" repeatCount="indefinite" path="M 575 320 Q 640 155 790 155" />
              </g>

              {/* Duplication packets flying when 2nd/3rd run demo is active */}
              {isDupDemo && (
                <>
                  <g>
                    <rect x="-10" y="-12" width="20" height="24" rx="3" fill="#fdecec" stroke="#c52828" strokeWidth="2.2" />
                    <text x="0" y="4" textAnchor="middle" fill="#c52828" fontSize="9" fontWeight="900">
                      2x
                    </text>
                    <animateMotion dur="1.3s" repeatCount="indefinite" path="M 810 165 Q 920 120 1005 305" />
                  </g>
                  <g>
                    <rect x="-10" y="-12" width="20" height="24" rx="3" fill="#fdecec" stroke="#c52828" strokeWidth="2.2" />
                    <text x="0" y="4" textAnchor="middle" fill="#c52828" fontSize="9" fontWeight="900">
                      {dupRuns}x
                    </text>
                    <animateMotion dur="1.3s" begin="0.45s" repeatCount="indefinite" path="M 810 165 Q 940 190 1005 305" />
                  </g>
                </>
              )}
            </g>
          </svg>

          {/* 5 Interactive Stations */}
          {OLD_MAP_STOPS.map((stop) => {
            const isActive = stop.id === activeIdx;
            const isDone = stop.id < activeIdx;
            const isWarnNode = isActive && (stop.id === 2 || stop.id === 4) && !isDupDemo;
            const isErrNode = isActive && stop.id === 4 && isDupDemo;

            let nodeClasses = 'bg-white border-[#d5cce0]';
            if (isDone) nodeClasses = 'bg-[#eaf8f0] border-[#147a49]';
            if (isActive) nodeClasses = 'bg-white border-[#b80d57] ring-4 ring-[#b80d57]/20 scale-110';
            if (isWarnNode) nodeClasses = 'bg-[#fff5e3] border-[#b4690e] ring-4 ring-[#b4690e]/20 scale-110';
            if (isErrNode) nodeClasses = 'bg-[#fdecec] border-[#c52828] ring-4 ring-[#c52828]/25 scale-110';

            let badgeClasses = 'bg-[#1d192b]';
            if (isDone) badgeClasses = 'bg-[#147a49]';
            if (isActive) badgeClasses = isErrNode ? 'bg-[#c52828]' : 'bg-[#b80d57]';

            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  moveToStep(stop.id);
                }}
                style={{ left: stop.x, top: stop.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-[4] flex flex-col items-center group cursor-pointer focus-visible:outline-none"
                aria-label={`Parada ${stop.id}: ${stop.label}`}
              >
                <div
                  className={`w-[68px] h-[68px] rounded-[18px] border-[2.5px] shadow-[0_8px_18px_rgba(29,25,43,0.12)] flex items-center justify-center relative transition-all duration-300 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#b80d57]/30 ${nodeClasses}`}
                >
                  <span
                    className={`absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full text-white text-[11px] font-extrabold font-mono tabular-nums flex items-center justify-center border-2 border-white ${badgeClasses}`}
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

          {/* Articulated Operator Character */}
          <div
            style={{ left: currentStop.x, top: currentStop.y }}
            className={`absolute z-[6] -translate-x-1/2 -translate-y-[88%] pointer-events-none transition-[left,top] duration-[1150ms] ease-[cubic-bezier(0.35,0.05,0.25,1)] drop-shadow-[0_8px_10px_rgba(29,25,43,0.22)] ${
              isWalking ? 'char-walking' : ''
            }`}
          >
            <TechOperatorCharacter />
          </div>

          {/* Dynamic Callout Balloon */}
          <div
            key={`${activeIdx}-${dupRuns}`}
            style={{ left: currentStop.bx, top: currentStop.by }}
            className={`absolute z-[15] w-[285px] sm:w-[325px] bg-white rounded-xl p-4 shadow-[0_16px_36px_rgba(29,25,43,0.18)] border-2 transition-[left,top] duration-500 balloon-pop ${
              isDupDemo ? 'border-[#c52828]' : 'border-[#1d192b]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-1">
              <span className={`font-mono tabular-nums ${isDupDemo ? 'text-[#c52828]' : 'text-[#9a5708]'}`}>
                {currentStop.stepText}
              </span>
              <span className="text-[#5f5872]">
                {isDupDemo ? 'Risco Crítico · Duplicidade' : currentStop.ownerTag}
              </span>
            </div>
            <h3 className="text-sm font-extrabold text-[#1d192b] mb-1.5 leading-snug">
              {balloonTitle}
            </h3>
            <p className="text-xs text-[#5f5872] leading-relaxed">{balloonText}</p>
            <div className="mt-3 pt-2.5 border-t border-dashed border-[#dfd8e7] flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="text-[#1d192b] font-mono tabular-nums">{currentStop.footerLeft}</span>
              <span className={isDupDemo ? 'text-[#c52828]' : 'text-[#9a5708]'}>
                {isDupDemo ? `${dupRuns}x registros multiplicados` : currentStop.footerRight}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom XP Transfer Monitor & Batch Status */}
        <div className="bg-[#faf8fc] border-t border-[#dfd8e7] px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-white border border-[#dfd8e7] rounded-xl px-4 py-3 flex items-center gap-4">
            <svg width="34" height="34" viewBox="0 0 36 36" className="shrink-0" aria-hidden="true">
              <rect x="2" y="6" width="14" height="18" rx="2" fill="#e2dce8" stroke="#1d192b" strokeWidth="1.8" />
              <rect x="20" y="12" width="14" height="18" rx="2" fill="#fff5e3" stroke="#b4690e" strokeWidth="1.8" />
              <path d="M14 11 Q18 4 24 11" fill="none" stroke="#b80d57" strokeWidth="2" strokeDasharray="2 2" />
            </svg>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1.5">
                <span className="text-[#1d192b] truncate">{balloonTitle}</span>
                <span className="font-mono tabular-nums text-[#9a5708] shrink-0">
                  {currentStop.progressPct}%
                </span>
              </div>
              <div className="h-2.5 bg-[#f2eef6] rounded-md overflow-hidden border border-[#e3dceb]">
                <div
                  className="h-full transition-all duration-500 rounded-md"
                  style={{
                    width: `${currentStop.progressPct}%`,
                    background: isDupDemo
                      ? 'linear-gradient(90deg, #b4690e, #c52828)'
                      : 'linear-gradient(90deg, #5f5872, #b4690e)',
                  }}
                />
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-5 border rounded-xl px-4 py-3 flex items-center justify-between gap-4 transition-colors ${
              isDupDemo
                ? 'bg-[#fdecec] border-[#ebbaba]'
                : 'bg-white border-[#dfd8e7]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#1d192b]">
                Status do Lote no Script do TI
              </div>
              <div className="text-[11.5px] text-[#5f5872] mt-0.5">
                {isDupDemo
                  ? `Reexecução ${dupRuns}x gera duplicidade — por isso o lote aguardava até o fim.`
                  : 'Execução única no final para evitar duplicar ou triplicar registros.'}
              </div>
            </div>
            <div
              className={`text-xs font-mono font-bold tabular-nums whitespace-nowrap shrink-0 ${
                isDupDemo ? 'text-[#c52828]' : 'text-[#9a5708]'
              }`}
            >
              {isDupDemo ? `${dupRuns}x Duplicado` : '1x Final'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
