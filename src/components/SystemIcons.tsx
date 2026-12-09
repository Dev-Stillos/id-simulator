import React from 'react';
import { BrandMode, NewScenario } from '../data/processData';

export const FormsExcelIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="4" y="6" width="20" height="26" rx="3" fill="#673ab7" />
    <line x1="9" y1="14" x2="19" y2="14" stroke="#fff" strokeWidth="2" />
    <line x1="9" y1="20" x2="19" y2="20" stroke="#fff" strokeWidth="2" />
    <rect x="22" y="16" width="22" height="24" rx="3" fill="#1d7044" stroke="#fff" strokeWidth="2" />
    <text x="33" y="33" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">
      X
    </text>
  </svg>
);

export const SqlDatabaseIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <ellipse cx="24" cy="11" rx="14" ry="5.5" fill="#1967b2" />
    <path d="M10 11 v10 c0 3 6.3 5.5 14 5.5 s14-2.5 14-5.5 V11" fill="#2c82d6" />
    <path d="M10 21 v10 c0 3 6.3 5.5 14 5.5 s14-2.5 14-5.5 V21" fill="#155799" />
    <ellipse cx="24" cy="11" rx="14" ry="5.5" fill="#4aa3f7" />
    <circle cx="33" cy="23" r="2" fill="#ffca28" />
    <circle cx="33" cy="31" r="2" fill="#34d399" />
  </svg>
);

export const JsonFastStoneIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <g className="spin-slow">
      <circle cx="18" cy="18" r="8" fill="none" stroke="#b4690e" strokeWidth="4" strokeDasharray="4 3" />
      <circle cx="18" cy="18" r="4" fill="#b4690e" />
    </g>
    <rect x="20" y="20" width="22" height="19" rx="3" fill="#fff" stroke="#1d192b" strokeWidth="2.2" />
    <circle cx="27" cy="27" r="2.2" fill="#b80d57" />
    <path d="M23 36 L29 30 L34 34 L38 29 L40 36 Z" fill="#1d192b" />
  </svg>
);

export const TiTerminalIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="6" y="8" width="36" height="28" rx="5" fill="#1d192b" />
    <path
      d="M13 18 L19 22 L13 26"
      fill="none"
      stroke="#34d399"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1="22" y1="26" x2="31" y2="26" stroke="#ffca28" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="27" y="28" width="16" height="14" rx="3" fill="#7c3aed" stroke="#fff" strokeWidth="1.5" />
    <text x="35" y="38" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="900">
      TI
    </text>
  </svg>
);

export const PhotoSystemIcon: React.FC = () => (
  <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="8" y="10" width="32" height="28" rx="4" fill="#efebf4" stroke="#1d192b" strokeWidth="2.2" />
    <rect x="13" y="16" width="10" height="12" rx="2" fill="#b80d57" />
    <line x1="26" y1="18" x2="35" y2="18" stroke="#1d192b" strokeWidth="2.2" />
    <line x1="26" y1="23" x2="35" y2="23" stroke="#1d192b" strokeWidth="2.2" />
    <line x1="13" y1="32" x2="35" y2="32" stroke="#147a49" strokeWidth="2.5" />
  </svg>
);

export const PortalLinkIcon: React.FC<{ brand: BrandMode }> = ({ brand }) => {
  const accent = brand === 'mack' ? '#c8102e' : '#b80d57';
  const soft = brand === 'mack' ? '#fdecec' : '#fdf1f6';
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="10" width="36" height="28" rx="6" fill={soft} stroke={accent} strokeWidth="2.2" />
      <path
        d="M18 24 A5 5 0 0 1 24 19 L28 19 A5 5 0 0 1 28 29 L25 29"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M30 24 A5 5 0 0 1 24 29 L20 29 A5 5 0 0 1 20 19 L23 19"
        fill="none"
        stroke="#1d192b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const ShieldCheckIcon: React.FC = () => (
  <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
    <path
      d="M24 6 L38 12 V24 C38 33 31 39 24 42 C17 39 10 33 10 24 V12 Z"
      fill="#eaf8f0"
      stroke="#147a49"
      strokeWidth="2.5"
    />
    <polyline
      points="17 24 22 29 31 19"
      fill="none"
      stroke="#147a49"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const StillosDbIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <ellipse cx="22" cy="12" rx="13" ry="5" fill="#b80d57" />
    <path d="M9 12 v10 c0 2.8 5.8 5 13 5 s13-2.2 13-5 V12" fill="#88073f" />
    <path d="M9 22 v10 c0 2.8 5.8 5 13 5 s13-2.2 13-5 V22" fill="#5e052b" />
    <ellipse cx="22" cy="12" rx="13" ry="5" fill="#e21b6f" />
    <rect x="27" y="24" width="16" height="14" rx="3" fill="#147a49" stroke="#fff" strokeWidth="1.8" />
    <circle cx="35" cy="31" r="2.5" fill="#fff" />
  </svg>
);

