import React, { useEffect, useState } from 'react';
import { EQUIPMENT_LIST } from '../data/equipment';
import { useMachineTimers } from '../context/MachineTimerContext';

interface DemoControlPanelProps {
  isOpen: boolean;
  activeMachineId: string | null;
  onSelectMachine: (id: string) => void;
  onClose: () => void;
}

export const DemoControlPanel: React.FC<DemoControlPanelProps> = ({
  isOpen,
  activeMachineId,
  onSelectMachine,
  onClose,
}) => {
  const {
    getMachineState,
    startTimer,
    stopTimer,
    resetTimer,
    markAvailable,
    setCustomTime,
    simulateOver20,
    resetAllDemoData,
  } = useMachineTimers();

  const [targetId, setTargetId] = useState<string>(activeMachineId ?? 'lat-machine');
  const [hours, setHours] = useState<string>('00');
  const [minutes, setMinutes] = useState<string>('15');
  const [seconds, setSeconds] = useState<string>('00');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    Boolean(document.fullscreenElement)
  );

  useEffect(() => {
    if (activeMachineId) {
      setTargetId(activeMachineId);
    }
  }, [activeMachineId]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!isOpen) return null;

  const machineState = getMachineState(targetId);

  const handleApplyCustomTime = (keepRunning: boolean) => {
    const h = Math.max(0, parseInt(hours || '0', 10) || 0);
    const m = Math.max(0, Math.min(59, parseInt(minutes || '0', 10) || 0));
    const s = Math.max(0, Math.min(59, parseInt(seconds || '0', 10) || 0));
    const totalSeconds = h * 3600 + m * 60 + s;
    setCustomTime(targetId, totalSeconds, keepRunning);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted browsers
    }
  };

  return (
    <aside className="demo-drawer" aria-label="Developer Demonstration Controls">
      <div className="demo-drawer-header">
        <div>
          <span className="demo-badge">DEV DEMO CONTROLS</span>
          <p className="demo-hint">Toggle via Shift + D or 3× click cult.fit logo</p>
        </div>
        <button
          type="button"
          className="demo-close-btn"
          onClick={onClose}
          aria-label="Close developer controls"
        >
          ✕
        </button>
      </div>

      <div className="demo-section">
        <label htmlFor="demo-machine-select" className="demo-label">
          TARGET MACHINE
        </label>
        <select
          id="demo-machine-select"
          className="demo-select"
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
        >
          {EQUIPMENT_LIST.map((item) => {
            const st = getMachineState(item.id);
            return (
              <option key={item.id} value={item.id}>
                {item.name} — {st.formattedTime} ({st.status === 'OVER_20' ? '20+ MIN' : st.status})
              </option>
            );
          })}
        </select>

        <div className="demo-live-bar">
          <span className="demo-live-status">
            {machineState.status === 'OVER_20'
              ? '20+ MINUTES'
              : machineState.status === 'IN_USE'
                ? 'IN USE'
                : 'AVAILABLE'}
          </span>
          <span className="demo-live-time">{machineState.formattedTime}</span>
          <button
            type="button"
            className="demo-mini-btn"
            onClick={() => onSelectMachine(targetId)}
          >
            Inspect on Map
          </button>
        </div>
      </div>

      <div className="demo-section">
        <span className="demo-label">TIMER CONTROLS</span>
        <div className="demo-btn-grid">
          <button type="button" className="demo-btn" onClick={() => startTimer(targetId)}>
            Start Timer
          </button>
          <button type="button" className="demo-btn" onClick={() => stopTimer(targetId)}>
            Stop Timer
          </button>
          <button type="button" className="demo-btn" onClick={() => resetTimer(targetId)}>
            Reset Timer
          </button>
          <button type="button" className="demo-btn" onClick={() => markAvailable(targetId)}>
            Mark Available
          </button>
          <button
            type="button"
            className="demo-btn demo-btn--accent"
            onClick={() => simulateOver20(targetId)}
          >
            Simulate 20+ Min
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={() => setCustomTime(targetId, 19 * 60 + 55, true)}
          >
            Set 19:55 (Auto-20m)
          </button>
        </div>
      </div>

      <div className="demo-section">
        <span className="demo-label">SET CUSTOM ELAPSED TIME (HH : MM : SS)</span>
        <div className="demo-custom-row">
          <input
            type="number"
            min={0}
            max={99}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            aria-label="Hours"
            className="demo-time-input"
          />
          <span>:</span>
          <input
            type="number"
            min={0}
            max={59}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            aria-label="Minutes"
            className="demo-time-input"
          />
          <span>:</span>
          <input
            type="number"
            min={0}
            max={59}
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            aria-label="Seconds"
            className="demo-time-input"
          />
          <button
            type="button"
            className="demo-btn demo-btn--apply"
            onClick={() => handleApplyCustomTime(true)}
          >
            Set &amp; Run
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={() => handleApplyCustomTime(false)}
          >
            Set Paused
          </button>
        </div>
      </div>

      <div className="demo-footer">
        <button type="button" className="demo-btn" onClick={handleToggleFullscreen}>
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Kiosk'}
        </button>
        <button type="button" className="demo-btn demo-btn--danger" onClick={resetAllDemoData}>
          Reset All Timers
        </button>
      </div>
    </aside>
  );
};
