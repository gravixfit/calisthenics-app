export type Category = 'push' | 'pull' | 'legs' | 'core' | 'skill';
export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  name: string;
  en: string;
  category: Category;
  level: Level;
  muscles: string;
  steps: string[];
  tip: string;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  push: 'دفع',
  pull: 'سحب',
  legs: 'أرجل',
  core: 'بطن وجذع',
  skill: 'مهارات',
};

export const LEVEL_LABEL: Record<Level, string> = {
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  advanced: 'متقدم',
};

export const EXERCISES: Exercise[] = [
  // ---------- PUSH ----------
  {
    id: 'wall_pushup', name: 'ضغط على الجدار', en: 'Wall Push-up', category: 'push', level: 'beginner',
    muscles: 'الصدر، الكتف الأمامي، الترايسبس',
    steps: ['قف مقابل الجدار وضع يديك عليه بعرض الكتفين', 'انزل بصدرك نحو الجدار مع إبقاء الجسم مستقيماً', 'ادفع للخلف حتى تفرد ذراعيك'],
    tip: 'كلما ابتعدت قدماك عن الجدار زادت الصعوبة.',
  },
  {
    id: 'incline_pushup', name: 'ضغط مائل', en: 'Incline Push-up', category: 'push', level: 'beginner',
    muscles: 'الصدر، الترايسبس، الكتف',
    steps: ['ضع يديك على كرسي أو طاولة ثابتة', 'شد البطن والمؤخرة ليبقى الجسم خطاً مستقيماً', 'انزل حتى يلمس صدرك الحافة ثم ادفع'],
    tip: 'خطوة ممتازة قبل الضغط العادي.',
  },
  {
    id: 'knee_pushup', name: 'ضغط على الركبتين', en: 'Knee Push-up', category: 'push', level: 'beginner',
    muscles: 'الصدر، الترايسبس',
    steps: ['ارتكز على يديك وركبتيك', 'حافظ على استقامة الظهر من الركبة للرأس', 'انزل بصدرك للأرض ثم ادفع'],
    tip: 'لا تترك الحوض يرتفع للأعلى.',
  },
  {
    id: 'pushup', name: 'ضغط عادي', en: 'Push-up', category: 'push', level: 'intermediate',
    muscles: 'الصدر، الترايسبس، الكتف، الجذع',
    steps: ['ابدأ بوضعية البلانك واليدان تحت الكتفين', 'انزل حتى يقترب صدرك من الأرض والمرفقان بزاوية 45°', 'ادفع بقوة للأعلى مع شد الجسم'],
    tip: 'المرفقان لا يبتعدان كثيراً عن الجسم لحماية الكتف.',
  },
  {
    id: 'diamond_pushup', name: 'ضغط الماسة', en: 'Diamond Push-up', category: 'push', level: 'intermediate',
    muscles: 'الترايسبس، الصدر الداخلي',
    steps: ['اجمع يديك تحت صدرك لتشكل شكل الماسة بالإبهامين والسبابتين', 'انزل ببطء مع إبقاء المرفقين قريبين', 'ادفع حتى تفرد ذراعيك'],
    tip: 'ممتاز لتقوية الترايسبس.',
  },
  {
    id: 'bench_dip', name: 'غطس على الكرسي', en: 'Bench Dip', category: 'push', level: 'beginner',
    muscles: 'الترايسبس، الكتف الأمامي',
    steps: ['ضع يديك خلفك على حافة كرسي', 'انزل بثني المرفقين حتى 90°', 'ادفع للأعلى'],
    tip: 'ثني الركبتين يسهل التمرين.',
  },
  {
    id: 'dip', name: 'الغطس على المتوازي', en: 'Parallel Bar Dip', category: 'push', level: 'intermediate',
    muscles: 'الصدر السفلي، الترايسبس، الكتف',
    steps: ['امسك المتوازي وارفع جسمك بأذرع مفرودة', 'انزل حتى يصبح الكتف بمستوى المرفق', 'ادفع للأعلى دون تأرجح'],
    tip: 'ميلان الجسم للأمام يركز على الصدر.',
  },
  {
    id: 'pike_pushup', name: 'ضغط بايك', en: 'Pike Push-up', category: 'push', level: 'intermediate',
    muscles: 'الكتف، الترايسبس',
    steps: ['ارفع الحوض للأعلى لتشكل حرف V مقلوب', 'انزل برأسك نحو الأرض أمام يديك', 'ادفع للأعلى'],
    tip: 'تمهيد لضغط الوقوف على اليدين.',
  },
  {
    id: 'archer_pushup', name: 'ضغط الرامي', en: 'Archer Push-up', category: 'push', level: 'advanced',
    muscles: 'الصدر، الترايسبس، الكتف',
    steps: ['افتح يديك أوسع من الكتفين', 'انزل نحو يد واحدة مع فرد الذراع الأخرى', 'ادفع وبدّل الجهة'],
    tip: 'خطوة نحو الضغط بيد واحدة.',
  },
  {
    id: 'hspu', name: 'ضغط الوقوف على اليدين', en: 'Handstand Push-up', category: 'push', level: 'advanced',
    muscles: 'الكتف، الترايسبس، الترابيس',
    steps: ['قف على يديك مستنداً على الجدار', 'انزل برأسك نحو الأرض ببطء', 'ادفع حتى تفرد ذراعيك'],
    tip: 'ضع وسادة تحت رأسك في البداية.',
  },
  // ---------- PULL ----------
  {
    id: 'dead_hang', name: 'التعلق', en: 'Dead Hang', category: 'pull', level: 'beginner',
    muscles: 'قوة القبضة، الظهر، الكتف',
    steps: ['امسك العقلة بقبضة بعرض الكتفين', 'تعلق بأذرع مفرودة', 'اثبت للوقت المطلوب'],
    tip: 'يقوي القبضة ويجهز الكتف للعقلة.',
  },
  {
    id: 'scap_pull', name: 'سحب لوح الكتف', en: 'Scapular Pull-up', category: 'pull', level: 'beginner',
    muscles: 'أسفل الترابيس، الظهر',
    steps: ['تعلق على العقلة', 'اسحب لوحي الكتف للأسفل والخلف دون ثني المرفقين', 'ارجع ببطء'],
    tip: 'حركة صغيرة لكنها أساسية.',
  },
  {
    id: 'inverted_row', name: 'سحب أفقي', en: 'Inverted Row', category: 'pull', level: 'beginner',
    muscles: 'الظهر، البايسبس، الكتف الخلفي',
    steps: ['استلق تحت طاولة أو بار منخفض وامسكه', 'اسحب صدرك للبار مع إبقاء الجسم مستقيماً', 'انزل ببطء'],
    tip: 'ثني الركبتين يسهل التمرين.',
  },
  {
    id: 'negative_pullup', name: 'عقلة سلبية', en: 'Negative Pull-up', category: 'pull', level: 'beginner',
    muscles: 'الظهر، البايسبس',
    steps: ['اقفز أو استخدم كرسياً لتبدأ وذقنك فوق البار', 'انزل ببطء شديد (3-5 ثوانٍ)', 'كرر'],
    tip: 'أفضل طريقة للوصول لأول عقلة.',
  },
  {
    id: 'chinup', name: 'عقلة بقبضة معكوسة', en: 'Chin-up', category: 'pull', level: 'intermediate',
    muscles: 'البايسبس، الظهر',
    steps: ['امسك البار وكفّاك نحوك', 'اسحب حتى يتجاوز ذقنك البار', 'انزل بتحكم'],
    tip: 'غالباً أسهل من العقلة العادية.',
  },
  {
    id: 'pullup', name: 'عقلة', en: 'Pull-up', category: 'pull', level: 'intermediate',
    muscles: 'الظهر العريض، البايسبس، الساعد',
    steps: ['امسك البار وكفّاك للأمام أوسع قليلاً من الكتفين', 'اسحب صدرك نحو البار', 'انزل حتى تفرد ذراعيك تماماً'],
    tip: 'تجنب التأرجح وركز على الظهر.',
  },
  {
    id: 'archer_pullup', name: 'عقلة الرامي', en: 'Archer Pull-up', category: 'pull', level: 'advanced',
    muscles: 'الظهر، البايسبس',
    steps: ['امسك البار بقبضة واسعة', 'اسحب نحو يد واحدة مع فرد الأخرى', 'بدّل الجهة'],
    tip: 'تمهيد للعقلة بيد واحدة.',
  },
  {
    id: 'muscle_up', name: 'مسل أب', en: 'Muscle-up', category: 'pull', level: 'advanced',
    muscles: 'الظهر، الصدر، الترايسبس',
    steps: ['اسحب بقوة وانفجار حتى صدرك فوق البار', 'انقل المرفقين للأمام فوق البار', 'ادفع للأعلى حتى تفرد ذراعيك'],
    tip: 'تحتاج 10+ عقلات نظيفة قبل المحاولة.',
  },
  // ---------- LEGS ----------
  {
    id: 'squat', name: 'سكوات', en: 'Bodyweight Squat', category: 'legs', level: 'beginner',
    muscles: 'الفخذ الأمامي، المؤخرة',
    steps: ['قف والقدمان بعرض الكتفين', 'انزل بالحوض للخلف كأنك تجلس', 'ارجع للوقوف بالضغط على الكعبين'],
    tip: 'الركبتان باتجاه أصابع القدم.',
  },
  {
    id: 'lunge', name: 'طعن', en: 'Lunge', category: 'legs', level: 'beginner',
    muscles: 'الفخذ، المؤخرة',
    steps: ['خطوة كبيرة للأمام', 'انزل حتى تقترب الركبة الخلفية من الأرض', 'ارجع وبدّل الرجل'],
    tip: 'حافظ على استقامة الجذع.',
  },
  {
    id: 'glute_bridge', name: 'جسر المؤخرة', en: 'Glute Bridge', category: 'legs', level: 'beginner',
    muscles: 'المؤخرة، الفخذ الخلفي',
    steps: ['استلق على ظهرك والركبتان مثنيتان', 'ارفع الحوض للأعلى بعصر المؤخرة', 'انزل ببطء'],
    tip: 'اثبت ثانيتين في الأعلى.',
  },
  {
    id: 'calf_raise', name: 'رفع السمانة', en: 'Calf Raise', category: 'legs', level: 'beginner',
    muscles: 'السمانة',
    steps: ['قف على حافة درجة', 'ارتفع على أطراف أصابعك', 'انزل ببطء تحت مستوى الدرجة'],
    tip: 'جرّبها برجل واحدة لزيادة الصعوبة.',
  },
  {
    id: 'bulgarian_split', name: 'سكوات بلغاري', en: 'Bulgarian Split Squat', category: 'legs', level: 'intermediate',
    muscles: 'الفخذ، المؤخرة',
    steps: ['ضع قدمك الخلفية على كرسي', 'انزل بالرجل الأمامية حتى 90°', 'ادفع للأعلى'],
    tip: 'من أقوى تمارين الأرجل بوزن الجسم.',
  },
  {
    id: 'jump_squat', name: 'سكوات بالقفز', en: 'Jump Squat', category: 'legs', level: 'intermediate',
    muscles: 'الفخذ، المؤخرة، السمانة',
    steps: ['انزل لوضعية السكوات', 'اقفز بقوة للأعلى', 'اهبط بنعومة وانزل مباشرة للتكرار التالي'],
    tip: 'اهبط على مقدمة القدم.',
  },
  {
    id: 'pistol_squat', name: 'سكوات برجل واحدة', en: 'Pistol Squat', category: 'legs', level: 'advanced',
    muscles: 'الفخذ، المؤخرة، التوازن',
    steps: ['قف على رجل واحدة ومد الأخرى للأمام', 'انزل ببطء لأسفل نقطة', 'اصعد دون لمس الأرض بالرجل الأخرى'],
    tip: 'تدرّب أولاً بالنزول على كرسي.',
  },
  // ---------- CORE ----------
  {
    id: 'plank', name: 'بلانك', en: 'Plank', category: 'core', level: 'beginner',
    muscles: 'البطن، الجذع',
    steps: ['ارتكز على ساعديك وأصابع قدميك', 'اجعل جسمك خطاً مستقيماً', 'اثبت مع التنفس بانتظام'],
    tip: 'اعصر المؤخرة لمنع تقوس الظهر.',
  },
  {
    id: 'dead_bug', name: 'الحشرة الميتة', en: 'Dead Bug', category: 'core', level: 'beginner',
    muscles: 'البطن العميق',
    steps: ['استلق على ظهرك وارفع يديك ورجليك', 'أنزل يداً والرجل المعاكسة ببطء', 'ارجع وبدّل'],
    tip: 'أبقِ أسفل ظهرك ملتصقاً بالأرض.',
  },
  {
    id: 'lying_leg_raise', name: 'رفع الرجلين مستلقياً', en: 'Lying Leg Raise', category: 'core', level: 'beginner',
    muscles: 'أسفل البطن',
    steps: ['استلق على ظهرك', 'ارفع رجليك مستقيمتين حتى 90°', 'انزل ببطء دون لمس الأرض'],
    tip: 'ضع يديك تحت الحوض للدعم.',
  },
  {
    id: 'hollow_hold', name: 'هولو هولد', en: 'Hollow Body Hold', category: 'core', level: 'intermediate',
    muscles: 'البطن، الجذع كاملاً',
    steps: ['استلق على ظهرك', 'ارفع كتفيك ورجليك قليلاً عن الأرض', 'اثبت بشكل قارب مع ضغط أسفل الظهر للأرض'],
    tip: 'أساس كل مهارات الكاليسثنكس.',
  },
  {
    id: 'hanging_knee_raise', name: 'رفع الركبتين معلقاً', en: 'Hanging Knee Raise', category: 'core', level: 'intermediate',
    muscles: 'أسفل البطن، الحوض',
    steps: ['تعلق على العقلة', 'ارفع ركبتيك نحو صدرك', 'انزل بتحكم'],
    tip: 'تجنب التأرجح.',
  },
  {
    id: 'hanging_leg_raise', name: 'رفع الرجلين معلقاً', en: 'Hanging Leg Raise', category: 'core', level: 'advanced',
    muscles: 'البطن كاملاً',
    steps: ['تعلق على العقلة', 'ارفع رجليك مستقيمتين حتى مستوى البار', 'انزل ببطء'],
    tip: 'المستوى النهائي: أصابع القدم تلمس البار.',
  },
  // ---------- SKILLS ----------
  {
    id: 'crow', name: 'وضعية الغراب', en: 'Crow Pose', category: 'skill', level: 'beginner',
    muscles: 'الكتف، الجذع، التوازن',
    steps: ['اجلس القرفصاء وضع يديك على الأرض', 'ضع ركبتيك على ظهر ذراعيك', 'انقل وزنك للأمام وارفع قدميك'],
    tip: 'أول خطوة نحو التوازن على اليدين.',
  },
  {
    id: 'l_sit', name: 'إل سِت', en: 'L-Sit', category: 'skill', level: 'intermediate',
    muscles: 'البطن، الترايسبس، الفخذ الأمامي',
    steps: ['ارتكز على المتوازي أو الأرض بأذرع مفرودة', 'ارفع رجليك مستقيمتين للأمام', 'اثبت بشكل حرف L'],
    tip: 'ابدأ بثني ركبة واحدة (Tuck L-sit).',
  },
  {
    id: 'wall_handstand', name: 'الوقوف على اليدين بالجدار', en: 'Wall Handstand', category: 'skill', level: 'intermediate',
    muscles: 'الكتف، الجذع',
    steps: ['ضع يديك قرب الجدار', 'اركل للأعلى حتى تستند رجلاك على الجدار', 'اثبت والجسم مستقيم'],
    tip: 'الوجه نحو الجدار يحسن استقامة الجسم.',
  },
  {
    id: 'tuck_front_lever', name: 'فرونت ليفر منكمش', en: 'Tuck Front Lever', category: 'skill', level: 'advanced',
    muscles: 'الظهر العريض، البطن',
    steps: ['تعلق على العقلة', 'اسحب ركبتيك لصدرك وارفع جسمك أفقياً', 'اثبت وظهرك موازٍ للأرض'],
    tip: 'اسحب البار للأسفل بأذرع مستقيمة.',
  },
  {
    id: 'tuck_planche', name: 'بلانش منكمش', en: 'Tuck Planche', category: 'skill', level: 'advanced',
    muscles: 'الكتف الأمامي، الجذع',
    steps: ['ضع يديك على الأرض أو باراليت', 'انحن للأمام وارفع قدميك والركبتان للصدر', 'اثبت بأذرع مستقيمة'],
    tip: 'تمرّن على Planche Lean أولاً.',
  },
];

export const exerciseById = (id: string) => EXERCISES.find((e) => e.id === id)!;