export const RadarReviewIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
    <circle className="radar-ring" cx="24" cy="24" r="14" fill="none" stroke="#b80d57" strokeWidth="2" />
    <circle cx="22" cy="22" r="9" fill="#fdf0f6" stroke="#1d192b" strokeWidth="2.5" />
    <line x1="29" y1="29" x2="38" y2="38" stroke="#b80d57" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const OutcomeStationIcon: React.FC<{ scenario: NewScenario }> = ({ scenario }) => {
  if (scenario === 'fix') {
    return (
      <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="12" width="32" height="24" rx="4" fill="#fff5e3" stroke="#b4690e" strokeWidth="2.3" />
        <path d="M10 15 L24 25 L38 15" fill="none" stroke="#b4690e" strokeWidth="2.2" />
        <circle cx="36" cy="34" r="8" fill="#b4690e" stroke="#fff" strokeWidth="1.6" />
        <path d="M36 30 V34 L39 36" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (scenario === 'exp') {
    return (
      <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="#fdecec" stroke="#c52828" strokeWidth="2.4" />
        <path d="M24 14 V24 L31 28" fill="none" stroke="#c52828" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="14" y1="14" x2="34" y2="34" stroke="#c52828" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="10" y="7" width="28" height="34" rx="3" fill="#fff" stroke="#147a49" strokeWidth="2.4" />
      <rect x="14" y="12" width="20" height="10" rx="2" fill="#eaf8f0" stroke="#147a49" strokeWidth="1.5" />
      <rect x="14" y="25" width="20" height="10" rx="2" fill="#eaf8f0" stroke="#147a49" strokeWidth="1.5" />
    </svg>
  );
};

export const TechOperatorCharacter: React.FC = () => (
  <svg width="56" height="62" viewBox="0 0 64 68" aria-hidden="true">
    <g className="char-body">
      <circle cx="31" cy="14" r="10" fill="#ffd8b4" stroke="#1d192b" strokeWidth="2.6" />
      <path d="M21 12 C23 4, 39 4, 41 12" fill="#2b2540" />
      <rect x="21" y="25" width="20" height="21" rx="6" fill="#2b2540" stroke="#1d192b" strokeWidth="2.6" />
      <rect x="33" y="29" width="5" height="7" rx="1" fill="#ffca28" />
      <path d="M21 29 L13 38" stroke="#1d192b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M41 29 L49 36" stroke="#1d192b" strokeWidth="3.5" strokeLinecap="round" />
    </g>
    <path className="leg-l" d="M27 46 L23 62" stroke="#1d192b" strokeWidth="4" strokeLinecap="round" />
    <path className="leg-r" d="M35 46 L39 62" stroke="#1d192b" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const GraduateCharacter: React.FC<{ brand: BrandMode }> = ({ brand }) => {
  const color = brand === 'mack' ? '#c8102e' : '#b80d57';
  return (
    <svg width="56" height="62" viewBox="0 0 64 68" aria-hidden="true">
      <g className="char-body">
        <path d="M18 11 L31 5 L44 11 L31 16 Z" fill={color} stroke="#1d192b" strokeWidth="2" />
        <circle cx="31" cy="17" r="9.5" fill="#ffd8b4" stroke="#1d192b" strokeWidth="2.5" />
        <rect x="21" y="27" width="20" height="20" rx="6" fill={color} stroke="#1d192b" strokeWidth="2.5" />
        <path d="M21 31 L13 38" stroke="#1d192b" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M41 31 L49 36" stroke="#1d192b" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <path className="leg-l" d="M27 47 L23 62" stroke="#1d192b" strokeWidth="4" strokeLinecap="round" />
      <path className="leg-r" d="M35 47 L39 62" stroke="#1d192b" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
};
