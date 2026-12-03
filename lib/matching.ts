export type MatchInput = {
  category_id: number;
  color?: string | null;
  brand?: string | null;
  location_label: string;
  occurred_at: string | Date;
  description?: string | null;
};

function normalize(value?: string | null) {
  return (value ?? "").toLocaleLowerCase("id-ID").trim();
}

export function calculateMatchScore(a: MatchInput, b: MatchInput) {
  let score = 0;
  if (Number(a.category_id) === Number(b.category_id)) score += 25;
  if (normalize(a.color) && normalize(a.color) === normalize(b.color)) score += 20;
  const locationA = normalize(a.location_label);
  const locationB = normalize(b.location_label);
  if (locationA && locationB && (locationA.includes(locationB) || locationB.includes(locationA))) score += 20;

  const dayA = new Date(a.occurred_at).getTime();
  const dayB = new Date(b.occurred_at).getTime();
  if (Number.isFinite(dayA) && Number.isFinite(dayB)) {
    const days = Math.abs(dayA - dayB) / 86400000;
    if (days <= 1) score += 15;
    else if (days <= 3) score += 10;
    else if (days <= 7) score += 5;
  }

  if (normalize(a.brand) && normalize(a.brand) === normalize(b.brand)) score += 10;
  const wordsA = new Set(normalize(a.description).split(/\\W+/).filter((w) => w.length > 3));
  const wordsB = new Set(normalize(b.description).split(/\\W+/).filter((w) => w.length > 3));
  const overlap = [...wordsA].filter((word) => wordsB.has(word)).length;
  if (overlap > 0) score += Math.min(10, Math.round((overlap / Math.max(wordsA.size, wordsB.size, 1)) * 10));
  return Math.min(100, score);
}
