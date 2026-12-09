import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  FlowchartId,
  FlowEdgeDef,
  FlowNodeDef,
  OLD_FLOW_EDGES,
  OLD_FLOW_NODES,
  REG_FLOW_EDGES,
  REG_FLOW_NODES,
  RegPathMode,
  REV_FLOW_EDGES,
  REV_FLOW_NODES,
  RevPathMode,
} from '../data/processData';

interface ComputedEdge {
  key: string;
  d: string;
  lx: number;
  ly: number;
  label?: string;
  kind: 'default' | 'yes' | 'no';
  isActive: boolean;
}

interface BalloonPos {
  left: number;
  top: number;
}

function getAnchorGeometry(
  aRect: DOMRect,
  bRect: DOMRect,
  boardRect: DOMRect,
  curveHint?: 'curve-top' | 'curve-left'
) {
  const a = {
    cx: aRect.left - boardRect.left + aRect.width / 2,
    cy: aRect.top - boardRect.top + aRect.height / 2,
    top: aRect.top - boardRect.top,
    bottom: aRect.bottom - boardRect.top,
    left: aRect.left - boardRect.left,
    right: aRect.right - boardRect.left,
  };
  const b = {
    cx: bRect.left - boardRect.left + bRect.width / 2,
    cy: bRect.top - boardRect.top + bRect.height / 2,
    top: bRect.top - boardRect.top,
    bottom: bRect.bottom - boardRect.top,
    left: bRect.left - boardRect.left,
    right: bRect.right - boardRect.left,
  };

  if (curveHint === 'curve-top') {
    const x1 = a.cx;
    const y1 = a.top;
    const x2 = b.cx;
    const y2 = b.top;
    return {
      d: `M ${x1} ${y1} C ${x1} ${y1 - 38}, ${x2} ${y2 - 38}, ${x2} ${y2}`,
      lx: (x1 + x2) / 2,
      ly: Math.min(y1, y2) - 31,
    };
  }

  if (curveHint === 'curve-left') {
    const x1 = a.cx;
    const y1 = a.top;
    const x2 = b.cx;
    const y2 = b.bottom;
    return {
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
      lx: x1 + 42,
      ly: (y1 + y2) / 2,
    };
  }

  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;

  // Same column (vertical)
  if (Math.abs(dx) < 42) {
    if (dy > 0) {
      return {
        d: `M ${a.cx} ${a.bottom} L ${b.cx} ${b.top}`,
        lx: a.cx + 18,
        ly: (a.bottom + b.top) / 2,
      };
    }
    return {
      d: `M ${a.cx} ${a.top} L ${b.cx} ${b.bottom}`,
      lx: a.cx + 18,
      ly: (a.top + b.bottom) / 2,
    };
  }

  // Bottom of one column to top of next column (3-column old flowchart)
  if (dy < -100 && dx > 42) {
    const midX = a.right + (b.left - a.right) / 2;
    return {
      d: `M ${a.right} ${a.cy} L ${midX} ${a.cy} L ${midX} ${b.cy} L ${b.left} ${b.cy}`,
      lx: midX,
      ly: (a.cy + b.cy) / 2,
    };
  }

  // Same row (horizontal)
  if (Math.abs(dy) < 42) {
    if (dx > 0) {
      return {
        d: `M ${a.right} ${a.cy} L ${b.left} ${b.cy}`,
        lx: (a.right + b.left) / 2,
        ly: a.cy - 14,
      };
    }
    return {
      d: `M ${a.left} ${a.cy} L ${b.right} ${b.cy}`,
      lx: (a.left + b.right) / 2,
      ly: a.cy - 14,
    };
  }

  return {
    d: `M ${a.cx} ${dy > 0 ? a.bottom : a.top} L ${b.cx} ${dy > 0 ? b.top : b.bottom}`,
    lx: (a.cx + b.cx) / 2,
    ly: (a.cy + b.cy) / 2,
  };
}

