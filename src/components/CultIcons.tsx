import React from 'react';
import { CategoryId } from '../data/equipment';

export const CultLogo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={className} aria-label="cult.fit">
    <svg viewBox="0 0 180 78" className="cult-logo-stripes" aria-hidden="true">
      {/* Cyan stripe */}
      <polygon points="48,4 74,4 32,58 6,58" fill="#00BDE8" />
      {/* Pink stripe */}
      <polygon points="86,4 112,4 62,69 36,69" fill="#F42D79" />
      {/* Yellow stripe */}
      <polygon points="124,4 150,4 108,58 82,58" fill="#FEE504" />
    </svg>
    <div className="cult-logo-wordmark">cult.fit</div>
  </div>
);

export const CultHeaderSlashes: React.FC = () => (
  <svg viewBox="0 0 64 52" className="floor-header-slashes" aria-hidden="true">
    <polygon points="18,4 32,4 14,48 0,48" fill="#FEE504" />
    <polygon points="42,4 56,4 38,48 24,48" fill="#FEE504" />
  </svg>
);

export const QrCodeGraphic: React.FC = () => {
  // Deterministic crisp 21x21 QR-like matrix with finder patterns
  const grid = [
    '111111101011011111111',
    '100000100101001000001',
    '101110101110101011101',
    '101110100110001011101',
    '101110101011101011101',
    '100000101100101000001',
    '111111101010101111111',
    '000000001101000000000',
    '110110110010111010110',
    '011001001101001101001',
    '101110111011010110111',
    '010011001100101001100',
    '110101110101110110011',
    '000000001011010010101',
    '111111101100111011010',
    '100000100111001010111',
    '101110101001110111001',
    '101110101110001001110',
    '101110100101101110011',
    '100000101011010010100',
    '111111101101011101011',
  ];

  return (
    <div className="qr-frame" aria-label="Cult.fit App QR Code">
      <div className="qr-inner">
        <svg viewBox="0 0 21 21" className="qr-svg" shapeRendering="crispEdges">
          <rect width="21" height="21" fill="#FFFFFF" />
          {grid.map((row, y) =>
            row.split('').map((cell, x) =>
              cell === '1' ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#000000" />
              ) : null
            )
          )}
        </svg>
      </div>
    </div>
  );
};

export const CalendarIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="sidebar-feature-icon" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="5" width="20" height="19" rx="2.5" />
    <line x1="4" y1="11" x2="24" y2="11" />
    <line x1="9" y1="3" x2="9" y2="7" />
    <line x1="19" y1="3" x2="19" y2="7" />
    <circle cx="9.5" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="14" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="18.5" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="9.5" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="14" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="18.5" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const ProgressBarsIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="sidebar-feature-icon" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="16" width="4.5" height="8" rx="0.8" />
    <rect x="11.75" y="10" width="4.5" height="14" rx="0.8" />
    <rect x="19.5" y="4" width="4.5" height="20" rx="0.8" />
  </svg>
);

export const StarIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="sidebar-feature-icon" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="14,3.5 17.3,10.2 24.6,11.2 19.3,16.4 20.6,23.7 14,20.2 7.4,23.7 8.7,16.4 3.4,11.2 10.7,10.2" />
  </svg>
);

export const CategoryIcon: React.FC<{ id: CategoryId }> = ({ id }) => {
  switch (id) {
    case 'cardio':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Treadmill runner matching Cult signage */}
          <circle cx="38" cy="11" r="4.2" />
          <path d="M29 19 L36 17 L41 24 L47 24" />
          <path d="M29 19 L23 23 L26 27" />
          <path d="M35 18 L31 29 L23 35 L18 35" />
          <path d="M31 29 L38 35 L39 43" />
          {/* Treadmill deck & console */}
          <rect x="12" y="43" width="38" height="6" rx="3" />
          <path d="M44 43 L48 25 L54 22 L51 28 L47 28" />
        </svg>
      );
    case 'upper-body':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
          {/* Bold Dumbbell matching Cult signage */}
          <rect x="21" y="25" width="22" height="6" rx="1" />
          <rect x="14" y="16" width="7" height="24" rx="2.5" />
          <rect x="43" y="16" width="7" height="24" rx="2.5" />
          <rect x="8" y="20" width="6" height="16" rx="2" />
          <rect x="50" y="20" width="6" height="16" rx="2" />
        </svg>
      );
    case 'lower-body':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Squatting person icon */}
          <circle cx="35" cy="11" r="4.2" />
          <path d="M34 17 L27 28 L39 33 L37 44 L43 44" />
          <path d="M31 21 L42 20 L44 23" />
          <path d="M26 28 L29 36 L27 44" />
          <line x1="20" y1="48" x2="46" y2="48" />
        </svg>
      );
    case 'full-body':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Double-biceps flexing silhouette */}
          <circle cx="32" cy="15" r="4.5" />
          <path d="M22 25 C17 25 14 23 13 18 C12 14 15 12 18 14 L20 19" />
          <path d="M42 25 C47 25 50 23 51 18 C52 14 49 12 46 14 L44 19" />
          <path d="M13 22 C11 28 16 32 23 31 L24 46 L40 46 L41 31 C48 32 53 28 51 22" />
          <path d="M25 23 L32 25 L39 23" />
          <line x1="27" y1="36" x2="37" y2="36" />
        </svg>
      );
    case 'group-fitness':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Three overlapping people matching Cult signage */}
          <circle cx="32" cy="16" r="5" />
          <circle cx="17" cy="20" r="4.2" />
          <circle cx="47" cy="20" r="4.2" />
          <path d="M22 44 C22 33 26 28 32 28 C38 28 42 33 42 44 Z" />
          <path d="M9 44 C9 35 12.5 31 17 31 C20 31 22.5 32.5 24 35" />
          <path d="M55 44 C55 35 51.5 31 47 31 C44 31 41.5 32.5 40 35" />
        </svg>
      );
    case 'custom-goal':
      return (
        <svg viewBox="0 0 64 56" className="category-icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Bullseye target with arrow */}
          <circle cx="31" cy="29" r="17" />
          <circle cx="31" cy="29" r="10.5" />
          <circle cx="31" cy="29" r="4" />
          <line x1="31" y1="29" x2="49" y2="11" />
          <polyline points="43,11 49,11 49,17" />
          <polyline points="46,8 49,11 52,14" />
        </svg>
      );
  }
};
