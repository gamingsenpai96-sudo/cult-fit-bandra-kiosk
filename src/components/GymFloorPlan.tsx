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
        {/* Transparent touch/click hit target */}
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

  return (
    <section className="col-floorplan" aria-label="Cult.fit Bandra Interactive Gym Floor Plan">
      {/* Column 3 Heading */}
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
          viewBox="0 0 1120 554"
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
            {/* Outer architectural perimeter wall matching Cult Bandra schematic */}
            <path
              d="M 14 10 L 1106 10 L 1106 346 L 796 346 L 796 324 L 224 324 L 224 346 L 14 346 Z"
              fill="#020202"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinejoin="miter"
            />

            {/* Bottom-left inner wall step line along SW dumbbell rack */}
            <line x1="14" y1="324" x2="224" y2="324" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.7" />
            {/* Bottom-right window/door tick */}
            <rect x="976" y="341" width="54" height="9" fill="#020202" stroke="#FFFFFF" strokeWidth="1.6" />
            <line x1="976" y1="341" x2="1030" y2="350" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" />

            {/* ---------- ARCHITECTURAL ROOMS & FACILITIES (UPPER FLOOR) ---------- */}
            {/* Men's Washroom */}
            <rect x="224" y="236" width="222" height="88" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="335" y="275" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              MEN&apos;S
            </text>
            <text x="335" y="294" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              WASHROOM
            </text>

            {/* Bag Rack Corridor & Door */}
            <rect x="446" y="198" width="236" height="38" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {/* Door opening & swing arc on top-right corner of Bag Rack */}
            <line x1="658" y1="198" x2="682" y2="198" stroke="#020202" strokeWidth="4.5" />
            <path
              d="M 682 198 L 682 174 A 24 24 0 0 0 658 198"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.7"
            />
            <text x="708" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              DOOR
            </text>
            {/* Bag Rack Shelf & Label */}
            <rect x="502" y="226" width="124" height="10" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
            <text x="564" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              BAG RACK
            </text>

            {/* Stairs */}
            <rect x="446" y="236" width="98" height="88" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="495" y="268" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              STAIRS
            </text>
            <g stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="495" y1="278" x2="495" y2="306" />
              <polyline points="489,299 495,307 501,299" />
            </g>

            {/* Shoe Rack */}
            <rect x="544" y="236" width="138" height="88" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="641" y="262" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              SHOE
            </text>
            <text x="641" y="277" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              RACK
            </text>

            {/* Lift Cabins (Upper Floor) */}
            <rect x="556" y="314" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="556" y1="324" x2="600" y2="324" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="626" y="314" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="626" y1="324" x2="670" y2="324" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="613" y="360" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              LIFT
            </text>

            {/* Cupboard (Tall vertical cabinet right of Mat Area) */}
            <rect x="904" y="196" width="44" height="150" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <text
              x="926"
              y="272"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="700"
              transform="rotate(-90 926 272)"
            >
              CUPBOARD
            </text>

            {/* ---------- INTERACTIVE EQUIPMENT STATIONS ---------- */}

            {/* 1. Training Room (Group Fitness Studio) */}
            {renderMachineWrapper(
              'training-room',
              { x: 780, y: 244 },
              { x: 682, y: 236, w: 114, h: 88 },
              (() => {
                const { color, isActiveYellow } = getVisualState('training-room');
                return (
                  <g>
                    <rect
                      x="682"
                      y="236"
                      width="114"
                      height="88"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.14)' : '#050505'}
                      stroke={color}
                      strokeWidth="3.2"
                    />
                    <text x="739" y="275" textAnchor="middle" fill={color} fontSize="12.5" fontWeight="700">
                      TRAINING
                    </text>
                    <text x="739" y="293" textAnchor="middle" fill={color} fontSize="12.5" fontWeight="700">
                      ROOM
                    </text>
                  </g>
                );
              })()
            )}

            {/* 2. Mat Area */}
            {renderMachineWrapper(
              'mat-area',
              { x: 882, y: 236 },
              { x: 814, y: 230, w: 76, h: 102 },
              (() => {
                const { color, isActiveYellow } = getVisualState('mat-area');
                return (
                  <g>
                    <rect
                      x="816"
                      y="232"
                      width="72"
                      height="98"
                      rx="18"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.16)' : '#1C1C1F'}
                      stroke={color}
                      strokeWidth="2.4"
                    />
                    <text x="852" y="276" textAnchor="middle" fill={color} fontSize="13" fontWeight="700">
                      MAT
                    </text>
                    <text x="852" y="294" textAnchor="middle" fill={color} fontSize="13" fontWeight="700">
                      AREA
                    </text>
                  </g>
                );
              })()
            )}

            {/* 3. Flat Bench Press (Top Left) */}
            {renderMachineWrapper(
              'flat-bench-press',
              { x: 122, y: 24 },
              { x: 20, y: 16, w: 112, h: 86 },
              (() => {
                const { color } = getVisualState('flat-bench-press');
                return (
                  <g>
                    <text x="58" y="37" textAnchor="middle" fill={color} fontSize="12" fontWeight="700">
                      FLAT
                    </text>
                    <text x="58" y="52" textAnchor="middle" fill={color} fontSize="12" fontWeight="700">
                      BENCH
                    </text>
                    <text x="58" y="67" textAnchor="middle" fill={color} fontSize="12" fontWeight="700">
                      PRESS
                    </text>
                    {/* Plate stack / bench circles matching reference */}
                    <circle cx="96" cy="70" r="8" fill="none" stroke={color} strokeWidth="2.2" />
                    <circle cx="96" cy="70" r="2.2" fill={color} />
                    <circle cx="107" cy="54" r="5" fill="none" stroke={color} strokeWidth="1.8" />
                    <circle cx="118" cy="79" r="10.5" fill="none" stroke={color} strokeWidth="2.2" />
                  </g>
                );
              })()
            )}

            {/* 4. Deadlift Area */}
            {renderMachineWrapper(
              'deadlift-area',
              { x: 302, y: 22 },
              { x: 142, y: 12, w: 174, h: 52 },
              (() => {
                const { color, isActiveYellow } = getVisualState('deadlift-area');
                return (
                  <g>
                    <path
                      d="M 144 12 L 314 12 L 314 54 Q 314 62 306 62 L 152 62 Q 144 62 144 54 Z"
                      fill={isActiveYellow ? 'rgba(254, 229, 4, 0.14)' : '#232326'}
                      stroke={color}
                      strokeWidth="2.2"
                    />
                    <text x="229" y="42" textAnchor="middle" fill={color} fontSize="13.5" fontWeight="700">
                      DEADLIFT AREA
                    </text>
                  </g>
                );
              })()
            )}

            {/* 5. Incline Free Bench */}
            {renderMachineWrapper(
              'incline-free-bench',
              { x: 404, y: 24 },
              { x: 328, y: 18, w: 86, h: 98 },
              (() => {
                const { color } = getVisualState('incline-free-bench');
                return (
                  <g>
                    {/* Overhead bench + barbell */}
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="336" y1="34" x2="404" y2="34" />
                      {/* Weight plates */}
                      <rect x="342" y="24" width="4" height="20" rx="1" />
                      <rect x="348" y="28" width="3" height="12" rx="1" />
                      <rect x="394" y="24" width="4" height="20" rx="1" />
                      <rect x="389" y="28" width="3" height="12" rx="1" />
                      {/* Bench pad */}
                      <rect x="364" y="24" width="12" height="38" rx="2" />
                      <line x1="364" y1="45" x2="376" y2="45" />
                    </g>
                    <text x="370" y="80" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      INCLINE
                    </text>
                    <text x="370" y="94" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      FREE
                    </text>
                    <text x="370" y="108" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      BENCH
                    </text>
                  </g>
                );
              })()
            )}

            {/* 6. Lat Machine */}
            {renderMachineWrapper(
              'lat-machine',
              { x: 482, y: 24 },
              { x: 424, y: 18, w: 68, h: 86 },
              (() => {
                const { color } = getVisualState('lat-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.4" fill="none">
                      <circle cx="458" cy="40" r="16" />
                      <circle cx="458" cy="40" r="4" fill={color} />
                      <line x1="446" y1="30" x2="470" y2="30" strokeWidth="1.6" />
                    </g>
                    <text x="458" y="77" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      LAT
                    </text>
                    <text x="458" y="91" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 7. Chest Press (seated press station between Lat Machine & Lat + Rows) */}
            {renderMachineWrapper(
              'chest-press',
              { x: 544, y: 24 },
              { x: 498, y: 18, w: 58, h: 86 },
              (() => {
                const { color } = getVisualState('chest-press');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      {/* Overhead seated chest press */}
                      <rect x="520" y="25" width="14" height="24" rx="4" />
                      <path d="M 520 34 C 512 36 510 44 514 52" />
                      <path d="M 534 34 C 542 36 544 44 540 52" />
                      <circle cx="527" cy="41" r="3" />
                      <line x1="518" y1="53" x2="536" y2="53" />
                    </g>
                    <text x="527" y="77" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      CHEST
                    </text>
                    <text x="527" y="90" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      PRESS
                    </text>
                  </g>
                );
              })()
            )}

            {/* 8. Lat + Rows */}
            {renderMachineWrapper(
              'lat-rows',
              { x: 638, y: 24 },
              { x: 564, y: 18, w: 84, h: 86 },
              (() => {
                const { color } = getVisualState('lat-rows');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="576" y="26" width="58" height="12" rx="2" />
                      <rect x="574" y="38" width="10" height="16" rx="1.5" />
                      <rect x="626" y="38" width="10" height="16" rx="1.5" />
                      <line x1="588" y1="32" x2="622" y2="32" />
                      <circle cx="579" cy="26" r="3" />
                      <circle cx="631" cy="26" r="3" />
                    </g>
                    <text x="606" y="77" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      LAT +
                    </text>
                    <text x="606" y="91" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      ROWS
                    </text>
                  </g>
                );
              })()
            )}

            {/* 9. Smith Machine */}
            {renderMachineWrapper(
              'smith-machine',
              { x: 734, y: 24 },
              { x: 656, y: 18, w: 88, h: 86 },
              (() => {
                const { color } = getVisualState('smith-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      {/* Overhead Smith Rack */}
                      <line x1="664" y1="30" x2="736" y2="30" />
                      <rect x="668" y="23" width="8" height="32" rx="1.5" />
                      <rect x="724" y="23" width="8" height="32" rx="1.5" />
                      <rect x="688" y="26" width="24" height="12" rx="2" />
                      <line x1="662" y1="42" x2="674" y2="54" />
                      <line x1="738" y1="42" x2="726" y2="54" />
                    </g>
                    <text x="700" y="77" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      SMITH
                    </text>
                    <text x="700" y="91" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 10. Cable Machine */}
            {renderMachineWrapper(
              'cable-machine',
              { x: 822, y: 24 },
              { x: 752, y: 18, w: 80, h: 86 },
              (() => {
                const { color } = getVisualState('cable-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="792" cy="39" r="15" />
                      <line x1="774" y1="26" x2="810" y2="56" />
                      <line x1="810" y1="26" x2="774" y2="56" />
                      <circle cx="776" cy="25" r="3.2" />
                      <circle cx="808" cy="25" r="3.2" />
                      <path d="M 786 35 L 792 48 L 798 35" />
                    </g>
                    <text x="792" y="77" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      CABLE
                    </text>
                    <text x="792" y="91" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 11. Fly Machine */}
            {renderMachineWrapper(
              'fly-machine',
              { x: 912, y: 24 },
              { x: 840, y: 18, w: 82, h: 86 },
              (() => {
                const { color } = getVisualState('fly-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="881" cy="39" r="14" />
                      <path d="M 862 32 C 864 23 898 23 900 32" />
                      <line x1="860" y1="32" x2="875" y2="41" />
                      <line x1="902" y1="32" x2="887" y2="41" />
                      <rect x="876" y="42" width="10" height="13" rx="2" />
                    </g>
                    <text x="881" y="77" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      FLY
                    </text>
                    <text x="881" y="91" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 12. Free Squat Machine (Left Wall) */}
            {renderMachineWrapper(
              'free-squat-machine',
              { x: 132, y: 112 },
              { x: 24, y: 100, w: 120, h: 84 },
              (() => {
                const { color } = getVisualState('free-squat-machine');
                return (
                  <g>
                    <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round">
                      <rect x="36" y="106" width="24" height="72" rx="2" />
                      <line x1="31" y1="114" x2="65" y2="114" strokeWidth="2.5" />
                      <line x1="31" y1="170" x2="65" y2="170" strokeWidth="2.5" />
                      <path d="M 41 118 L 41 166" strokeDasharray="4 4" />
                      <path d="M 55 118 L 55 166" strokeDasharray="4 4" />
                      <rect x="42" y="132" width="12" height="20" rx="2" />
                    </g>
                    <text x="104" y="130" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      FREE
                    </text>
                    <text x="104" y="145" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      SQUAT
                    </text>
                    <text x="104" y="160" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      MACHINE
                    </text>
                  </g>
                );
              })()
            )}

            {/* 13. Dumbbell Rack — West Wall Vertical */}
            {renderMachineWrapper(
              'dumbbell-rack-west',
              { x: 108, y: 196 },
              { x: 24, y: 186, w: 88, h: 106 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-west');
                return (
                  <g>
                    <rect x="34" y="192" width="26" height="94" rx="2" fill="none" stroke={color} strokeWidth="2" />
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <g key={idx} stroke={color} strokeWidth="1.7">
                        <line x1="38" y1={199 + idx * 8.8} x2="56" y2={199 + idx * 8.8} />
                        <circle cx="38" cy={199 + idx * 8.8} r="1.8" fill={color} />
                        <circle cx="56" cy={199 + idx * 8.8} r="1.8" fill={color} />
                      </g>
                    ))}
                    <text
                      x="80"
                      y="239"
                      textAnchor="middle"
                      fill={color}
                      fontSize="11"
                      fontWeight="700"
                      transform="rotate(-90 80 239)"
                    >
                      DUMBBELL
                    </text>
                    <text
                      x="94"
                      y="239"
                      textAnchor="middle"
                      fill={color}
                      fontSize="11"
                      fontWeight="700"
                      transform="rotate(-90 94 239)"
                    >
                      RACK
                    </text>
                  </g>
                );
              })()
            )}

            {/* 14. Dumbbell Rack — South-West Horizontal */}
            {renderMachineWrapper(
              'dumbbell-rack-sw',
              { x: 204, y: 294 },
              { x: 40, y: 286, w: 174, h: 48 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-sw');
                return (
                  <g>
                    <text x="128" y="299" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      DUMBBELL RACK
                    </text>
                    <rect x="48" y="307" width="160" height="22" rx="2" fill="none" stroke={color} strokeWidth="2" />
                    {Array.from({ length: 14 }).map((_, idx) => (
                      <g key={idx} stroke={color} strokeWidth="1.6">
                        <line x1={56 + idx * 11} y1="311" x2={56 + idx * 11} y2="325" />
                        <circle cx={56 + idx * 11} cy="311" r="1.6" fill={color} />
                        <circle cx={56 + idx * 11} cy="325" r="1.6" fill={color} />
                      </g>
                    ))}
                  </g>
                );
              })()
            )}

            {/* 15. Dumbbell Rack — Central Wall above Men's Washroom */}
            {renderMachineWrapper(
              'dumbbell-rack-center',
              { x: 428, y: 214 },
              { x: 226, y: 206, w: 214, h: 32 },
              (() => {
                const { color } = getVisualState('dumbbell-rack-center');
                return (
                  <g>
                    <text x="332" y="218" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      DUMBBELL RACK
                    </text>
                    <line x1="232" y1="227" x2="434" y2="227" stroke={color} strokeWidth="1.5" />
                    {Array.from({ length: 18 }).map((_, idx) => (
                      <rect
                        key={idx}
                        x={236 + idx * 11}
                        y="224"
                        width="6"
                        height="9"
                        rx="1.5"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                      />
                    ))}
                  </g>
                );
              })()
            )}

            {/* 16 & 17. Benches (Adjustable Bench 1 & 2) */}
            {renderMachineWrapper(
              'bench-1',
              { x: 294, y: 118 },
              { x: 244, y: 112, w: 54, h: 74 },
              (() => {
                const { color } = getVisualState('bench-1');
                return (
                  <g stroke={color} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="263" y="118" width="16" height="58" rx="7" />
                    <rect x="255" y="164" width="32" height="8" rx="2" />
                    <line x1="271" y1="172" x2="271" y2="178" />
                  </g>
                );
              })()
            )}

            {renderMachineWrapper(
              'bench-2',
              { x: 382, y: 118 },
              { x: 332, y: 112, w: 54, h: 74 },
              (() => {
                const { color } = getVisualState('bench-2');
                return (
                  <g stroke={color} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="351" y="118" width="16" height="58" rx="7" />
                    <rect x="343" y="164" width="32" height="8" rx="2" />
                    <line x1="359" y1="172" x2="359" y2="178" />
                  </g>
                );
              })()
            )}
            <text
              x="315"
              y="198"
              textAnchor="middle"
              fill={
                getVisualState('bench-1').isActiveYellow || getVisualState('bench-2').isActiveYellow
                  ? '#FEE504'
                  : '#FFFFFF'
              }
              fontSize="12"
              fontWeight="700"
            >
              BENCHES
            </text>

            {/* 18. Leg Press */}
            {renderMachineWrapper(
              'leg-press',
              { x: 518, y: 118 },
              { x: 438, y: 108, w: 88, h: 86 },
              (() => {
                const { color } = getVisualState('leg-press');
                return (
                  <g>
                    <text x="482" y="122" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      LEG
                    </text>
                    <text x="482" y="136" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      PRESS
                    </text>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="466" y="143" width="24" height="44" rx="2" />
                      <line x1="472" y1="143" x2="472" y2="187" />
                      <line x1="484" y1="143" x2="484" y2="187" />
                      {/* Sled footrest & side struts */}
                      <polygon points="490,152 508,144 508,186 490,178" />
                      <line x1="466" y1="154" x2="450" y2="146" />
                      <line x1="466" y1="176" x2="450" y2="184" />
                    </g>
                  </g>
                );
              })()
            )}

            {/* 19. Leg Extension + Leg Curl */}
            {renderMachineWrapper(
              'leg-extension',
              { x: 650, y: 114 },
              { x: 540, y: 106, w: 116, h: 88 },
              (() => {
                const { color } = getVisualState('leg-extension');
                return (
                  <g>
                    <text x="598" y="118" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      LEG
                    </text>
                    <text x="598" y="131" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      EXTENSION
                    </text>
                    <text x="598" y="144" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="700">
                      + LEG CURL
                    </text>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="598" y="151" width="18" height="36" rx="2" />
                      <rect x="622" y="154" width="12" height="12" rx="2" />
                      <rect x="622" y="172" width="12" height="12" rx="2" />
                      <line x1="572" y1="156" x2="598" y2="156" />
                      <line x1="572" y1="184" x2="598" y2="184" />
                      <line x1="572" y1="152" x2="572" y2="161" />
                      <line x1="572" y1="179" x2="572" y2="188" />
                    </g>
                  </g>
                );
              })()
            )}

            {/* 20. Back Extension */}
            {renderMachineWrapper(
              'back-extension',
              { x: 784, y: 118 },
              { x: 686, y: 108, w: 104, h: 66 },
              (() => {
                const { color } = getVisualState('back-extension');
                return (
                  <g>
                    <text x="738" y="122" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      BACK
                    </text>
                    <text x="738" y="135" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">
                      EXTENSION
                    </text>
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="714" y="148" width="14" height="10" rx="2" />
                      <rect x="728" y="145" width="16" height="16" rx="2" />
                      <rect x="744" y="149" width="16" height="8" rx="1.5" />
                      <line x1="752" y1="143" x2="752" y2="163" />
                    </g>
                  </g>
                );
              })()
            )}

            {/* 21. Pull Up + Dip */}
            {renderMachineWrapper(
              'pull-up-dip',
              { x: 874, y: 140 },
              { x: 794, y: 132, w: 86, h: 92 },
              (() => {
                const { color } = getVisualState('pull-up-dip');
                return (
                  <g>
                    <text x="837" y="147" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      PULL UP
                    </text>
                    <text x="837" y="161" textAnchor="middle" fill={color} fontSize="11.5" fontWeight="700">
                      + DIP
                    </text>
                    <g stroke={color} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="816" y1="173" x2="862" y2="173" />
                      <line x1="820" y1="173" x2="820" y2="218" />
                      <line x1="846" y1="173" x2="846" y2="218" />
                      <line x1="840" y1="194" x2="852" y2="194" />
                      <line x1="840" y1="208" x2="852" y2="208" />
                    </g>
                  </g>
                );
              })()
            )}

            {/* 22-26. Cardio Zone — 5 Treadmills + Bike + Elliptical */}
            <text
              x="952"
              y="148"
              textAnchor="middle"
              fill={selectedCategory === 'cardio' ? '#FEE504' : '#FFFFFF'}
              fontSize="11.5"
              fontWeight="700"
            >
              CARDIO
            </text>
            <text
              x="952"
              y="163"
              textAnchor="middle"
              fill={selectedCategory === 'cardio' ? '#FEE504' : '#FFFFFF'}
              fontSize="11.5"
              fontWeight="700"
            >
              MACHINES
            </text>

            {[
              { id: 'treadmill-1', y: 20 },
              { id: 'treadmill-2', y: 72 },
              { id: 'treadmill-3', y: 124 },
              { id: 'treadmill-4', y: 176 },
              { id: 'treadmill-5', y: 228 },
            ].map((tm) =>
              renderMachineWrapper(
                tm.id,
                { x: 1084, y: tm.y + 4 },
                { x: 998, y: tm.y, w: 94, h: 46 },
                (() => {
                  const { color } = getVisualState(tm.id);
                  return (
                    <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1002" y={tm.y + 3} width="84" height="39" rx="6" />
                      <rect x="1009" y={tm.y + 8} width="54" height="29" rx="2" strokeWidth="1.5" />
                      <path d={`M 1068 ${tm.y + 8} Q 1080 ${tm.y + 22.5} 1068 ${tm.y + 37}`} strokeWidth="1.8" />
                      <line x1="1075" y1={tm.y + 13} x2="1075" y2={tm.y + 32} strokeWidth="1.8" />
                    </g>
                  );
                })()
              )
            )}

            {/* Cardio Bike (Bottom Right) */}
            {renderMachineWrapper(
              'cardio-bike',
              { x: 1006, y: 282 },
              { x: 960, y: 278, w: 52, h: 58 },
              (() => {
                const { color } = getVisualState('cardio-bike');
                return (
                  <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="965" y="294" width="12" height="32" rx="4" />
                    <rect x="984" y="284" width="22" height="46" rx="8" />
                    <circle cx="995" cy="306" r="5" />
                    <line x1="988" y1="292" x2="1002" y2="292" />
                  </g>
                );
              })()
            )}

            {/* Cross Trainer / Elliptical (Bottom Right) */}
            {renderMachineWrapper(
              'cardio-elliptical',
              { x: 1082, y: 282 },
              { x: 1018, y: 278, w: 72, h: 58 },
              (() => {
                const { color } = getVisualState('cardio-elliptical');
                return (
                  <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1022" y="294" width="12" height="28" rx="4" />
                    <rect x="1044" y="285" width="38" height="44" rx="6" />
                    <circle cx="1063" cy="297" r="4" />
                    <rect x="1055" y="310" width="16" height="12" rx="2" />
                  </g>
                );
              })()
            )}
          </g>

          {/* ==================== LOWER FLOOR (2ND FLOOR LAYOUT) ==================== */}
          <g id="floor-lower">
            {/* Outer architectural perimeter */}
            <rect
              x="14"
              y="386"
              width="1092"
              height="118"
              fill="#020202"
              stroke="#FFFFFF"
              strokeWidth="4.2"
            />

            {/* Left side small wall niche on Girls Washroom */}
            <rect x="200" y="450" width="16" height="42" fill="#020202" stroke="#FFFFFF" strokeWidth="2" />

            {/* Girls Washroom (2nd Floor — Muted Plum/Slate Fill) */}
            <rect x="216" y="416" width="272" height="88" fill="#4D3B53" stroke="#FFFFFF" strokeWidth="3.2" />
            {/* Circular female icon */}
            <g transform="translate(292, 460)">
              <circle cx="0" cy="0" r="21" fill="none" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="0" cy="-7" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
              <path
                d="M -5 4 L -2 -3 L 2 -3 L 5 4 L 2 4 L 2 11 L -2 11 L -2 4 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </g>
            <text x="394" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
              GIRLS
            </text>
            <text x="394" y="474" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
              WASHROOM
            </text>

            {/* Stair (2nd Floor) */}
            <rect x="488" y="416" width="96" height="88" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            <line x1="488" y1="426" x2="584" y2="426" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
            <line x1="488" y1="494" x2="584" y2="494" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
            <text x="536" y="451" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              STAIR
            </text>
            <g stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="536" y1="461" x2="536" y2="486" />
              <polyline points="530,480 536,487 542,480" />
            </g>

            {/* Lift Lobby Hall (2nd Floor) */}
            <rect x="584" y="416" width="234" height="88" fill="#050505" stroke="#FFFFFF" strokeWidth="3.2" />
            {/* Double swing doors on right wall of Lobby */}
            <line x1="818" y1="436" x2="818" y2="484" stroke="#020202" strokeWidth="5" />
            <path
              d="M 818 436 L 840 436 A 22 22 0 0 1 818 460"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <path
              d="M 818 484 L 840 484 A 22 22 0 0 0 818 460"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />

            {/* Lift Cabins (2nd Floor) */}
            <rect x="610" y="492" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="610" y1="502" x2="654" y2="502" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="698" y="492" width="44" height="24" fill="#050505" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="698" y1="502" x2="742" y2="502" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="676" y="542" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
              ^   LIFT   ^
            </text>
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
