// Approximate nutrition values per 100 g (or per 100 ml for drinks).
export interface Food {
  id: string;
  name: string;
  kcal: number;
  p: number; // protein g
  c: number; // carbs g
  f: number; // fat g
  serving: number; // default serving in grams
  servingLabel: string;
  group: 'protein' | 'carbs' | 'dairy' | 'fruitveg' | 'fats' | 'meals' | 'drinks';
}

export const FOOD_GROUP_LABEL: Record<Food['group'], string> = {
  protein: 'بروتين',
  carbs: 'نشويات',
  dairy: 'ألبان',
  fruitveg: 'فواكه وخضار',
  fats: 'دهون ومكسرات',
  meals: 'وجبات',
  drinks: 'مشروبات',
};

export const FOODS: Food[] = [
  // protein
  { id: 'chicken_breast', name: 'صدر دجاج مشوي', kcal: 165, p: 31, c: 0, f: 3.6, serving: 150, servingLabel: 'قطعة', group: 'protein' },
  { id: 'egg', name: 'بيض مسلوق', kcal: 155, p: 13, c: 1.1, f: 11, serving: 50, servingLabel: 'بيضة', group: 'protein' },
  { id: 'egg_white', name: 'بياض بيض', kcal: 52, p: 11, c: 0.7, f: 0.2, serving: 33, servingLabel: 'بياض بيضة', group: 'protein' },
  { id: 'tuna', name: 'تونة بالماء', kcal: 116, p: 26, c: 0, f: 1, serving: 120, servingLabel: 'علبة', group: 'protein' },
  { id: 'salmon', name: 'سلمون', kcal: 208, p: 20, c: 0, f: 13, serving: 150, servingLabel: 'شريحة', group: 'protein' },
  { id: 'hamour', name: 'سمك هامور مشوي', kcal: 118, p: 25, c: 0, f: 1.3, serving: 150, servingLabel: 'قطعة', group: 'protein' },
  { id: 'beef_lean', name: 'لحم بقر قليل الدهن', kcal: 217, p: 26, c: 0, f: 12, serving: 150, servingLabel: 'حصة', group: 'protein' },
  { id: 'lamb', name: 'لحم غنم', kcal: 294, p: 25, c: 0, f: 21, serving: 150, servingLabel: 'حصة', group: 'protein' },
  { id: 'lentils', name: 'عدس مطبوخ', kcal: 116, p: 9, c: 20, f: 0.4, serving: 200, servingLabel: 'كوب', group: 'protein' },
  { id: 'foul', name: 'فول مدمس', kcal: 110, p: 7.6, c: 19, f: 0.4, serving: 200, servingLabel: 'صحن', group: 'protein' },
  { id: 'whey', name: 'واي بروتين', kcal: 400, p: 80, c: 8, f: 6, serving: 30, servingLabel: 'سكوب', group: 'protein' },
  // carbs
  { id: 'rice_white', name: 'رز أبيض مطبوخ', kcal: 130, p: 2.7, c: 28, f: 0.3, serving: 200, servingLabel: 'كوب', group: 'carbs' },
  { id: 'rice_brown', name: 'رز بني مطبوخ', kcal: 112, p: 2.6, c: 24, f: 0.9, serving: 200, servingLabel: 'كوب', group: 'carbs' },
  { id: 'oats', name: 'شوفان', kcal: 389, p: 17, c: 66, f: 7, serving: 40, servingLabel: 'نصف كوب', group: 'carbs' },
  { id: 'arabic_bread', name: 'خبز عربي (بر)', kcal: 260, p: 10, c: 52, f: 2, serving: 60, servingLabel: 'رغيف', group: 'carbs' },
  { id: 'toast', name: 'توست أسمر', kcal: 247, p: 13, c: 41, f: 3.4, serving: 30, servingLabel: 'شريحة', group: 'carbs' },
  { id: 'pasta', name: 'مكرونة مطبوخة', kcal: 158, p: 5.8, c: 31, f: 0.9, serving: 200, servingLabel: 'كوب', group: 'carbs' },
  { id: 'potato', name: 'بطاطس مسلوقة', kcal: 87, p: 1.9, c: 20, f: 0.1, serving: 150, servingLabel: 'حبة', group: 'carbs' },
  { id: 'sweet_potato', name: 'بطاطا حلوة', kcal: 90, p: 2, c: 21, f: 0.2, serving: 150, servingLabel: 'حبة', group: 'carbs' },
  // dairy
  { id: 'laban', name: 'لبن', kcal: 60, p: 3.3, c: 4.7, f: 3, serving: 250, servingLabel: 'كوب', group: 'dairy' },
  { id: 'milk', name: 'حليب كامل الدسم', kcal: 61, p: 3.2, c: 4.8, f: 3.3, serving: 250, servingLabel: 'كوب', group: 'dairy' },
  { id: 'greek_yogurt', name: 'زبادي يوناني', kcal: 97, p: 9, c: 3.9, f: 5, serving: 170, servingLabel: 'علبة', group: 'dairy' },
  { id: 'labneh', name: 'لبنة', kcal: 170, p: 8, c: 5, f: 13, serving: 30, servingLabel: 'ملعقتان', group: 'dairy' },
  { id: 'cottage', name: 'جبن قريش', kcal: 98, p: 11, c: 3.4, f: 4.3, serving: 100, servingLabel: 'نصف كوب', group: 'dairy' },
  { id: 'white_cheese', name: 'جبن أبيض', kcal: 264, p: 14, c: 4, f: 21, serving: 30, servingLabel: 'شريحة', group: 'dairy' },
  // fruit & veg
  { id: 'dates', name: 'تمر', kcal: 282, p: 2.5, c: 75, f: 0.4, serving: 24, servingLabel: '3 حبات', group: 'fruitveg' },
  { id: 'banana', name: 'موز', kcal: 89, p: 1.1, c: 23, f: 0.3, serving: 120, servingLabel: 'حبة', group: 'fruitveg' },
  { id: 'apple', name: 'تفاح', kcal: 52, p: 0.3, c: 14, f: 0.2, serving: 180, servingLabel: 'حبة', group: 'fruitveg' },
  { id: 'orange', name: 'برتقال', kcal: 47, p: 0.9, c: 12, f: 0.1, serving: 150, servingLabel: 'حبة', group: 'fruitveg' },
  { id: 'salad', name: 'سلطة خضراء', kcal: 20, p: 1.2, c: 3.5, f: 0.2, serving: 150, servingLabel: 'صحن', group: 'fruitveg' },
  { id: 'cucumber', name: 'خيار', kcal: 15, p: 0.7, c: 3.6, f: 0.1, serving: 100, servingLabel: 'حبة', group: 'fruitveg' },
  { id: 'broccoli', name: 'بروكلي', kcal: 34, p: 2.8, c: 7, f: 0.4, serving: 100, servingLabel: 'كوب', group: 'fruitveg' },
  // fats
  { id: 'almonds', name: 'لوز', kcal: 579, p: 21, c: 22, f: 50, serving: 28, servingLabel: 'حفنة', group: 'fats' },
  { id: 'peanut_butter', name: 'زبدة فول سوداني', kcal: 588, p: 25, c: 20, f: 50, serving: 16, servingLabel: 'ملعقة كبيرة', group: 'fats' },
  { id: 'olive_oil', name: 'زيت زيتون', kcal: 884, p: 0, c: 0, f: 100, serving: 14, servingLabel: 'ملعقة كبيرة', group: 'fats' },
  { id: 'avocado', name: 'أفوكادو', kcal: 160, p: 2, c: 9, f: 15, serving: 100, servingLabel: 'نصف حبة', group: 'fats' },
  { id: 'tahini', name: 'طحينة', kcal: 595, p: 17, c: 21, f: 54, serving: 15, servingLabel: 'ملعقة كبيرة', group: 'fats' },
  // meals
  { id: 'kabsa_chicken', name: 'كبسة دجاج', kcal: 180, p: 10, c: 22, f: 6, serving: 350, servingLabel: 'صحن', group: 'meals' },
  { id: 'mandi', name: 'مندي لحم', kcal: 210, p: 12, c: 20, f: 9, serving: 350, servingLabel: 'صحن', group: 'meals' },
  { id: 'shawarma', name: 'شاورما دجاج (ساندويتش)', kcal: 230, p: 13, c: 22, f: 10, serving: 250, servingLabel: 'ساندويتش', group: 'meals' },
  { id: 'hummus', name: 'حمص', kcal: 166, p: 8, c: 14, f: 10, serving: 100, servingLabel: 'صحن صغير', group: 'meals' },
  { id: 'falafel', name: 'فلافل', kcal: 333, p: 13, c: 32, f: 18, serving: 17, servingLabel: 'حبة', group: 'meals' },
  { id: 'jareesh', name: 'جريش', kcal: 120, p: 4.5, c: 18, f: 3.5, serving: 300, servingLabel: 'صحن', group: 'meals' },
  { id: 'shakshuka', name: 'شكشوكة', kcal: 110, p: 6.5, c: 5, f: 7, serving: 250, servingLabel: 'صحن', group: 'meals' },
  // drinks
  { id: 'arabic_coffee', name: 'قهوة عربية', kcal: 2, p: 0.1, c: 0.3, f: 0, serving: 60, servingLabel: 'فنجالين', group: 'drinks' },
  { id: 'tea_sugar', name: 'شاي بسكر', kcal: 30, p: 0, c: 7.5, f: 0, serving: 150, servingLabel: 'كوب', group: 'drinks' },
  { id: 'orange_juice', name: 'عصير برتقال طبيعي', kcal: 45, p: 0.7, c: 10, f: 0.2, serving: 250, servingLabel: 'كوب', group: 'drinks' },
];

export const foodById = (id: string) => FOODS.find((f) => f.id === id);
