const TZ = "America/Chicago";

const asDate = (d: string) => new Date(d.length === 10 ? `${d}T12:00:00Z` : d);

export const fmtDate = (d: string, style: "short" | "medium" | "long" | "weekday" = "medium") => {
  const opts: Intl.DateTimeFormatOptions =
    style === "short"
      ? { month: "short", day: "numeric" }
      : style === "long"
        ? { month: "long", day: "numeric", year: "numeric" }
        : style === "weekday"
          ? { weekday: "long", month: "long", day: "numeric", year: "numeric" }
          : { month: "short", day: "numeric", year: "numeric" };
  return new Intl.DateTimeFormat("en-US", { ...opts, timeZone: TZ }).format(asDate(d));
};

export const dateParts = (d: string) => {
  const date = asDate(d);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...o, timeZone: TZ }).format(date);
  return { month: f({ month: "short" }), day: f({ day: "numeric" }), year: f({ year: "numeric" }) };
};
