export const PRIZES = [
  { id: "gift", label: "خصم 5%", short: "خصم 5%" },
  { id: "discount", label: "خصم 10%", short: "خصم 10%" },
  { id: "shipping", label: "خصم 15%", short: "خصم 15%" },
];

export const PRIZE_KEY = "mfy-gift-prize";
export const SEEN_KEY = "mfy-gift-seen";
export const OPEN_EVENT = "mfy:open-gift";

// localStorage ممكن يرمي خطأ في بعض أوضاع المتصفح
export function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* نكمل من غير حفظ */
  }
}

export const readPrize = () =>
  PRIZES.find((p) => p.id === readStorage(PRIZE_KEY)) ?? null;
