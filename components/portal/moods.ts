export const MOODS = [
  { value: 1, emoji: "😞", en: "Rough", es: "Difícil" },
  { value: 2, emoji: "😕", en: "Meh", es: "Regular" },
  { value: 3, emoji: "😐", en: "Okay", es: "Bien" },
  { value: 4, emoji: "🙂", en: "Good", es: "Muy bien" },
  { value: 5, emoji: "🤩", en: "Amazing", es: "¡Increíble!" },
] as const;

export const moodEmoji = (m: number | null | undefined) => MOODS.find((x) => x.value === m)?.emoji ?? "—";
