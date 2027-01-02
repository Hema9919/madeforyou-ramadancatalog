// weight: احتمال ظهور الهدية (%) — مجموعهم 100
// discount: خصم على الأوردر كله (0 يعني الهدية منتج)
export const PRIZES = [
  { id: "discount15", label: "خصم 15% على الأوردر", short: "خصم 15%", discount: 15, weight: 15 },
  { id: "drop-burner", label: "مبخرة قطرة هدية", short: "مبخرة هدية", discount: 0, weight: 30 },
  { id: "keychains2", label: "ميداليتين هدية على اختيارك", short: "ميداليتين", discount: 0, weight: 55 },
];

export function pickPrizeIndex(random = Math.random()) {
  let left = random * PRIZES.reduce((sum, p) => sum + p.weight, 0);
  const index = PRIZES.findIndex((p) => (left -= p.weight) < 0);
  return index === -1 ? PRIZES.length - 1 : index;
}

export const OPEN_EVENT = "mfy:open-gift";
export const PRIZE_EVENT = "mfy:prize-revealed";

// الهدية محفوظة طول الزيارة بس: أي refresh أو دخول جديد يلعب تاني
let currentPrize = null;

export const readPrize = () => currentPrize;

export const savePrize = (prize) => {
  currentPrize = prize;
};

export const openWheel = () => window.dispatchEvent(new Event(OPEN_EVENT));
