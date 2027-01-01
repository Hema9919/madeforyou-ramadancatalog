// discount: نسبة الخصم على الأسعار (0 يعني الهدية منتج مش خصم)
export const PRIZES = [
  { id: "discount10", label: "خصم 10%", short: "خصم 10%", discount: 10 },
  { id: "drop-burner", label: "مبخرة قطرة هدية", short: "مبخرة هدية", discount: 0 },
  { id: "keychain", label: "ميدالية هدية", short: "ميدالية هدية", discount: 0 },
];

export const OPEN_EVENT = "mfy:open-gift";
export const PRIZE_EVENT = "mfy:prize-revealed";

// الهدية محفوظة طول الزيارة بس: أي refresh أو دخول جديد يلعب تاني
let currentPrize = null;

export const readPrize = () => currentPrize;

export const savePrize = (prize) => {
  currentPrize = prize;
};

export const openWheel = () => window.dispatchEvent(new Event(OPEN_EVENT));
