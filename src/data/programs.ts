import { Level } from './exercises';

export interface ProgramItem {
  exerciseId: string;
  sets: number;
  reps: string; // e.g. "8-12" or "30 ث"
  rest: number; // seconds
}

export interface ProgramDay {
  title: string;
  items: ProgramItem[];
}

export interface Program {
  id: string;
  name: string;
  level: Level;
  description: string;
  daysPerWeek: number;
  days: ProgramDay[];
}

export const PROGRAMS: Program[] = [
  {
    id: 'beginner_full',
    name: 'البداية: جسم كامل',
    level: 'beginner',
    description: '3 أيام في الأسبوع بجسم كامل لبناء الأساس والقوة. خذ يوم راحة بين كل حصة.',
    daysPerWeek: 3,
    days: [
      {
        title: 'اليوم أ',
        items: [
          { exerciseId: 'incline_pushup', sets: 3, reps: '8-12', rest: 60 },
          { exerciseId: 'inverted_row', sets: 3, reps: '6-10', rest: 60 },
          { exerciseId: 'squat', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'glute_bridge', sets: 3, reps: '12-15', rest: 45 },
          { exerciseId: 'plank', sets: 3, reps: '20-30 ث', rest: 45 },
        ],
      },
      {
        title: 'اليوم ب',
        items: [
          { exerciseId: 'knee_pushup', sets: 3, reps: '8-12', rest: 60 },
          { exerciseId: 'negative_pullup', sets: 3, reps: '3-5', rest: 90 },
          { exerciseId: 'lunge', sets: 3, reps: '8 لكل رجل', rest: 60 },
          { exerciseId: 'bench_dip', sets: 3, reps: '8-12', rest: 60 },
          { exerciseId: 'dead_bug', sets: 3, reps: '10 لكل جهة', rest: 45 },
        ],
      },
      {
        title: 'اليوم ج',
        items: [
          { exerciseId: 'incline_pushup', sets: 3, reps: '10-15', rest: 60 },
          { exerciseId: 'dead_hang', sets: 3, reps: '20-30 ث', rest: 60 },
          { exerciseId: 'scap_pull', sets: 3, reps: '8-10', rest: 60 },
          { exerciseId: 'squat', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'calf_raise', sets: 3, reps: '15-20', rest: 45 },
          { exerciseId: 'lying_leg_raise', sets: 3, reps: '8-12', rest: 45 },
        ],
      },
    ],
  },
  {
    id: 'intermediate_ppl',
    name: 'المتوسط: دفع / سحب / أرجل',
    level: 'intermediate',
    description: 'تقسيم دفع/سحب/أرجل لـ 3 إلى 6 أيام في الأسبوع. كرر الدورة مرتين إذا كان وقتك يسمح.',
    daysPerWeek: 3,
    days: [
      {
        title: 'دفع',
        items: [
          { exerciseId: 'pushup', sets: 4, reps: '10-15', rest: 90 },
          { exerciseId: 'dip', sets: 3, reps: '6-10', rest: 90 },
          { exerciseId: 'pike_pushup', sets: 3, reps: '6-10', rest: 90 },
          { exerciseId: 'diamond_pushup', sets: 3, reps: '8-12', rest: 60 },
          { exerciseId: 'hollow_hold', sets: 3, reps: '20-30 ث', rest: 45 },
        ],
      },
      {
        title: 'سحب',
        items: [
          { exerciseId: 'pullup', sets: 4, reps: '5-8', rest: 120 },
          { exerciseId: 'chinup', sets: 3, reps: '6-10', rest: 90 },
          { exerciseId: 'inverted_row', sets: 3, reps: '10-15', rest: 60 },
          { exerciseId: 'hanging_knee_raise', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'dead_hang', sets: 2, reps: '30-45 ث', rest: 60 },
        ],
      },
      {
        title: 'أرجل',
        items: [
          { exerciseId: 'bulgarian_split', sets: 4, reps: '8-12 لكل رجل', rest: 90 },
          { exerciseId: 'jump_squat', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'glute_bridge', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'calf_raise', sets: 3, reps: '15-20', rest: 45 },
          { exerciseId: 'l_sit', sets: 3, reps: '10-15 ث', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'advanced_skills',
    name: 'المتقدم: قوة ومهارات',
    level: 'advanced',
    description: '4 أيام: يومان للجزء العلوي مع المهارات، ويومان للأرجل والجذع. ركّز على الأداء النظيف.',
    daysPerWeek: 4,
    days: [
      {
        title: 'علوي: قوة',
        items: [
          { exerciseId: 'muscle_up', sets: 5, reps: '2-4', rest: 150 },
          { exerciseId: 'hspu', sets: 4, reps: '4-8', rest: 120 },
          { exerciseId: 'archer_pullup', sets: 3, reps: '4-6 لكل جهة', rest: 120 },
          { exerciseId: 'archer_pushup', sets: 3, reps: '6-8 لكل جهة', rest: 90 },
        ],
      },
      {
        title: 'أرجل وجذع',
        items: [
          { exerciseId: 'pistol_squat', sets: 4, reps: '5-8 لكل رجل', rest: 120 },
          { exerciseId: 'jump_squat', sets: 3, reps: '12', rest: 60 },
          { exerciseId: 'hanging_leg_raise', sets: 4, reps: '8-12', rest: 90 },
          { exerciseId: 'hollow_hold', sets: 3, reps: '45 ث', rest: 60 },
        ],
      },
      {
        title: 'علوي: مهارات',
        items: [
          { exerciseId: 'tuck_front_lever', sets: 5, reps: '8-12 ث', rest: 120 },
          { exerciseId: 'tuck_planche', sets: 5, reps: '8-12 ث', rest: 120 },
          { exerciseId: 'wall_handstand', sets: 3, reps: '45-60 ث', rest: 90 },
          { exerciseId: 'dip', sets: 4, reps: '10-15', rest: 90 },
          { exerciseId: 'pullup', sets: 4, reps: '10-12', rest: 90 },
        ],
      },
      {
        title: 'أرجل وتحمّل',
        items: [
          { exerciseId: 'bulgarian_split', sets: 4, reps: '12 لكل رجل', rest: 90 },
          { exerciseId: 'lunge', sets: 3, reps: '15 لكل رجل', rest: 60 },
          { exerciseId: 'calf_raise', sets: 4, reps: '20', rest: 45 },
          { exerciseId: 'l_sit', sets: 4, reps: '20-30 ث', rest: 60 },
        ],
      },
    ],
  },
];

export const programById = (id: string) => PROGRAMS.find((p) => p.id === id)!;
