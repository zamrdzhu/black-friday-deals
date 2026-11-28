// verdict.js — the "is it really a deal?" signal.
//
// A discount is only a deal if the sale price is genuinely below what the
// product usually sells for. Every deal in deals.js carries the store's own
// "usual" price, so the verdict here is computed from the two prices the
// store or source showed — never from a feeling. The bands are deliberately
// strict: a single-digit cut is a routine sale, not a bargain.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

// One verdict per deal. The label is what the badge shows; the blurb is the
// one-line evidence the card shows under it.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 40) {
    return {
      level: "real",
      label: "REAL DEAL",
      blurb: pct + "% off the usual price — a deep, genuine cut.",
    };
  }
  if (pct >= 25) {
    return {
      level: "strong",
      label: "STRONG PRICE",
      blurb: pct + "% off — a solid saving on a popular product.",
    };
  }
  if (pct >= 15) {
    return {
      level: "decent",
      label: "DECENT CUT",
      blurb: pct + "% off — worth it if you were buying anyway.",
    };
  }
  return {
    level: "routine",
    label: "ROUTINE SALE",
    blurb: "Only " + pct + "% off — a small cut, not a bargain price.",
  };
}

// Verdict key shown in the page footer, so shoppers can read the badges.
export const VERDICT_KEY = [
  { level: "real", label: "REAL DEAL", text: "40% or more off the usual price — the kind of cut Black Friday is for." },
  { level: "strong", label: "STRONG PRICE", text: "25–39% off — a solid saving, usually the lowest price in months." },
  { level: "decent", label: "DECENT CUT", text: "15–24% off — fair, but not a once-a-year price." },
  { level: "routine", label: "ROUTINE SALE", text: "Under 15% off — the product is barely cheaper than usual." },
];
