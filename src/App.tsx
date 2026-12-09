/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { MainView } from './data/processData';
import { OldProcessMap } from './components/OldProcessMap';
import { NewProcessMap } from './components/NewProcessMap';
import { FlowchartsView } from './components/FlowchartsView';
import { ComparisonView } from './components/ComparisonView';

const NAV_ITEMS: { id: MainView; label: string }[] = [
  { id: 'map-old', label: 'Mapa Anterior' },
  { id: 'map-new', label: 'Mapa Novo' },
  { id: 'flowcharts', label: 'Fluxogramas' },
  { id: 'compare', label: 'Comparativo' },
];

export default function App() {
  const [activeView, setActiveView] = useState<MainView>('map-old');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside certain embedded iframes
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f4f8] text-[#1d192b]">
      {/* Brand Accent Line */}
      <div
        className="h-1 w-full shrink-0"
        style={{
          background: 'linear-gradient(90deg, #b80d57 0%, #e21b6f 52%, #1d192b 100%)',
        }}
      />

      {/* Top Bar — 3-zone executive contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#dfd8e7]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('map-old')}
            className="text-lg font-extrabold tracking-tight text-[#1d192b] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57]"
          >
            Grupo Stillos
          </button>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-6 overflow-x-auto no-scrollbar"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`relative py-5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57] ${
                    isActive
                      ? 'text-[#b80d57]'
                      : 'text-[#5f5872] hover:text-[#1d192b]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#b80d57] rounded-t-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1d192b] hover:bg-[#b80d57] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b80d57]"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  Sair da Tela Cheia
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  Tela Cheia
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-5 sm:px-8 pt-6 pb-12">
        {/* Quiet Editorial Section Header */}
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5f5872]">
              <span className="text-[#b80d57]">Portal de Identificação</span>
              <span aria-hidden="true">·</span>
              <span>Apresentação Executiva</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1d192b] mt-0.5 text-balance">
              {activeView === 'map-old' && 'Mapa Animado — Processo Anterior'}
              {activeView === 'map-new' && 'Mapa Animado — Novo Portal Integrado'}
              {activeView === 'flowcharts' && 'Fluxogramas Animados com Balões Autoexplicativos'}
              {activeView === 'compare' && 'Comparativo Executivo & Ganhos Operacionais'}
            </h1>
          </div>

          <div className="text-xs text-[#5f5872]">
            {activeView === 'map-old' && 'Google Forms · Excel · Banco Direto · Carga Única TI'}
            {activeView === 'map-new' && 'Link sem senha · stillos3 · Conferência 15s · Emissão A4'}
            {activeView === 'flowcharts' && '3 fluxogramas completos · Decisões interativas'}
            {activeView === 'compare' && 'Transferência de dados · Vantagens, limitações e riscos'}
          </div>
        </div>

        {/* Active View */}
        {activeView === 'map-old' && <OldProcessMap />}
        {activeView === 'map-new' && <NewProcessMap />}
        {activeView === 'flowcharts' && <FlowchartsView />}
        {activeView === 'compare' && <ComparisonView />}
      </main>
    </div>
  );
}
