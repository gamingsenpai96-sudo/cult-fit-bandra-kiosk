# Cult.fit Bandra — Interactive Gym Equipment Locator & Machine Usage Tracker

An interactive widescreen (`1920 × 1080`) digital touchscreen kiosk prototype built for **Cult.fit Bandra** (`Gitanjali Arcade · 3rd & 2nd Floor`). It demonstrates how gym members can browse workout categories, locate equipment on an accurate interactive SVG floor plan, inspect individual machine availability, and view live simulated machine usage stopwatches including automatic 20-minute occupancy notices.

- **Live Prototype (GitHub Pages):** https://gamingsenpai96-sudo.github.io/cult-fit-bandra-kiosk/

---

## Screenshots

### Upper Body Equipment Overview (Default Kiosk View)
![Upper Body Overview](docs/screenshots/01-upper-body-overview.png)

### Cardio Equipment Selection
![Cardio Overview](docs/screenshots/02-cardio-overview.png)

### Machine Details — In Use (`< 20 Minutes`)
![Machine In Use](docs/screenshots/03-machine-in-use.png)

### Machine Details — `20+ MINUTES` Threshold Notice
![Machine Over 20 Minutes](docs/screenshots/04-machine-over-20.png)

### Custom Goal Filter & Hidden Developer Demo Controls (`Shift + D`)
![Custom Goal and Demo Controls](docs/screenshots/05-custom-goal-and-demo.png)

---

## Key Features

- **Authentic Cult.fit Visual Design:** Built with Cult.fit's high-contrast black (`#000000`), white (`#FFFFFF`), bright yellow (`#FEE504`), cyan (`#00BDE8`), and pink (`#F42D79`) signage palette and `Montserrat` geometric typography, preserving the three-column kiosk composition and yellow bottom band.
- **6 Workout Categories:**
  - `Cardio` (Treadmills 1–5, Cardio Bike, Cross Trainer)
  - `Upper Body` (Flat Bench Press, Incline Free Bench, Lat Machine, Chest Press, Lat + Rows, Smith Machine, Cable Machine, Fly Machine, Benches, Pull Up + Dip, Dumbbell Racks)
  - `Lower Body` (Deadlift Area, Free Squat Machine, Smith Machine, Leg Press, Leg Extension + Leg Curl, Back Extension)
  - `Full Body` (Compound free weights, racks, cables, functional stations, Mat Area)
  - `Group Fitness` (Training Room, Mat Area)
  - `Custom Goal` (Interactive focus filters: `CHEST`, `BACK`, `SHOULDERS & ARMS`, `LEGS & GLUTES`, `CORE & MAT`, `CARDIO`)
- **Interactive Two-Floor Vector Floor Plan:** Crisp architectural SVG representing Cult.fit Bandra's main gym floor and second-floor washroom/lift layout. Every equipment station is independently clickable and dynamically highlights in bright yellow.
- **Machine Information Panel:** Selecting any machine displays its name, floor/location, category tags, live usage status (`AVAILABLE`, `IN USE`, or `20+ MINUTES`), and live `HH:MM:SS` elapsed stopwatch without leaving the kiosk view.
- **Fullscreen Kiosk Support:** Responsive 16:9 viewport scaling tailored for `1920 × 1080` touchscreen displays and fullscreen browser presentation.

---

## Simulated Stopwatch Timer System

All machine usage statuses and timers are simulated locally in-browser with **no hardware sensors, backend APIs, or external databases required**.

- **Timestamp-Based Architecture (`src/context/MachineTimerContext.tsx`):** Each machine stores `{ isRunning, accumulatedMs, startedAt }` instead of a fragile render-dependent counter. Elapsed time is derived dynamically from `accumulatedMs + (Date.now() - startedAt)`, so timers continue running accurately across category switches, panel open/close actions, and re-renders.
- **Independent Machine States:** Every station maintains its own independent stopwatch formatted as `HH:MM:SS` (`tabular-nums`).
- **Three Usage States:**
  1. **`AVAILABLE`:** Timer is stopped at `00:00:00`.
  2. **`IN USE`:** Running stopwatch below 20 minutes.
  3. **`20+ MINUTES`:** Automatically triggered once elapsed time reaches `20:00` (`1,200,000 ms`). Highlights the elapsed readout in bright yellow, adds a `20+` badge on the floor map, and displays the calm informational message:
     > *"This machine has been in use for over 20 minutes. You may check with the user or gym staff regarding availability."*
     *(Proposed prototype indicator for communication demonstration; not an official Cult.fit policy.)*

### Prepopulated Demonstration Values

| Machine | Initial Simulated Time | Initial Status |
|---|---:|---|
| Lat Machine | `00:08:42` | In Use |
| Smith Machine | `00:16:15` | In Use |
| Cable Machine | `00:23:08` | 20+ Minutes |
| Leg Press | `00:00:00` | Available |
| Chest Press | `00:04:31` | In Use |
| Treadmill 1 | `00:25:12` | 20+ Minutes |
| Fly Machine | `00:00:00` | Available |
| Leg Extension + Leg Curl | `00:12:44` | In Use |

*(Additional gym stations are also prepopulated with a realistic mix of `Available` and `In Use` states.)*

---

## Hidden Developer Demo Controls

For clean member usability, demonstration controls are hidden by default. To open the developer drawer during presentations:

- Press **`Shift + D`** on the keyboard, **or**
- **Triple-click** the `cult.fit` logo in the top-left corner (for touchscreens without a keyboard).

From the developer panel you can:
- Start, stop, or reset any machine's timer
- Mark any machine as `Available` (`00:00:00`)
- Jump a machine straight to `20+ Minutes` (`00:20:05`) or `19:55` (to demonstrate the automatic `20:00` transition live)
- Set any custom `HH:MM:SS` elapsed time (running or paused)
- Toggle fullscreen mode or reset all timers back to initial demo defaults

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **@fontsource/montserrat** (local self-hosted geometric sans-serif fonts)
- Custom vector SVG floor plan & CSS (`container-type: inline-size` 16:9 kiosk layout)

---

## Local Installation & Running

### Prerequisites
- Node.js `18+` (tested on `v24.22.2`)
- npm `9+`

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

Open the local URL shown in the terminal (e.g., `http://localhost:5173`) and switch your browser to fullscreen (`F11` / `Cmd+Ctrl+F` or via the Developer Demo Panel's **Fullscreen Kiosk** button) for the full `1920 × 1080` kiosk experience.
