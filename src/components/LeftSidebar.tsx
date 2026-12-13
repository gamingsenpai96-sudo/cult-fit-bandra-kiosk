import React, { useRef } from 'react';
import {
  CalendarIcon,
  CultLogo,
  ProgressBarsIcon,
  QrCodeGraphic,
  StarIcon,
} from './CultIcons';

interface LeftSidebarProps {
  onSecretDemoTrigger: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ onSecretDemoTrigger }) => {
  const clickStreakRef = useRef<{ count: number; lastClick: number }>({
    count: 0,
    lastClick: 0,
  });

  const handleLogoClick = () => {
    const now = Date.now();
    if (now - clickStreakRef.current.lastClick > 750) {
      clickStreakRef.current.count = 1;
    } else {
      clickStreakRef.current.count += 1;
    }
    clickStreakRef.current.lastClick = now;

    if (clickStreakRef.current.count >= 3) {
      clickStreakRef.current.count = 0;
      onSecretDemoTrigger();
    }
  };

  return (
    <aside className="col-branding" aria-label="Cult.fit Branding and App Information">
      <div
        className="brand-logo-wrap"
        onClick={handleLogoClick}
        title="Cult.fit Bandra"
      >
        <CultLogo className="cult-logo" />
      </div>

      <div className="hero-title-block">
        <h1 className="hero-heading">
          <span className="hero-heading-white">FIND YOUR</span>
          <span className="hero-heading-yellow">EQUIPMENT</span>
        </h1>

        <div className="hero-instruction">
          <span className="hero-instruction-bar" aria-hidden="true" />
          <p className="hero-instruction-text">
            Select a workout category to see the relevant machines on the gym layout.
          </p>
        </div>
      </div>

      <div className="qr-section">
        <QrCodeGraphic />
        <div className="qr-copy">
          <span className="qr-line-white">SCAN TO</span>
          <span className="qr-line-white">OPEN</span>
          <span className="qr-line-yellow">CULT.FIT APP</span>
          <span className="qr-arrow" aria-hidden="true">→</span>
        </div>
      </div>

      <ul className="sidebar-features">
        <li className="sidebar-feature-item">
          <CalendarIcon />
          <span>Book Classes</span>
        </li>
        <li className="sidebar-feature-item">
          <ProgressBarsIcon />
          <span>Track Progress</span>
        </li>
        <li className="sidebar-feature-item">
          <StarIcon />
          <span>Get Personalised Plans</span>
        </li>
      </ul>
    </aside>
  );
};
