export type CategoryId =
  | 'cardio'
  | 'upper-body'
  | 'lower-body'
  | 'full-body'
  | 'group-fitness'
  | 'custom-goal';

export type CustomGoalTag =
  | 'chest'
  | 'back'
  | 'shoulders-arms'
  | 'legs-glutes'
  | 'core-mobility'
  | 'cardio';

export type UsageStatus = 'AVAILABLE' | 'IN_USE' | 'OVER_20';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  headerTitle: string;
  headerSubtitle: string;
  legendSelectedLabel: string;
}

export interface CustomGoalOption {
  id: CustomGoalTag;
  label: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  shortLabel?: string;
  floorLocation: string;
  categories: Exclude<CategoryId, 'custom-goal'>[];
  goalTags: CustomGoalTag[];
  initialElapsedSeconds: number;
  initiallyRunning: boolean;
}

export const OVER_20_THRESHOLD_MS = 20 * 60 * 1000;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'cardio',
    label: 'CARDIO',
    headerTitle: 'CARDIO EQUIPMENT',
    headerSubtitle: 'Treadmills and cardio stations for endurance and conditioning.',
    legendSelectedLabel: 'CARDIO MACHINES (SELECTED)',
  },
  {
    id: 'upper-body',
    label: 'UPPER BODY',
    headerTitle: 'UPPER BODY EQUIPMENT',
    headerSubtitle: 'Machines and stations for chest, back, shoulders and arms.',
    legendSelectedLabel: 'UPPER BODY MACHINES (SELECTED)',
  },
  {
    id: 'lower-body',
    label: 'LOWER BODY',
    headerTitle: 'LOWER BODY EQUIPMENT',
    headerSubtitle: 'Machines, racks and stations for quads, hamstrings, glutes and calves.',
    legendSelectedLabel: 'LOWER BODY MACHINES (SELECTED)',
  },
  {
    id: 'full-body',
    label: 'FULL BODY',
    headerTitle: 'FULL BODY EQUIPMENT',
    headerSubtitle: 'Compound racks, cables, free weights and multi-joint stations.',
    legendSelectedLabel: 'FULL BODY EQUIPMENT (SELECTED)',
  },
  {
    id: 'group-fitness',
    label: 'GROUP FITNESS',
    headerTitle: 'GROUP FITNESS ZONES',
    headerSubtitle: 'Dedicated Training Room and Mat Area for studio and group workouts.',
    legendSelectedLabel: 'GROUP FITNESS ZONES (SELECTED)',
  },
  {
    id: 'custom-goal',
    label: 'CUSTOM GOAL',
    headerTitle: 'CUSTOM GOAL FILTER',
    headerSubtitle: 'Select focus areas below to highlight matching equipment on the layout.',
    legendSelectedLabel: 'CUSTOM GOAL EQUIPMENT (SELECTED)',
  },
];

