import React from 'react';
import { CATEGORIES, EQUIPMENT_BY_ID } from '../data/equipment';
import { useMachineTimers } from '../context/MachineTimerContext';
import { CultHeaderSlashes } from './CultIcons';

interface MachineInfoPanelProps {
  machineId: string;
  onClose: () => void;
}

export const MachineInfoPanel: React.FC<MachineInfoPanelProps> = ({
  machineId,
  onClose,
}) => {
  const { getMachineState } = useMachineTimers();
  const machine = EQUIPMENT_BY_ID[machineId];

  if (!machine) return null;

  const timerState = getMachineState(machineId);
  const statusLabel =
    timerState.status === 'OVER_20'
      ? '20+ MINUTES'
      : timerState.status === 'IN_USE'
        ? 'IN USE'
        : 'AVAILABLE';

  const categoryLabels = machine.categories
    .map((catId) => CATEGORIES.find((c) => c.id === catId)?.label)
    .filter(Boolean);

  return (
    <div
      className="machine-panel-backdrop"
      role="dialog"
      aria-modal="false"
      aria-label={`${machine.name} usage details`}
    >
      <div className="machine-panel">
        <div className="machine-panel-topbar">
          <div className="machine-panel-eyebrow">
            <CultHeaderSlashes />
            <span>SELECTED EQUIPMENT STATUS</span>
          </div>
          <button
            type="button"
            className="machine-panel-close"
            onClick={onClose}
            aria-label="Close machine panel and return to floor plan"
          >
            <span aria-hidden="true">←</span> BACK TO FLOOR PLAN
          </button>
        </div>

        <div className="machine-panel-body">
          <div className="machine-panel-identity">
            <div className="machine-meta-group">
              <span className="machine-meta-label">MACHINE</span>
              <h3 className="machine-meta-title">{machine.name.toUpperCase()}</h3>
            </div>

            <div className="machine-meta-group">
              <span className="machine-meta-label">FLOOR / LOCATION</span>
              <p className="machine-meta-location">{machine.floorLocation.toUpperCase()}</p>
            </div>

            <div className="machine-category-tags">
              {categoryLabels.map((label) => (
                <span key={label} className="machine-category-tag">
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="machine-panel-telemetry">
            <div className="telemetry-block">
              <span className="machine-meta-label">USAGE STATUS</span>
              <div
                className={`status-badge status-badge--${
                  timerState.status === 'OVER_20'
                    ? 'over20'
                    : timerState.status === 'IN_USE'
                      ? 'inuse'
                      : 'available'
                }`}
              >
                <span className="status-dot" aria-hidden="true" />
                <span>{statusLabel}</span>
              </div>
            </div>

            <div className="telemetry-block">
              <span className="machine-meta-label">ELAPSED TIME</span>
              <div
                className={`stopwatch-readout ${
                  timerState.status === 'OVER_20'
                    ? 'stopwatch-readout--over20'
                    : timerState.status === 'AVAILABLE'
                      ? 'stopwatch-readout--available'
                      : ''
                }`}
                aria-live="off"
              >
                {timerState.formattedTime}
              </div>
              <span className="stopwatch-subnote">
                {timerState.status === 'AVAILABLE'
                  ? 'No active session'
                  : timerState.isRunning
                    ? 'Simulated stopwatch running'
                    : 'Simulated stopwatch paused'}
              </span>
            </div>
          </div>
        </div>

        {timerState.status === 'OVER_20' && (
          <div className="machine-over20-notice" role="status">
            <svg
              viewBox="0 0 24 24"
              className="over20-clock-icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.5" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
            <p>
              This machine has been in use for over 20 minutes. You may check with the user or gym
              staff regarding availability.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
