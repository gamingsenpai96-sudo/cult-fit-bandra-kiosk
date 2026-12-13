import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  EQUIPMENT_LIST,
  OVER_20_THRESHOLD_MS,
  UsageStatus,
  formatElapsedTime,
  getUsageStatus,
} from '../data/equipment';

export interface MachineTimerRecord {
  id: string;
  isRunning: boolean;
  accumulatedMs: number;
  startedAt: number | null;
}

export interface ComputedMachineState {
  id: string;
  isRunning: boolean;
  elapsedMs: number;
  formattedTime: string;
  status: UsageStatus;
}

interface MachineTimerContextValue {
  now: number;
  getMachineState: (id: string) => ComputedMachineState;
  startTimer: (id: string) => void;
  stopTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  markAvailable: (id: string) => void;
  setCustomTime: (id: string, totalSeconds: number, keepRunning?: boolean) => void;
  simulateOver20: (id: string) => void;
  resetAllDemoData: () => void;
}

const MachineTimerContext = createContext<MachineTimerContextValue | null>(null);

function createInitialTimers(referenceNow: number): Record<string, MachineTimerRecord> {
  const record: Record<string, MachineTimerRecord> = {};
  for (const item of EQUIPMENT_LIST) {
    const initialMs = item.initialElapsedSeconds * 1000;
    record[item.id] = {
      id: item.id,
      isRunning: item.initiallyRunning,
      accumulatedMs: initialMs,
      startedAt: item.initiallyRunning ? referenceNow : null,
    };
  }
  return record;
}

function computeElapsed(entry: MachineTimerRecord, now: number): number {
  if (!entry.isRunning || entry.startedAt === null) {
    return entry.accumulatedMs;
  }
  return entry.accumulatedMs + Math.max(0, now - entry.startedAt);
}

export const MachineTimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timers, setTimers] = useState<Record<string, MachineTimerRecord>>(() =>
    createInitialTimers(Date.now())
  );
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 250);
    return () => window.clearInterval(interval);
  }, []);

  const getMachineState = useCallback(
    (id: string): ComputedMachineState => {
      const entry = timers[id];
      if (!entry) {
        return {
          id,
          isRunning: false,
          elapsedMs: 0,
          formattedTime: '00:00:00',
          status: 'AVAILABLE',
        };
      }
      const elapsedMs = computeElapsed(entry, now);
      return {
        id,
        isRunning: entry.isRunning,
        elapsedMs,
        formattedTime: formatElapsedTime(elapsedMs),
        status: getUsageStatus(elapsedMs, entry.isRunning),
      };
    },
    [timers, now]
  );

  const startTimer = useCallback((id: string) => {
    const timestamp = Date.now();
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing || existing.isRunning) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          isRunning: true,
          startedAt: timestamp,
        },
      };
    });
  }, []);

  const stopTimer = useCallback((id: string) => {
    const timestamp = Date.now();
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing || !existing.isRunning) return prev;
      const elapsed = computeElapsed(existing, timestamp);
      return {
        ...prev,
        [id]: {
          ...existing,
          isRunning: false,
          accumulatedMs: elapsed,
          startedAt: null,
        },
      };
    });
  }, []);

  const resetTimer = useCallback((id: string) => {
    const timestamp = Date.now();
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          accumulatedMs: 0,
          startedAt: existing.isRunning ? timestamp : null,
        },
      };
    });
  }, []);

  const markAvailable = useCallback((id: string) => {
    const timestamp = Date.now();
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          isRunning: false,
          accumulatedMs: 0,
          startedAt: null,
        },
      };
    });
  }, []);

  const setCustomTime = useCallback((id: string, totalSeconds: number, keepRunning = true) => {
    const timestamp = Date.now();
    const clampedMs = Math.max(0, Math.floor(totalSeconds)) * 1000;
    const shouldRun = keepRunning && (clampedMs > 0 || keepRunning);
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          isRunning: shouldRun,
          accumulatedMs: clampedMs,
          startedAt: shouldRun ? timestamp : null,
        },
      };
    });
  }, []);

  const simulateOver20 = useCallback((id: string) => {
    const timestamp = Date.now();
    const over20Ms = OVER_20_THRESHOLD_MS + 5 * 1000; // 00:20:05
    setNow(timestamp);
    setTimers((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          isRunning: true,
          accumulatedMs: over20Ms,
          startedAt: timestamp,
        },
      };
    });
  }, []);

  const resetAllDemoData = useCallback(() => {
    const timestamp = Date.now();
    setNow(timestamp);
    setTimers(createInitialTimers(timestamp));
  }, []);

  const value = useMemo<MachineTimerContextValue>(
    () => ({
      now,
      getMachineState,
      startTimer,
      stopTimer,
      resetTimer,
      markAvailable,
      setCustomTime,
      simulateOver20,
      resetAllDemoData,
    }),
    [
      now,
      getMachineState,
      startTimer,
      stopTimer,
      resetTimer,
      markAvailable,
      setCustomTime,
      simulateOver20,
      resetAllDemoData,
    ]
  );

  return <MachineTimerContext.Provider value={value}>{children}</MachineTimerContext.Provider>;
};

export function useMachineTimers(): MachineTimerContextValue {
  const ctx = useContext(MachineTimerContext);
  if (!ctx) {
    throw new Error('useMachineTimers must be used inside MachineTimerProvider');
  }
  return ctx;
}
