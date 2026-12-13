import React from 'react';
import {
  CATEGORIES,
  CUSTOM_GOAL_OPTIONS,
  CategoryId,
  CustomGoalTag,
  EQUIPMENT_BY_ID,
  isEquipmentInCategory,
} from '../data/equipment';
import { useMachineTimers } from '../context/MachineTimerContext';
import { CultHeaderSlashes } from './CultIcons';

interface GymFloorPlanProps {
  selectedCategory: CategoryId;
  customGoals: CustomGoalTag[];
  onToggleCustomGoal: (tag: CustomGoalTag) => void;
  selectedMachineId: string | null;
  onSelectMachine: (machineId: string) => void;
}

export const GymFloorPlan: React.FC<GymFloorPlanProps> = ({
  selectedCategory,
  customGoals,
  onToggleCustomGoal,
  selectedMachineId,
  onSelectMachine,
}) => {
  const { getMachineState } = useMachineTimers();
  const categoryMeta = CATEGORIES.find((c) => c.id === selectedCategory) ?? CATEGORIES[1];

  const getVisualState = (id: string) => {
    const item = EQUIPMENT_BY_ID[id];
    const inCategory = item ? isEquipmentInCategory(item, selectedCategory, customGoals) : false;
    const isSelected = selectedMachineId === id;
    const timer = getMachineState(id);
    const isActiveYellow = isSelected || inCategory;
    return {
      item,
      inCategory,
      isSelected,
      isActiveYellow,
      color: isActiveYellow ? '#FEE504' : '#FFFFFF',
      timer,
    };
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectMachine(id);
    }
  };

  const renderMachineWrapper = (
    id: string,
    badgeCoords: { x: number; y: number } | null,
    hitBox: { x: number; y: number; w: number; h: number },
    children: React.ReactNode
  ) => {
    const state = getVisualState(id);
    const labelText = state.item
      ? `${state.item.name} — ${
          state.timer.status === 'OVER_20'
            ? '20+ Minutes'
            : state.timer.status === 'IN_USE'
              ? 'In Use'
              : 'Available'
        } (${state.timer.formattedTime})`
      : id;

    return (
      <g
        key={id}
        role="button"
        tabIndex={0}
        aria-label={labelText}
        className={`fp-equipment ${state.isActiveYellow ? 'fp-equipment--highlighted' : ''} ${
          state.isSelected ? 'fp-equipment--selected' : ''
        }`}
        filter={state.isActiveYellow ? 'url(#yellow-glow)' : undefined}
        onClick={() => onSelectMachine(id)}
        onKeyDown={(e) => handleKeyDown(e, id)}
      >
        <rect
          x={hitBox.x}
          y={hitBox.y}
          width={hitBox.w}
          height={hitBox.h}
          rx={6}
          fill="transparent"
          className="fp-hit-rect"
        />
        {state.isSelected && (
          <rect
            x={hitBox.x - 2}
            y={hitBox.y - 2}
            width={hitBox.w + 4}
            height={hitBox.h + 4}
            rx={8}
            fill="rgba(254, 229, 4, 0.1)"
            stroke="#FEE504"
            strokeWidth="1.8"
            strokeDasharray="5 3"
          />
        )}
        {children}
        {badgeCoords && state.timer.status === 'OVER_20' && (
          <g className="fp-over20-badge" transform={`translate(${badgeCoords.x}, ${badgeCoords.y})`}>
            <rect x="-15" y="-8" width="30" height="15" rx="7.5" fill="#FEE504" stroke="#000000" strokeWidth="1.5" />
            <text
              x="0"
              y="2.5"
              textAnchor="middle"
              fill="#000000"
              fontSize="8.5"
              fontWeight="900"
              letterSpacing="0.02em"
            >
              20+
            </text>
          </g>
        )}
      </g>
    );
  };

  const westBenchesActive =
    getVisualState('bench-1').isActiveYellow || getVisualState('bench-2').isActiveYellow;
  const centerBenchesActive =
    getVisualState('bench-3').isActiveYellow ||
    getVisualState('bench-4').isActiveYellow ||
    getVisualState('bench-5').isActiveYellow;

  return (
    <section className="col-floorplan" aria-label="Cult.fit Bandra Interactive Gym Floor Plan">
      <header className="floor-header">
        <div className="floor-header-main">
          <CultHeaderSlashes />
          <div className="floor-header-text">
            <h2 className="floor-header-title">{categoryMeta.headerTitle}</h2>
            <p className="floor-header-subtitle">{categoryMeta.headerSubtitle}</p>
          </div>
        </div>

        {selectedCategory === 'custom-goal' && (
          <div className="custom-goal-bar" role="group" aria-label="Custom Goal Muscle Focus Filters">
            {CUSTOM_GOAL_OPTIONS.map((opt) => {
              const active = customGoals.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  className={`custom-goal-pill ${active ? 'custom-goal-pill--active' : ''}`}
                  onClick={() => onToggleCustomGoal(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Interactive Two-Floor Architectural Vector Map */}
      <div className="floor-svg-stage">
        <svg
          viewBox="0 0 1120 568"
          className="floor-svg"
          role="img"
          aria-label="Cult.fit Bandra Two-Floor Gym Layout"
        >
          <defs>
            <filter id="yellow-glow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.2" floodColor="#FEE504" floodOpacity="0.65" />
            </filter>
          </defs>

          {/* ==================== UPPER FLOOR (3RD FLOOR MAIN GYM) ==================== */}
          <g id="floor-upper">
            {/* Outer architectural perimeter matching supplied Cult Bandra floor plan */}
            <path
              d="M 16 12 L 1100 12 L 1100 354 L 748 354 L 748 326 L 268 326 L 268 354 L 16 354 Z"
              fill="#020202"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinejoin="miter"
            />

            {/* Window ticks on outer walls */}
            <rect x="64" y="8" width="76" height="6" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="888" y="8" width="48" height="6" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="12" y="92" width="6" height="54" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="12" y="268" width="6" height="44" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="1098" y="148" width="5" height="62" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />

            {/* Right wall exit door below Cardio Machines */}
            <line x1="1100" y1="242" x2="1100" y2="270" stroke="#020202" strokeWidth="5" />
            <path
              d="M 1100 242 L 1076 242 A 24 24 0 0 0 1100 266"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.7"
            />

            {/* Bottom-left recessed shelf/platform strip */}
            <rect x="16" y="336" width="252" height="18" fill="#18181B" stroke="#FFFFFF" strokeWidth="2" />

            {/* Bottom-right recessed bay & shaded counter platform next to Mat Area */}
            <rect x="900" y="294" width="184" height="38" fill="#232326" stroke="#FFFFFF" strokeWidth="2.4" />
            <rect x="748" y="336" width="144" height="18" fill="#18181B" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="892" y="336" width="208" height="18" fill="#18181B" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="976" y="348" width="44" height="9" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />

            {/* ---------- ARCHITECTURAL ROOMS & FACILITIES (UPPER FLOOR) ---------- */}
            {/* Men's Washroom */}
            <rect x="268" y="246" width="194" height="80" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <line x1="282" y1="246" x2="282" y2="326" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.65" />
            <text x="372" y="281" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              MEN&apos;S
            </text>
            <text x="372" y="298" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              WASHROOM
            </text>

            {/* Bag Rack Corridor & Door */}
            <rect x="462" y="212" width="206" height="34" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {/* Door on top-right corner of Bag Rack */}
            <line x1="634" y1="212" x2="660" y2="212" stroke="#020202" strokeWidth="4.8" />
            <path
              d="M 660 212 L 660 186 A 26 26 0 0 0 634 212"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.7"
            />
            <text x="648" y="177" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              DOOR
            </text>
            <rect x="506" y="236" width="98" height="10" fill="#1D1D20" stroke="#FFFFFF" strokeWidth="1.8" />
            <text x="556" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              BAG RACK
            </text>

            {/* Stairs */}
            <rect x="462" y="246" width="74" height="80" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {Array.from({ length: 6 }).map((_, idx) => (
              <line
                key={idx}
                x1="464"
                y1={256 + idx * 12}
                x2="534"
                y2={256 + idx * 12}
                stroke="#FFFFFF"
                strokeWidth="1"
                opacity="0.28"
              />
            ))}
            <text x="499" y="274" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
              STAIRS
            </text>
            <g stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="499" y1="283" x2="499" y2="312" />
              <polyline points="494,306 499,313 504,306" />
            </g>

            {/* Shoe Rack */}
            <rect x="536" y="246" width="132" height="80" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <rect x="606" y="246" width="62" height="38" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.8" />
            <text x="637" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
              SHOE
            </text>
            <text x="637" y="276" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
              RACK
            </text>

            {/* Lift Cabins (Upper Floor) */}
            <rect x="550" y="316" width="42" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="550" y1="326" x2="592" y2="326" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="614" y="316" width="42" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="614" y1="326" x2="656" y2="326" stroke="#FFFFFF" strokeWidth="1.4" />
            <text x="603" y="359" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              LIFT
            </text>

            {/* ---------- INTERACTIVE EQUIPMENT STATIONS ---------- */}

            {/* Training Room (Group Fitness Studio) */}
            {renderMachineWrapper(
              'training-room',
              { x: 734, y: 254 },
              { x: 668, y: 246, w: 80, h: 80 },
              (() => {
                const { color, isActiveYellow } = getVisualState('training-room');
                return (
                  <g>
                    <rect
                      x="668"
                      y="246"
                      width="80"
                      height="80"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.14)' : '#050505'}
                      stroke={color}
                      strokeWidth="3.2"
                    />
                    <text x="708" y="282" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      TRAINING
                    </text>
                    <text x="708" y="298" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      ROOM
                    </text>
                  </g>
                );
              })()
            )}

            {/* Dumbbell Rack — South-East Vertical (between Training Room and Mat Area) */}
            {renderMachineWrapper(
              'dumbbell-rack-se',
              { x: 802, y: 264 },
              { x: 754, y: 256, w: 56, h: 78 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-se');
                return (
                  <g>
                    <rect x="758" y="262" width="24" height="68" rx="2" fill="none" stroke={color} strokeWidth="2" />
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <g key={idx} stroke={color} strokeWidth="1.6">
                        <line x1="762" y1={269 + idx * 7.8} x2="778" y2={269 + idx * 7.8} />
                        <circle cx="762" cy={269 + idx * 7.8} r="1.7" fill={color} />
                        <circle cx="778" cy={269 + idx * 7.8} r="1.7" fill={color} />
                      </g>
                    ))}
                    <text
                      x="797"
                      y="295"
                      textAnchor="middle"
                      fill={color}
                      fontSize="7.8"
                      fontWeight="700"
                      transform="rotate(-90 797 295)"
                    >
                      DUMBBELL RACK
                    </text>
                  </g>
                );
              })()
            )}

            {/* Mat Area */}
            {renderMachineWrapper(
              'mat-area',
              { x: 882, y: 256 },
              { x: 816, y: 248, w: 74, h: 86 },
              (() => {
                const { color, isActiveYellow } = getVisualState('mat-area');
                return (
                  <g>
                    <rect
                      x="818"
                      y="250"
                      width="70"
                      height="82"
                      rx="14"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.16)' : '#1C1C1F'}
                      stroke={color}
                      strokeWidth="2.4"
                    />
                    <text x="853" y="295" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MAT AREA
                    </text>
                  </g>
                );
              })()
            )}

            {/* Flat Bench Press (Top Left) */}
            {renderMachineWrapper(
              'flat-bench-press',
              { x: 148, y: 24 },
              { x: 24, y: 18, w: 136, h: 82 },
              (() => {
                const { color } = getVisualState('flat-bench-press');
                return (
                  <g>
                    <text x="72" y="45" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      FLAT BENCH
                    </text>
                    <text x="72" y="59" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      PRESS
                    </text>
                    <circle cx="110" cy="72" r="8" fill="none" stroke={color} strokeWidth="2.1" />
                    <circle cx="110" cy="72" r="2.2" fill={color} />
                    <circle cx="128" cy="58" r="9.5" fill="none" stroke={color} strokeWidth="2.1" />
                    <circle cx="128" cy="58" r="2.5" fill={color} />
                    <rect x="148" y="68" width="18" height="18" rx="2" fill="none" stroke={color} strokeWidth="1.9" />
                  </g>
                );
              })()
            )}

            {/* Deadlift Area (Top-Left-Center) */}
            {renderMachineWrapper(
              'deadlift-area',
              { x: 314, y: 24 },
              { x: 164, y: 14, w: 162, h: 52 },
              (() => {
                const { color, isActiveYellow } = getVisualState('deadlift-area');
                return (
                  <g>
                    <path
                      d="M 166 14 L 324 14 L 324 54 Q 324 62 316 62 L 174 62 Q 166 62 166 54 Z"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.14)' : '#232326'}
                      stroke={color}
                      strokeWidth="2.2"
                    />
                    <text x="245" y="42" textAnchor="middle" fill={color} fontSize="12.5" fontWeight="700">
                      DEADLIFT AREA
                    </text>
                  </g>
                );
              })()
            )}

            {/* Incline Free Bench (West Wall Upper) */}
            {renderMachineWrapper(
              'incline-free-bench',
              { x: 122, y: 112 },
              { x: 26, y: 102, w: 104, h: 98 },
              (() => {
                const { color } = getVisualState('incline-free-bench');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      {/* Vertical barbell + bench extending right */}
                      <line x1="48" y1="112" x2="48" y2="192" />
                      <rect x="38" y="118" width="20" height="4" rx="1" />
                      <rect x="42" y="124" width="12" height="3" rx="1" />
                      <rect x="38" y="182" width="20" height="4" rx="1" />
                      <rect x="42" y="177" width="12" height="3" rx="1" />
                      <rect x="40" y="145" width="44" height="14" rx="2" />
                      <line x1="65" y1="145" x2="65" y2="159" />
                      <circle cx="80" cy="119" r="7.5" />
                      <circle cx="80" cy="119" r="2" fill={color} />
                    </g>
                    <text
                      x="104"
                      y="152"
                      textAnchor="middle"
                      fill={color}
                      fontSize="10"
                      fontWeight="700"
                      transform="rotate(-90 104 152)"
                    >
                      INCLINE FREE
                    </text>
                    <text
                      x="118"
                      y="152"
                      textAnchor="middle"
                      fill={color}
                      fontSize="10"
                      fontWeight="700"
                      transform="rotate(-90 118 152)"
                    >
                      BENCH
                    </text>
                  </g>
                );
              })()
            )}

            {/* Smith Machine (West Wall Lower) */}
            {renderMachineWrapper(
              'smith-machine',
              { x: 122, y: 210 },
              { x: 26, y: 202, w: 104, h: 88 },
              (() => {
                const { color } = getVisualState('smith-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      {/* Vertical Smith Rack */}
                      <line x1="48" y1="212" x2="48" y2="282" />
                      <rect x="40" y="216" width="32" height="8" rx="1.5" />
                      <rect x="40" y="270" width="32" height="8" rx="1.5" />
                      <rect x="44" y="236" width="12" height="22" rx="2" />
                      <line x1="60" y1="210" x2="74" y2="222" />
                      <line x1="60" y1="284" x2="74" y2="272" />
                      <line x1="56" y1="247" x2="80" y2="247" />
                    </g>
                    <text
                      x="104"
                      y="246"
                      textAnchor="middle"
                      fill={color}
                      fontSize="10.5"
                      fontWeight="700"
                      transform="rotate(-90 104 246)"
                    >
                      SMITH
                    </text>
                    <text
                      x="118"
                      y="246"
                      textAnchor="middle"
                      fill={color}
                      fontSize="10.5"
                      fontWeight="700"
                      transform="rotate(-90 118 246)"
                    >
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* Dumbbell Rack — South-West Horizontal */}
            {renderMachineWrapper(
              'dumbbell-rack-sw',
              { x: 206, y: 292 },
              { x: 64, y: 280, w: 148, h: 52 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-sw');
                return (
                  <g>
                    <text x="138" y="292" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      DUMBBELL RACK
                    </text>
                    <rect x="70" y="300" width="136" height="24" rx="2" fill="none" stroke={color} strokeWidth="2" />
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <g key={idx} stroke={color} strokeWidth="1.5">
                        <line x1={78 + idx * 11} y1="305" x2={78 + idx * 11} y2="319" />
                        <circle cx={78 + idx * 11} cy="305" r="1.5" fill={color} />
                        <circle cx={78 + idx * 11} cy="319" r="1.5" fill={color} />
                      </g>
                    ))}
                  </g>
                );
              })()
            )}

            {/* Benches — West Pair (Adjustable Bench 1 & 2) */}
            <text
              x="194"
              y="196"
              textAnchor="middle"
              fill={westBenchesActive ? '#FEE504' : '#FFFFFF'}
              fontSize="11"
              fontWeight="700"
            >
              BENCHES
            </text>
            {renderMachineWrapper(
              'bench-1',
              { x: 184, y: 208 },
              { x: 146, y: 204, w: 46, h: 66 },
              (() => {
                const { color } = getVisualState('bench-1');
                return (
                  <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="162" y="210" width="14" height="46" rx="5" />
                    <rect x="155" y="248" width="28" height="7" rx="2" />
                    <line x1="169" y1="255" x2="169" y2="262" />
                  </g>
                );
              })()
            )}
            {renderMachineWrapper(
              'bench-2',
              { x: 234, y: 208 },
              { x: 196, y: 204, w: 46, h: 66 },
              (() => {
                const { color } = getVisualState('bench-2');
                return (
                  <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="212" y="210" width="14" height="46" rx="5" />
                    <rect x="205" y="248" width="28" height="7" rx="2" />
                    <line x1="219" y1="255" x2="219" y2="262" />
                  </g>
                );
              })()
            )}

            {/* Benches — Center Trio (Adjustable Bench 3, 4 & 5) */}
            <text
              x="378"
              y="132"
              textAnchor="middle"
              fill={centerBenchesActive ? '#FEE504' : '#FFFFFF'}
              fontSize="11"
              fontWeight="700"
            >
              BENCHES
            </text>
            {[
              { id: 'bench-3', cx: 300 },
              { id: 'bench-4', cx: 378 },
              { id: 'bench-5', cx: 456 },
            ].map((b) =>
              renderMachineWrapper(
                b.id,
                { x: b.cx + 18, y: 152 },
                { x: b.cx - 22, y: 146, w: 44, h: 66 },
                (() => {
                  const { color } = getVisualState(b.id);
                  return (
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x={b.cx - 7} y="152" width="14" height="46" rx="5" />
                      <rect x={b.cx - 14} y="190" width="28" height="7" rx="2" />
                      <line x1={b.cx} y1="197" x2={b.cx} y2="204" />
                    </g>
                  );
                })()
              )
            )}

            {/* Dumbbell Rack — Central above Men's Washroom */}
            {renderMachineWrapper(
              'dumbbell-rack-center',
              { x: 450, y: 222 },
              { x: 274, y: 214, w: 184, h: 32 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-center');
                return (
                  <g>
                    <text x="366" y="226" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      DUMBBELL RACK
                    </text>
                    <line x1="278" y1="236" x2="454" y2="236" stroke={color} strokeWidth="1.5" />
                    {Array.from({ length: 16 }).map((_, idx) => (
                      <rect
                        key={idx}
                        x={282 + idx * 10.7}
                        y="232"
                        width="6"
                        height="9"
                        rx="1.5"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.4"
                      />
                    ))}
                  </g>
                );
              })()
            )}

            {/* ==================== TOP ROW MACHINES (LEFT -> RIGHT) ==================== */}

            {/* 1. Lat + Rows */}
            {renderMachineWrapper(
              'lat-rows',
              { x: 392, y: 22 },
              { x: 332, y: 18, w: 66, h: 84 },
              (() => {
                const { color } = getVisualState('lat-rows');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="352" y="24" width="26" height="34" rx="4" />
                      <ellipse cx="365" cy="40" rx="8" ry="12" />
                      <path d="M 352 34 L 342 42" />
                      <path d="M 378 34 L 388 42" />
                      <circle cx="365" cy="24" r="3" />
                    </g>
                    <text x="365" y="84" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      LAT + ROWS
                    </text>
                  </g>
                );
              })()
            )}

            {/* 2. Lat Machine */}
            {renderMachineWrapper(
              'lat-machine',
              { x: 478, y: 22 },
              { x: 404, y: 18, w: 82, h: 84 },
              (() => {
                const { color } = getVisualState('lat-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="414" y="24" width="60" height="10" rx="2" />
                      <rect x="412" y="34" width="8" height="22" rx="1.5" />
                      <rect x="468" y="34" width="8" height="22" rx="1.5" />
                      <line x1="444" y1="34" x2="444" y2="62" />
                      <line x1="424" y1="29" x2="464" y2="29" />
                      <circle cx="416" cy="24" r="2.8" />
                      <circle cx="472" cy="24" r="2.8" />
                    </g>
                    <text x="445" y="84" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      LAT MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 3. Cable Machine */}
            {renderMachineWrapper(
              'cable-machine',
              { x: 554, y: 22 },
              { x: 492, y: 18, w: 68, h: 88 },
              (() => {
                const { color } = getVisualState('cable-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="526" cy="40" r="14" />
                      <line x1="509" y1="26" x2="543" y2="57" />
                      <line x1="543" y1="26" x2="509" y2="57" />
                      <circle cx="511" cy="25" r="3" />
                      <circle cx="541" cy="25" r="3" />
                      <path d="M 520 35 L 526 48 L 532 35" />
                    </g>
                    <text x="526" y="82" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      CABLE
                    </text>
                    <text x="526" y="95" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 4. Fly Machine */}
            {renderMachineWrapper(
              'fly-machine',
              { x: 624, y: 22 },
              { x: 566, y: 18, w: 64, h: 88 },
              (() => {
                const { color } = getVisualState('fly-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="598" cy="40" r="13" />
                      <path d="M 580 33 C 582 23 614 23 616 33" />
                      <line x1="578" y1="33" x2="592" y2="41" />
                      <line x1="618" y1="33" x2="604" y2="41" />
                      <rect x="593" y="42" width="10" height="13" rx="2" />
                    </g>
                    <text x="598" y="82" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      FLY
                    </text>
                    <text x="598" y="95" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 5. Chest Press (Right of Fly Machine) */}
            {renderMachineWrapper(
              'chest-press',
              { x: 690, y: 22 },
              { x: 634, y: 18, w: 62, h: 88 },
              (() => {
                const { color } = getVisualState('chest-press');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="665" cy="40" r="13.5" />
                      <rect x="658" y="29" width="14" height="22" rx="4" />
                      <path d="M 658 36 C 649 38 647 45 651 54" />
                      <path d="M 672 36 C 681 38 683 45 679 54" />
                      <circle cx="665" cy="41" r="2.6" fill={color} />
                    </g>
                    <text x="665" y="82" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      CHEST
                    </text>
                    <text x="665" y="95" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      PRESS
                    </text>
                  </g>
                );
              })()
            )}

            {/* 6. Free Squat Machine (Horizontal along Top Wall) */}
            {renderMachineWrapper(
              'free-squat-machine',
              { x: 788, y: 22 },
              { x: 702, y: 18, w: 94, h: 88 },
              (() => {
                const { color } = getVisualState('free-squat-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round">
                      <rect x="714" y="28" width="70" height="24" rx="2" />
                      <line x1="722" y1="22" x2="722" y2="58" strokeWidth="2.4" />
                      <line x1="776" y1="22" x2="776" y2="58" strokeWidth="2.4" />
                      <path d="M 726 33 L 772 33" strokeDasharray="4 4" />
                      <path d="M 726 47 L 772 47" strokeDasharray="4 4" />
                      <rect x="739" y="34" width="20" height="12" rx="2" />
                    </g>
                    <text x="749" y="82" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      FREE SQUAT
                    </text>
                    <text x="749" y="95" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 7. Leg Extension + Leg Curl (Top Wall) */}
            {renderMachineWrapper(
              'leg-extension',
              { x: 882, y: 22 },
              { x: 800, y: 18, w: 90, h: 90 },
              (() => {
                const { color } = getVisualState('leg-extension');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="838" y="24" width="18" height="36" rx="2" />
                      <rect x="818" y="27" width="13" height="12" rx="2" />
                      <rect x="818" y="45" width="13" height="12" rx="2" />
                      <line x1="856" y1="30" x2="878" y2="30" />
                      <line x1="856" y1="56" x2="878" y2="56" />
                      <line x1="878" y1="26" x2="878" y2="34" />
                      <line x1="878" y1="52" x2="878" y2="60" />
                    </g>
                    <text x="845" y="82" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      LEG EXTENSION
                    </text>
                    <text x="845" y="95" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      + LEG CURL
                    </text>
                  </g>
                );
              })()
            )}

            {/* 8. Leg Press (Top-Right before Cardio) */}
            {renderMachineWrapper(
              'leg-press',
              { x: 960, y: 22 },
              { x: 898, y: 18, w: 68, h: 90 },
              (() => {
                const { color } = getVisualState('leg-press');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="920" y="24" width="24" height="44" rx="2" />
                      <line x1="926" y1="24" x2="926" y2="68" />
                      <line x1="938" y1="24" x2="938" y2="68" />
                      <line x1="910" y1="24" x2="954" y2="24" strokeWidth="2.4" />
                      <line x1="913" y1="30" x2="920" y2="58" />
                      <line x1="951" y1="30" x2="944" y2="58" />
                    </g>
                    <text x="932" y="88" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      LEG PRESS
                    </text>
                  </g>
                );
              })()
            )}

            {/* ==================== MIDDLE-RIGHT STATIONS ==================== */}

            {/* Back Extension */}
            {renderMachineWrapper(
              'back-extension',
              { x: 856, y: 144 },
              { x: 774, y: 136, w: 90, h: 66 },
              (() => {
                const { color } = getVisualState('back-extension');
                return (
                  <g>
                    <text x="819" y="150" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      BACK
                    </text>
                    <text x="819" y="163" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                      EXTENSION
                    </text>
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="795" y="177" width="14" height="10" rx="2" />
                      <rect x="809" y="174" width="16" height="16" rx="2" />
                      <rect x="825" y="178" width="16" height="8" rx="1.5" />
                      <line x1="833" y1="172" x2="833" y2="192" />
                    </g>
                  </g>
                );
              })()
            )}

            {/* Pull Up + Dip */}
            {renderMachineWrapper(
              'pull-up-dip',
              { x: 866, y: 210 },
              { x: 766, y: 202, w: 106, h: 58 },
              (() => {
                const { color } = getVisualState('pull-up-dip');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="774" y1="210" x2="816" y2="210" />
                      <line x1="778" y1="210" x2="778" y2="252" />
                      <line x1="802" y1="210" x2="802" y2="252" />
                      <line x1="796" y1="229" x2="808" y2="229" />
                      <line x1="796" y1="242" x2="808" y2="242" />
                    </g>
                    <text x="844" y="232" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      PULL UP
                    </text>
                    <text x="844" y="246" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      + DIP
                    </text>
                  </g>
                );
              })()
            )}

            {/* ==================== RIGHT WALL CARDIO ZONE (7 UNITS) ==================== */}
            <text
              x="942"
              y="150"
              textAnchor="middle"
              fill={selectedCategory === 'cardio' ? '#FEE504' : '#FFFFFF'}
              fontSize="11"
              fontWeight="700"
            >
              CARDIO
            </text>
            <text
              x="942"
              y="165"
              textAnchor="middle"
              fill={selectedCategory === 'cardio' ? '#FEE504' : '#FFFFFF'}
              fontSize="11"
              fontWeight="700"
            >
              MACHINES
            </text>

            {[
              { id: 'treadmill-1', y: 22, w: 72 },
              { id: 'treadmill-2', y: 60, w: 72 },
              { id: 'treadmill-3', y: 98, w: 72 },
              { id: 'treadmill-4', y: 138, w: 62 },
              { id: 'treadmill-5', y: 176, w: 62 },
              { id: 'cardio-bike', y: 214, w: 62 },
              { id: 'cardio-elliptical', y: 252, w: 62 },
            ].map((tm) => {
              const xStart = 1076 - tm.w;
              return renderMachineWrapper(
                tm.id,
                { x: 1078, y: tm.y + 4 },
                { x: xStart - 4, y: tm.y - 2, w: tm.w + 8, h: 35 },
                (() => {
                  const { color } = getVisualState(tm.id);
                  return (
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x={xStart} y={tm.y} width={tm.w} height="30" rx="5" />
                      <rect x={xStart + 6} y={tm.y + 5} width={tm.w - 22} height="20" rx="1.8" strokeWidth="1.4" />
                      <path
                        d={`M ${1076 - 14} ${tm.y + 5} Q ${1076 - 5} ${tm.y + 15} ${1076 - 14} ${tm.y + 25}`}
                        strokeWidth="1.6"
                      />
                      <line x1={1076 - 7} y1={tm.y + 8} x2={1076 - 7} y2={tm.y + 22} strokeWidth="1.6" />
                    </g>
                  );
                })()
              );
            })}
          </g>

          {/* ==================== LOWER FLOOR (2ND FLOOR LAYOUT) ==================== */}
          <g id="floor-lower">
            {/* Outer architectural perimeter */}
            <rect
              x="16"
              y="392"
              width="1084"
              height="128"
              fill="#020202"
              stroke="#FFFFFF"
              strokeWidth="4.2"
            />

            {/* Left window strip on Girls Washroom */}
            <rect x="242" y="458" width="6" height="46" fill="#020202" stroke="#FFFFFF" strokeWidth="1.6" />

            {/* Girls Washroom (2nd Floor — Muted Plum/Slate Fill) */}
            <rect x="248" y="424" width="218" height="96" fill="#4D3B53" stroke="#FFFFFF" strokeWidth="3.2" />
            <g transform="translate(310, 472)">
              <circle cx="0" cy="0" r="19" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
              <circle cx="0" cy="-6.5" r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
              <path
                d="M -4.8 3.8 L -2 -2.6 L 2 -2.6 L 4.8 3.8 L 2 3.8 L 2 10 L -2 10 L -2 3.8 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </g>
            <text x="394" y="467" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              GIRLS
            </text>
            <text x="394" y="485" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              WASHROOM
            </text>

            {/* Stair (2nd Floor) */}
            <rect x="466" y="424" width="96" height="96" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {Array.from({ length: 7 }).map((_, idx) => (
              <line
                key={idx}
                x1="468"
                y1={434 + idx * 12}
                x2="560"
                y2={434 + idx * 12}
                stroke="#FFFFFF"
                strokeWidth="1"
                opacity="0.28"
              />
            ))}
            <text x="514" y="457" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              STAIR
            </text>
            <g stroke="#FFFFFF" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="514" y1="467" x2="514" y2="496" />
              <polyline points="508,490 514,497 520,490" />
            </g>

            {/* Lift Lobby Hall (2nd Floor) */}
            <rect x="562" y="424" width="210" height="96" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {/* Double swing doors on right wall of Lobby */}
            <line x1="772" y1="448" x2="772" y2="496" stroke="#020202" strokeWidth="5" />
            <path
              d="M 772 448 L 794 448 A 22 22 0 0 1 772 472"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <path
              d="M 772 496 L 794 496 A 22 22 0 0 0 772 472"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />

            {/* Lift Cabins (2nd Floor) */}
            <rect x="588" y="510" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="588" y1="520" x2="632" y2="520" stroke="#FFFFFF" strokeWidth="1.4" />
            <rect x="668" y="510" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="668" y1="520" x2="712" y2="520" stroke="#FFFFFF" strokeWidth="1.4" />
            <text x="650" y="556" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              ^   LIFT   ^
            </text>

            {/* Bottom-right window tick */}
            <rect x="920" y="518" width="40" height="5" fill="#020202" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>
        </svg>
      </div>

      {/* Bottom Legend Bar */}
      <footer className="floor-legend" aria-label="Floor Plan Color Legend">
        <div className="legend-item">
          <span className="legend-swatch legend-swatch--yellow" aria-hidden="true" />
          <span className="legend-text">
            YELLOW = SELECTED EQUIPMENT ({categoryMeta.label})
          </span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch legend-swatch--white" aria-hidden="true" />
          <span className="legend-text">WHITE = OTHER EQUIPMENT</span>
        </div>
      </footer>
    </section>
  );
};