export const FlowchartsView: React.FC = () => {
  const [activeChart, setActiveChart] = useState<FlowchartId>('old');
  const [regPath, setRegPath] = useState<RegPathMode>('ok');
  const [revPath, setRevPath] = useState<RevPathMode>('ok');
  const [cursor, setCursor] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [balloonVisible, setBalloonVisible] = useState<boolean>(true);
  const [computedEdges, setComputedEdges] = useState<ComputedEdge[]>([]);
  const [balloonPos, setBalloonPos] = useState<BalloonPos>({ left: 24, top: 24 });

  const boardRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activePathRef = useRef<SVGPathElement | null>(null);
  const particleRef = useRef<SVGCircleElement | null>(null);

  const nodes: FlowNodeDef[] = useMemo(() => {
    if (activeChart === 'old') return OLD_FLOW_NODES;
    if (activeChart === 'reg') return REG_FLOW_NODES;
    return REV_FLOW_NODES;
  }, [activeChart]);

  const edges: FlowEdgeDef[] = useMemo(() => {
    if (activeChart === 'old') return OLD_FLOW_EDGES;
    if (activeChart === 'reg') return REG_FLOW_EDGES;
    return REV_FLOW_EDGES;
  }, [activeChart]);

  const sequence: number[] = useMemo(() => {
    if (activeChart === 'old') {
      return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
    }
    if (activeChart === 'reg') {
      if (regPath === 'blk') return [0, 1, 2, 3];
      if (regPath === 'fix') return [0, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8];
      return [0, 1, 2, 3, 4, 5, 6, 7, 8];
    }
    if (revPath === 'exp') return [0, 1, 4, 5, 7];
    if (revPath === 'fix') return [0, 1, 4, 5, 6, 0, 1, 2, 3];
    return [0, 1, 2, 3];
  }, [activeChart, regPath, revPath]);

  const safeCursor = Math.min(cursor, sequence.length - 1);
  const activeNodeIdx = sequence[safeCursor] ?? 0;
  const activeNode = nodes[activeNodeIdx];
  const prevNodeIdx = safeCursor > 0 ? sequence[safeCursor - 1] : null;
  const activeFromId = prevNodeIdx !== null ? nodes[prevNodeIdx]?.id : null;
  const activeToId = activeNode?.id ?? null;

  const visitedSet = useMemo(() => {
    return new Set(sequence.slice(0, safeCursor));
  }, [sequence, safeCursor]);

  const recalculateLayout = useCallback(() => {
    const boardEl = boardRef.current;
    if (!boardEl) return;
    const boardRect = boardEl.getBoundingClientRect();
    if (boardRect.width === 0) return;

    const nextEdges: ComputedEdge[] = [];
    for (const edge of edges) {
      const aEl = nodeRefs.current[edge.from];
      const bEl = nodeRefs.current[edge.to];
      if (!aEl || !bEl) continue;
      const geo = getAnchorGeometry(
        aEl.getBoundingClientRect(),
        bEl.getBoundingClientRect(),
        boardRect,
        edge.curveHint
      );
      nextEdges.push({
        key: `${edge.from}-${edge.to}`,
        d: geo.d,
        lx: geo.lx,
        ly: geo.ly,
        label: edge.label,
        kind: edge.kind ?? 'default',
        isActive: activeFromId === edge.from && activeToId === edge.to,
      });
    }
    setComputedEdges(nextEdges);

    // Position balloon neatly beside the active node
    if (activeToId) {
      const nEl = nodeRefs.current[activeToId];
      if (nEl) {
        const nRect = nEl.getBoundingClientRect();
        const bw = Math.min(312, boardRect.width - 24);
        const bh = 185;
        let left = nRect.right - boardRect.left + 16;
        if (left + bw > boardRect.width - 14) {
          left = nRect.left - boardRect.left - bw - 16;
        }
        if (left < 14) {
          left = Math.max(14, Math.min(boardRect.width - bw - 14, nRect.left - boardRect.left));
        }

        let top = nRect.top - boardRect.top - 10;
        if (top + bh > boardRect.height - 14) {
          top = boardRect.height - bh - 14;
        }
        if (top < 14) top = 14;

        setBalloonPos({ left, top });
      }
    }
  }, [edges, activeFromId, activeToId]);

  useLayoutEffect(() => {
    recalculateLayout();
  }, [recalculateLayout, activeChart, regPath, revPath, safeCursor]);

  useEffect(() => {
    const boardEl = boardRef.current;
    if (!boardEl) return;
    const observer = new ResizeObserver(() => recalculateLayout());
    observer.observe(boardEl);
    window.addEventListener('resize', recalculateLayout);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recalculateLayout);
    };
  }, [recalculateLayout]);

  // Animate luminous particle along the active SVG connector path
  useEffect(() => {
    const pathEl = activePathRef.current;
    const dotEl = particleRef.current;
    if (!pathEl || !dotEl) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen || Number.isNaN(totalLen)) return;

    let rafId = 0;
    let startTs: number | null = null;

    const tick = (ts: number) => {
      if (startTs === null) startTs = ts;
      const progress = ((ts - startTs) % 1050) / 1050;
      const pt = pathEl.getPointAtLength(progress * totalLen);
      dotEl.setAttribute('cx', String(pt.x));
      dotEl.setAttribute('cy', String(pt.y));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [computedEdges]);

  // Autoplay tour
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCursor((prev) => {
        if (prev >= sequence.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2900);
    return () => window.clearInterval(id);
  }, [isPlaying, sequence.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setIsPlaying(false);
        setBalloonVisible(true);
        setCursor((prev) => Math.min(sequence.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setIsPlaying(false);
        setBalloonVisible(true);
        setCursor((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sequence.length]);

  const handleChartSwitch = (id: FlowchartId) => {
    setIsPlaying(false);
    setActiveChart(id);
    setCursor(0);
    setBalloonVisible(true);
  };

  const handleNodeClick = (nodeIndex: number) => {
    setIsPlaying(false);
    setBalloonVisible(true);
    const idxInSeq = sequence.indexOf(nodeIndex);
    if (idxInSeq !== -1) {
      setCursor(idxInSeq);
    } else {
      // If user clicked a node belonging to another branch, switch branch automatically so click always works!
      if (activeChart === 'reg' && nodeIndex === 3) {
        setCursor(3);
      } else if (activeChart === 'rev') {
        if (nodeIndex === 7) {
          setRevPath('exp');
          setCursor(4);
        } else if (nodeIndex === 6 || nodeIndex === 4 || nodeIndex === 5) {
          setRevPath('fix');
          const fixSeq = [0, 1, 4, 5, 6, 0, 1, 2, 3];
          setCursor(fixSeq.indexOf(nodeIndex));
        } else {
          setRevPath('ok');
          const okSeq = [0, 1, 2, 3];
          setCursor(Math.max(0, okSeq.indexOf(nodeIndex)));
        }
      }
    }
  };

  const togglePlay = () => {
    setBalloonVisible(true);
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (safeCursor >= sequence.length - 1) setCursor(0);
      setIsPlaying(true);
    }
  };

  const renderNodeCard = (nodeIndex: number) => {
    const node = nodes[nodeIndex];
    const isActive = activeNodeIdx === nodeIndex;
    const isVisited = visitedSet.has(nodeIndex) && !isActive;
    const isDangerHit =
      isActive &&
      ((activeChart === 'reg' && regPath === 'blk' && nodeIndex === 3) ||
        (activeChart === 'rev' && nodeIndex === 7) ||
        (activeChart === 'old' && nodeIndex === 12));

    let surfaceClass = 'bg-white border-[#d6cde2]';
    if (node.variant === 'decision') surfaceClass = 'bg-[#fdf4f8] border-[#e4bfd2] rounded-2xl';
    if (node.variant === 'success') surfaceClass = 'bg-[#f2fbf6] border-[#b7e2cb]';
    if (node.variant === 'warn') surfaceClass = 'bg-[#fff9ec] border-[#ecd199]';
    if (node.variant === 'danger') surfaceClass = 'bg-[#fdf1f1] border-[#ebbaba]';

    if (isVisited) {
      surfaceClass = 'bg-white border-[#147a49] shadow-[0_4px_14px_rgba(20,122,73,0.09)]';
    }
    if (isActive) {
      surfaceClass = isDangerHit
        ? 'bg-[#fdf1f1] border-[#c52828] border-2 ring-4 ring-[#c52828]/15 scale-[1.02] z-[6]'
        : 'bg-white border-[#b80d57] border-2 ring-4 ring-[#b80d57]/15 scale-[1.02] z-[6]';
    }

    const tagTextColor =
      node.tagTone === 'ti'
        ? 'text-[#9a5708]'
        : node.tagTone === 'dec'
        ? 'text-[#b80d57]'
        : node.tagTone === 'ok'
        ? 'text-[#147a49]'
        : node.tagTone === 'err'
        ? 'text-[#c52828]'
        : 'text-[#5f5872]';

    return (
      <button
        key={node.id}
        ref={(el) => {
          nodeRefs.current[node.id] = el;
        }}
        type="button"
        onClick={() => handleNodeClick(nodeIndex)}
        className={`w-full text-left rounded-xl border-[1.5px] px-4 py-3 relative transition-all duration-200 hover:border-[#9e8db4] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57] ${surfaceClass}`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-1">
          <span
            className={`font-mono tabular-nums ${
              isActive
                ? isDangerHit
                  ? 'text-[#c52828]'
                  : 'text-[#b80d57]'
                : isVisited
                ? 'text-[#147a49]'
                : 'text-[#1d192b]'
            }`}
          >
            {node.num}
          </span>
          <span className={`${tagTextColor}`}>{node.tag}</span>
        </div>
        <div className="text-[13.5px] font-bold text-[#1d192b] leading-snug">{node.title}</div>
        <div className="text-[11.5px] text-[#5f5872] mt-0.5 leading-snug">
          {node.subtitle}{' '}
          {node.codeToken && <code className="text-[10.5px]">{node.codeToken}</code>}
        </div>
        {node.branchNote && (
          <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-[#fdecec] border border-dashed border-[#e7b1b1] flex items-center justify-between text-[11px] font-semibold text-[#c52828]">
            <span>{node.branchNote.label}</span>
            <span>{node.branchNote.text}</span>
          </div>
        )}
      </button>
    );
  };

  const hasActiveEdge = computedEdges.some((e) => e.isActive);

  return (
    <div className="space-y-4">
      {/* Sub-navigation for the 3 Flowcharts + Playback Controls */}
      <div className="bg-white border border-[#dfd8e7] rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
            {(
              [
                { id: 'old', label: '1. Antes (13 Etapas)' },
                { id: 'reg', label: '2. Agora: Cadastro' },
                { id: 'rev', label: '3. Agora: Conferência' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleChartSwitch(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeChart === item.id
                    ? 'bg-[#1d192b] text-white shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#b80d57] hover:bg-[#8a0740] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying
              ? 'Pausar Tour'
              : activeChart === 'old'
              ? 'Percorrer 13 Etapas'
              : 'Animar Fluxograma'}
          </button>

          <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setBalloonVisible(true);
                setCursor((p) => Math.max(0, p - 1));
              }}
              disabled={safeCursor <= 0}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#1d192b] hover:bg-white disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setBalloonVisible(true);
                setCursor((p) => Math.min(sequence.length - 1, p + 1));
              }}
              disabled={safeCursor >= sequence.length - 1}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#1d192b] hover:bg-white disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Próximo
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Decision Branch Controls for Flowcharts 2 & 3 */}
        {activeChart === 'reg' && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#5f5872]">Decisão</span>
            <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRegPath('ok');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regPath === 'ok'
                    ? 'bg-white text-[#147a49] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Válido (stillos3)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRegPath('fix');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regPath === 'fix'
                    ? 'bg-white text-[#9a5708] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Corrigir Envio
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRegPath('blk');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regPath === 'blk'
                    ? 'bg-white text-[#c52828] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <Ban className="w-3.5 h-3.5" />
                Link Bloqueado
              </button>
            </div>
          </div>
        )}

        {activeChart === 'rev' && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#5f5872]">Decisão</span>
            <div className="flex items-center gap-1 bg-[#f2eef6] p-1 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRevPath('ok');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  revPath === 'ok'
                    ? 'bg-white text-[#147a49] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Foto Aprovada (A4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRevPath('fix');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  revPath === 'fix'
                    ? 'bg-white text-[#9a5708] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reenvio (1h)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setRevPath('exp');
                  setCursor(0);
                  setBalloonVisible(true);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  revPath === 'exp'
                    ? 'bg-white text-[#c52828] shadow-xs'
                    : 'text-[#5f5872] hover:text-[#1d192b]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Expirado (&gt;1h)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Flowchart Shell */}
      <div className="bg-white border border-[#dfd8e7] rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(29,25,43,0.06)]">
        <div className="bg-[#1d192b] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-balance">
              {activeChart === 'old' &&
                'Fluxograma 1 — Processo Anterior (Google Forms, Manipulação de BD e Script TI)'}
              {activeChart === 'reg' &&
                'Fluxograma 2 — Agora: Do Link à Fila de Conferência (Cadastro Integrado)'}
              {activeChart === 'rev' &&
                'Fluxograma 3 — Agora: Conferência Humana, Correção (1h) e Emissão em Massa'}
            </h2>
            <p className="text-xs sm:text-sm text-[#cfc8df] mt-0.5">
              {activeChart === 'old' &&
                'Visão completa das 13 etapas separadas entre Dados, Arquivos de Foto e Carga Final única pelo TI.'}
              {activeChart === 'reg' &&
                'O Gerencial Fotos fornece produção, contrato e sequência. O portal valida na entrada e grava diretamente no stillos3.'}
              {activeChart === 'rev' &&
                'A análise da foto continua humana. O portal automatiza notificações, retorno na mesma ficha e geração para produção.'}
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums font-semibold whitespace-nowrap shrink-0 text-[#cfc8df]">
            {activeChart === 'old' && (
              <span className="text-[#f4d498]">Passo {safeCursor + 1} / {sequence.length} · Lote Único</span>
            )}
            {activeChart === 'reg' && (
              <span className="text-[#8de2b5]">Passo {safeCursor + 1} / {sequence.length} · Zero Script TI</span>
            )}
            {activeChart === 'rev' && (
              <span className="text-[#8de2b5]">Passo {safeCursor + 1} / {sequence.length} · Fila 15s</span>
            )}
          </div>
        </div>

        {/* Flowchart Interactive Board */}
        <div ref={boardRef} className="relative p-6 sm:p-8 chart-dot-grid min-h-[540px]">
          {/* Dynamic SVG Connectors Layer */}
          <svg
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-[1]"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="arr-def"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#b4a8c4" />
              </marker>
              <marker
                id="arr-act"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#b80d57" />
              </marker>
              <marker
                id="arr-yes"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#147a49" />
              </marker>
              <marker
                id="arr-no"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#c52828" />
              </marker>
            </defs>

            {computedEdges.map((edge) => {
              let stroke = '#cfc6db';
              if (edge.kind === 'yes') stroke = '#9bd6b7';
              if (edge.kind === 'no') stroke = '#e8b4b4';

              if (edge.isActive) {
                stroke =
                  edge.kind === 'yes'
                    ? '#147a49'
                    : edge.kind === 'no'
                    ? '#c52828'
                    : '#b80d57';
              }

              const markerId = edge.isActive
                ? edge.kind === 'yes'
                  ? 'arr-yes'
                  : edge.kind === 'no'
                  ? 'arr-no'
                  : 'arr-act'
                : 'arr-def';

              return (
                <g key={edge.key}>
                  <path
                    ref={edge.isActive ? activePathRef : undefined}
                    d={edge.d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={edge.isActive ? 3.2 : 2.3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={
                      edge.isActive ? undefined : edge.kind === 'no' ? '5 4' : undefined
                    }
                    className={edge.isActive ? 'conn-active-dash' : ''}
                    markerEnd={`url(#${markerId})`}
                  />
                  {edge.label && (
                    <g>
                      <rect
                        x={edge.lx - (edge.label.length * 6.5 + 14) / 2}
                        y={edge.ly - 10}
                        width={edge.label.length * 6.5 + 14}
                        height={20}
                        rx={6}
                        fill="#ffffff"
                        stroke={
                          edge.kind === 'yes'
                            ? '#b7e2cb'
                            : edge.kind === 'no'
                            ? '#ebbaba'
                            : '#dfd8e7'
                        }
                        strokeWidth={1.2}
                      />
                      <text
                        x={edge.lx}
                        y={edge.ly}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="11"
                        fontWeight="700"
                        fill={
                          edge.kind === 'yes'
                            ? '#147a49'
                            : edge.kind === 'no'
                            ? '#c52828'
                            : '#1d192b'
                        }
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {hasActiveEdge && (
              <circle
                ref={particleRef}
                r="5.5"
                fill="#b80d57"
                stroke="#ffffff"
                strokeWidth="2"
              />
            )}
          </svg>

          {/* Flowchart 1: 3 Columns (13 Steps + Final Result) */}
          {activeChart === 'old' && (
            <div className="relative z-[2] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-11">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#b80d57] pb-1 border-b border-[#e5deee]">
                  <span>Dados e Tratamento</span>
                  <span className="font-mono tabular-nums text-[#5f5872]">01–05</span>
                </div>
                {[0, 1, 2, 3, 4].map((idx) => renderNodeCard(idx))}
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#b80d57] pb-1 border-b border-[#e5deee]">
                  <span>Arquivos de Foto</span>
                  <span className="font-mono tabular-nums text-[#5f5872]">06–10</span>
                </div>
                {[5, 6, 7, 8, 9].map((idx) => renderNodeCard(idx))}
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#b80d57] pb-1 border-b border-[#e5deee]">
                  <span>Fichas e Carga Final</span>
                  <span className="font-mono tabular-nums text-[#5f5872]">11–13</span>
                </div>
                {[10, 11, 12, 13].map((idx) => renderNodeCard(idx))}
              </div>
            </div>
          )}

          {/* Flowchart 2: 3x3 Snake Layout (Cadastro) */}
          {activeChart === 'reg' && (
            <div className="relative z-[2] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 items-center">
              {/* Row 1: Left -> Right */}
              {renderNodeCard(0)}
              {renderNodeCard(1)}
              {renderNodeCard(2)}

              {/* Row 2: Right -> Left (matching slide flow) */}
              {renderNodeCard(5)}
              {renderNodeCard(4)}
              {renderNodeCard(3)}

              {/* Row 3: Left -> Right */}
              {renderNodeCard(6)}
              {renderNodeCard(7)}
              {renderNodeCard(8)}
            </div>
          )}

          {/* Flowchart 3: 3x3 Layout (Conferência, Correção & Emissão) */}
          {activeChart === 'rev' && (
            <div className="relative z-[2] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 items-center">
              {/* Row 1 */}
              {renderNodeCard(0)}
              {renderNodeCard(1)}
              {renderNodeCard(2)}

              {/* Row 2 */}
              <div className="hidden md:block" aria-hidden="true" />
              {renderNodeCard(4)}
              {renderNodeCard(3)}

              {/* Row 3 */}
              {renderNodeCard(6)}
              {renderNodeCard(5)}
              {renderNodeCard(7)}
            </div>
          )}

          {/* Auto-positioned Explanatory Callout Balloon */}
          {balloonVisible && activeNode && (
            <div
              key={`${activeChart}-${activeNode.id}-${safeCursor}`}
              style={{ left: balloonPos.left, top: balloonPos.top }}
              className="hidden md:block absolute z-[30] w-[312px] bg-white border-2 border-[#b80d57] rounded-xl p-4 shadow-[0_18px_40px_rgba(29,25,43,0.22)] transition-[left,top] duration-300 balloon-pop"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#b80d57] mb-1">
                <span className="font-mono tabular-nums">{activeNode.balloonNum}</span>
                <button
                  type="button"
                  onClick={() => setBalloonVisible(false)}
                  aria-label="Fechar balão explicativo"
                  className="text-[#5f5872] hover:text-[#1d192b] p-0.5 rounded cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-sm font-extrabold text-[#1d192b] mb-1.5 leading-snug">
                {activeNode.balloonTitle}
              </h3>
              <p className="text-xs text-[#5f5872] leading-relaxed">{activeNode.balloonText}</p>
              <div className="mt-3 pt-2.5 border-t border-dashed border-[#dfd8e7] flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#b80d57]">
                  {activeNode.balloonFoot}
                </span>
                {safeCursor < sequence.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCursor((p) => Math.min(sequence.length - 1, p + 1));
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1d192b] hover:bg-[#b80d57] text-white text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Próximo
                    <ChevronRight className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCursor(0);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1d192b] hover:bg-[#b80d57] text-white text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reiniciar
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Mobile inline explanation card */}
          {activeNode && (
            <div className="md:hidden mt-5 bg-white border-2 border-[#b80d57] rounded-xl p-4 shadow-sm">
              <div className="text-[11px] font-mono font-bold text-[#b80d57] mb-1">
                {activeNode.balloonNum} · {activeNode.balloonFoot}
              </div>
              <h3 className="text-sm font-extrabold text-[#1d192b] mb-1">
                {activeNode.balloonTitle}
              </h3>
              <p className="text-xs text-[#5f5872] leading-relaxed">{activeNode.balloonText}</p>
            </div>
          )}
        </div>

        {/* Footer Summary Note */}
        <div className="bg-[#faf8fc] border-t border-[#dfd8e7] px-6 py-3.5 text-xs text-[#5f5872] flex flex-wrap items-center justify-between gap-3">
          {activeChart === 'old' && (
            <>
              <span>
                <strong className="text-[#1d192b]">Restrição do fluxo antigo:</strong> Uma execução
                por lote via código pelo TI — reexecutar <code>imp_formando.php</code> duplicava ou
                triplicava formandos.
              </span>
              <span className="font-mono tabular-nums text-[#1d192b]">
                13 etapas manuais · manipulações diretas em BD
              </span>
            </>
          )}
          {activeChart === 'reg' && (
            <>
              <span>
                <strong className="text-[#1d192b]">Identidade visual automática:</strong> Contratos
                terminados em <code>F</code> exibem marca Mackenzie; os demais exibem Stillos.
              </span>
              <span className="font-mono text-[#147a49] font-semibold">
                Gravação contínua direto no stillos3
              </span>
            </>
          )}
          {activeChart === 'rev' && (
            <>
              <span>
                <strong className="text-[#1d192b]">Agilidade na equipe:</strong> Com a aba Formandos
                aberta, a lista consulta atualizações a cada 15 segundos mantendo acesso aos demais
                formandos do contrato.
              </span>
              <span className="font-mono text-[#147a49] font-semibold">
                Aprovação libera 2 fichas / folha A4
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
