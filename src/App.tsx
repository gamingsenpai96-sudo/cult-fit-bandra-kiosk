import React, { useEffect, useState } from 'react';
import { CategoryId, CustomGoalTag } from './data/equipment';
import { MachineTimerProvider } from './context/MachineTimerContext';
import { LeftSidebar } from './components/LeftSidebar';
import { CategoryGrid } from './components/CategoryGrid';
import { GymFloorPlan } from './components/GymFloorPlan';
import { MachineInfoPanel } from './components/MachineInfoPanel';
import { DemoControlPanel } from './components/DemoControlPanel';

const KioskShell: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('upper-body');
  const [customGoals, setCustomGoals] = useState<CustomGoalTag[]>(['chest', 'back']);
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(null);
  const [isDemoOpen, setIsDemoOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isFormField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (!isFormField && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setIsDemoOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
        if (isDemoOpen) {
          setIsDemoOpen(false);
        } else if (selectedMachineId) {
          setSelectedMachineId(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDemoOpen, selectedMachineId]);

  const handleSelectCategory = (category: CategoryId) => {
    setSelectedCategory(category);
  };

  const handleToggleCustomGoal = (tag: CustomGoalTag) => {
    setCustomGoals((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="kiosk-viewport">
      <main className="kiosk-stage" aria-label="Cult.fit Bandra Equipment Locator Kiosk">
        <div className="kiosk-columns">
          {/* Column 1 — Branding and Introduction */}
          <LeftSidebar onSecretDemoTrigger={() => setIsDemoOpen((prev) => !prev)} />

          {/* Vertical Divider 1 */}
          <div className="v-divider v-divider--full" aria-hidden="true" />

          {/* Columns 2 & 3 Area */}
          <div className="kiosk-workspace">
            {/* Top Stepper Header */}
            <header className="top-stepper-bar" aria-label="Kiosk Steps">
              <div className="stepper-track">
                <div className="step-item step-item--active">
                  <span className="step-circle step-circle--yellow">1</span>
                  <span className="step-label step-label--active">Choose a Category</span>
                </div>

                <span className="step-connector" aria-hidden="true" />

                <div
                  className={`step-item ${
                    selectedMachineId ? 'step-item--active' : ''
                  }`}
                >
                  <span
                    className={`step-circle ${
                      selectedMachineId ? 'step-circle--yellow' : 'step-circle--muted'
                    }`}
                  >
                    2
                  </span>
                  <span
                    className={`step-label ${
                      selectedMachineId ? 'step-label--active' : 'step-label--muted'
                    }`}
                  >
                    View on Layout
                  </span>
                </div>
              </div>
              <div className="h-divider" aria-hidden="true" />
            </header>

            {/* Lower Split: Column 2 (Categories) + Column 3 (Floor Plan) */}
            <div className="workspace-split">
              <CategoryGrid
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
              />

              <div className="v-divider v-divider--split" aria-hidden="true" />

              <div className="floorplan-container">
                <GymFloorPlan
                  selectedCategory={selectedCategory}
                  customGoals={customGoals}
                  onToggleCustomGoal={handleToggleCustomGoal}
                  selectedMachineId={selectedMachineId}
                  onSelectMachine={(id) => setSelectedMachineId(id)}
                />

                {selectedMachineId && (
                  <MachineInfoPanel
                    machineId={selectedMachineId}
                    onClose={() => setSelectedMachineId(null)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Cult.fit Signature Bottom Yellow Border */}
        <div className="kiosk-bottom-bar" aria-hidden="true" />

        {/* Hidden Developer Demonstration Controls */}
        <DemoControlPanel
          isOpen={isDemoOpen}
          activeMachineId={selectedMachineId}
          onSelectMachine={(id) => setSelectedMachineId(id)}
          onClose={() => setIsDemoOpen(false)}
        />
      </main>
    </div>
  );
};

export function App() {
  return (
    <MachineTimerProvider>
      <KioskShell />
    </MachineTimerProvider>
  );
}

export default App;
