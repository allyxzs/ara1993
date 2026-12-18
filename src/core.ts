// Oven -> air fryer conversion core (zero dependencies).

export interface ConvertInput {
  food: string;
  oven_c: number;
  oven_minutes: number;
  thickness_cm: number;
  frozen: boolean;
  crowded: boolean;
}

export interface ConvertResult {
  food: string;
  oven_c: number;
  oven_minutes: number;
  air_fryer_c: number;
  air_fryer_f: number;
  minutes: number;
  shake_at_minute: number;
  preheat_minutes: number;
  notes: string[];
  warnings: string[];
}

export function demoInput(): ConvertInput {
  return { food: "fries", oven_c: 220, oven_minutes: 25, thickness_cm: 1, frozen: false, crowded: false };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function convert(input: ConvertInput): ConvertResult {
  const { oven_c, oven_minutes, thickness_cm } = input;
  if (!(oven_c >= 80 && oven_c <= 300)) throw new Error("oven_c must be between 80 and 300");
  if (!(oven_minutes > 0 && oven_minutes <= 600)) throw new Error("oven_minutes must be between 1 and 600");
  if (!(thickness_cm > 0 && thickness_cm <= 15)) throw new Error("thickness_cm must be between 0.1 and 15");
  const warnings: string[] = [];
  const notes: string[] = ["single layer with space around each piece crisps best"];
  // Standard lab rule: about 20 C lower, about 20% less time than the oven.
  let airC = Math.max(80, Math.min(230, oven_c - 20));
  if (oven_c - 20 > 230) {
    warnings.push("Capped at 230 C: many air fryers top out there - check your manual's maximum.");
  }
  let minutes = oven_minutes * 0.8;
  if (input.frozen) {
    minutes *= 1.25;
    notes.push("from frozen: +25% time, separate pieces after the first shake");
  }
  if (thickness_cm > 4) {
    minutes *= 1.15;
    warnings.push("Thick pieces: the outside can brown before the center is done - check internal temperature.");
  }
  if (input.crowded) {
    minutes *= 1.2;
    warnings.push("Crowded basket steams instead of crisping: cook in batches or accept +20% time and paler results.");
  }
  minutes = Math.max(1, Math.round(minutes));
  airC = Math.round(airC);
  return {
    food: input.food || "food",
    oven_c,
    oven_minutes,
    air_fryer_c: airC,
    air_fryer_f: Math.round(airC * 9 / 5 + 32),
    minutes,
    shake_at_minute: Math.max(1, Math.round(minutes / 2)),
    preheat_minutes: 3,
    notes,
    warnings,
  };
}

export { round1 };