export const CUSTOM_GOAL_OPTIONS: CustomGoalOption[] = [
  { id: 'chest', label: 'CHEST' },
  { id: 'back', label: 'BACK' },
  { id: 'shoulders-arms', label: 'SHOULDERS & ARMS' },
  { id: 'legs-glutes', label: 'LEGS & GLUTES' },
  { id: 'core-mobility', label: 'CORE & MAT' },
  { id: 'cardio', label: 'CARDIO' },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'flat-bench-press',
    name: 'Flat Bench Press',
    floorLocation: '3rd Floor · North-West Free Weights',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'deadlift-area',
    name: 'Deadlift Area',
    floorLocation: '3rd Floor · North Wall Lifting Bay',
    categories: ['lower-body', 'full-body'],
    goalTags: ['back', 'legs-glutes'],
    initialElapsedSeconds: 7 * 60 + 15,
    initiallyRunning: true,
  },
  {
    id: 'incline-free-bench',
    name: 'Incline Free Bench',
    floorLocation: '3rd Floor · West Wall Free Weights',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'smith-machine',
    name: 'Smith Machine',
    floorLocation: '3rd Floor · West Wall Strength Zone',
    categories: ['upper-body', 'lower-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms', 'legs-glutes'],
    initialElapsedSeconds: 16 * 60 + 15, // 00:16:15
    initiallyRunning: true,
  },
  {
    id: 'lat-rows',
    name: 'Lat + Rows',
    floorLocation: '3rd Floor · North Wall Machine Row',
    categories: ['upper-body', 'full-body'],
    goalTags: ['back'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'lat-machine',
    name: 'Lat Machine',
    floorLocation: '3rd Floor · North Wall Machine Row',
    categories: ['upper-body', 'full-body'],
    goalTags: ['back'],
    initialElapsedSeconds: 8 * 60 + 42, // 00:08:42
    initiallyRunning: true,
  },
  {
    id: 'cable-machine',
    name: 'Cable Machine',
    floorLocation: '3rd Floor · North Wall Machine Row',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'back', 'shoulders-arms'],
    initialElapsedSeconds: 23 * 60 + 8, // 00:23:08
    initiallyRunning: true,
  },
  {
    id: 'fly-machine',
    name: 'Fly Machine',
    floorLocation: '3rd Floor · North Wall Machine Row',
    categories: ['upper-body'],
    goalTags: ['chest'],
    initialElapsedSeconds: 0, // 00:00:00
    initiallyRunning: false,
  },
  {
    id: 'chest-press',
    name: 'Chest Press',
    floorLocation: '3rd Floor · North Wall Machine Row',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 4 * 60 + 31, // 00:04:31
    initiallyRunning: true,
  },
  {
    id: 'free-squat-machine',
    name: 'Free Squat Machine',
    floorLocation: '3rd Floor · North-East Strength Zone',
    categories: ['lower-body', 'full-body'],
    goalTags: ['legs-glutes'],
    initialElapsedSeconds: 9 * 60 + 20,
    initiallyRunning: true,
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension + Leg Curl',
    floorLocation: '3rd Floor · North-East Lower-Body Zone',
    categories: ['lower-body', 'full-body'],
    goalTags: ['legs-glutes'],
    initialElapsedSeconds: 12 * 60 + 44, // 00:12:44
    initiallyRunning: true,
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    floorLocation: '3rd Floor · North-East Lower-Body Zone',
    categories: ['lower-body'],
    goalTags: ['legs-glutes'],
    initialElapsedSeconds: 0, // 00:00:00
    initiallyRunning: false,
  },
  {
    id: 'bench-1',
    name: 'Adjustable Bench 1 (West)',
    floorLocation: '3rd Floor · West Free Weight Floor',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 18 * 60 + 50,
    initiallyRunning: true,
  },
  {
    id: 'bench-2',
    name: 'Adjustable Bench 2 (West)',
    floorLocation: '3rd Floor · West Free Weight Floor',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'bench-3',
    name: 'Adjustable Bench 3 (Center)',
    floorLocation: '3rd Floor · Central Free Weight Floor',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 6 * 60 + 18,
    initiallyRunning: true,
  },
  {
    id: 'bench-4',
    name: 'Adjustable Bench 4 (Center)',
    floorLocation: '3rd Floor · Central Free Weight Floor',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'bench-5',
    name: 'Adjustable Bench 5 (Center)',
    floorLocation: '3rd Floor · Central Free Weight Floor',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'back-extension',
    name: 'Back Extension',
    floorLocation: '3rd Floor · East Core & Back Zone',
    categories: ['lower-body', 'full-body'],
    goalTags: ['back', 'core-mobility'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'pull-up-dip',
    name: 'Pull Up + Dip',
    floorLocation: '3rd Floor · East Bodyweight Station',
    categories: ['upper-body', 'full-body'],
    goalTags: ['back', 'chest', 'shoulders-arms', 'core-mobility'],
    initialElapsedSeconds: 3 * 60 + 12,
    initiallyRunning: true,
  },
  {
    id: 'dumbbell-rack-sw',
    name: 'Dumbbell Rack (South-West)',
    floorLocation: '3rd Floor · South-West Free Weights',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'back', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'dumbbell-rack-center',
    name: 'Dumbbell Rack (Central)',
    floorLocation: '3rd Floor · Central Corridor Wall',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'back', 'shoulders-arms'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'dumbbell-rack-se',
    name: 'Dumbbell Rack (South-East)',
    floorLocation: '3rd Floor · South-East Free Weights',
    categories: ['upper-body', 'full-body'],
    goalTags: ['chest', 'back', 'shoulders-arms'],
    initialElapsedSeconds: 5 * 60 + 40,
    initiallyRunning: true,
  },
  {
    id: 'treadmill-1',
    name: 'Treadmill 1',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 25 * 60 + 12, // 00:25:12
    initiallyRunning: true,
  },
  {
    id: 'treadmill-2',
    name: 'Treadmill 2',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 9 * 60 + 14,
    initiallyRunning: true,
  },
  {
    id: 'treadmill-3',
    name: 'Treadmill 3',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'treadmill-4',
    name: 'Treadmill 4',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 14 * 60 + 2,
    initiallyRunning: true,
  },
  {
    id: 'treadmill-5',
    name: 'Treadmill 5',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'cardio-bike',
    name: 'Cardio Station 6',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 6 * 60 + 50,
    initiallyRunning: true,
  },
  {
    id: 'cardio-elliptical',
    name: 'Cardio Station 7',
    floorLocation: '3rd Floor · East Wall Cardio Zone',
    categories: ['cardio'],
    goalTags: ['cardio'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
  {
    id: 'training-room',
    name: 'Training Room',
    floorLocation: '3rd Floor · Group Fitness Studio',
    categories: ['group-fitness'],
    goalTags: ['core-mobility', 'cardio'],
    initialElapsedSeconds: 11 * 60 + 30,
    initiallyRunning: true,
  },
  {
    id: 'mat-area',
    name: 'Mat Area',
    floorLocation: '3rd Floor · South-East Functional Floor',
    categories: ['group-fitness', 'full-body'],
    goalTags: ['core-mobility'],
    initialElapsedSeconds: 0,
    initiallyRunning: false,
  },
];

export const EQUIPMENT_BY_ID: Record<string, EquipmentItem> = Object.fromEntries(
  EQUIPMENT_LIST.map((item) => [item.id, item])
);

export function isEquipmentInCategory(
  item: EquipmentItem,
  category: CategoryId,
  customGoals: CustomGoalTag[]
): boolean {
  if (category === 'custom-goal') {
    if (customGoals.length === 0) return false;
    return item.goalTags.some((tag) => customGoals.includes(tag));
  }
  return item.categories.includes(category);
}

export function formatElapsedTime(elapsedMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

export function getUsageStatus(elapsedMs: number, isRunning: boolean): UsageStatus {
  if (!isRunning && elapsedMs <= 0) {
    return 'AVAILABLE';
  }
  if (elapsedMs >= OVER_20_THRESHOLD_MS) {
    return 'OVER_20';
  }
  return 'IN_USE';
}
