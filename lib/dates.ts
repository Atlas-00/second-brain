export function todayIn(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
}

export function isValidTimezone(timeZone: string): boolean {
  return (
    timeZone === "UTC" || Intl.supportedValuesOf("timeZone").includes(timeZone)
  );
}