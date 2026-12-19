import { describe, expect, it } from "vitest";
import { isValidTimezone, todayIn } from "../dates";

describe("todayIn", () => {
  // 22 h le 18 décembre à Cayenne (UTC-3) = 01 h le 19 décembre en UTC
  const instant = new Date("2026-12-19T01:00:00Z");

  it("renvoie la date locale du fuseau demandé", () => {
    expect(todayIn("America/Cayenne", instant)).toBe("2026-12-18");
  });

  it("diffère de la date UTC le soir", () => {
    expect(todayIn("UTC", instant)).toBe("2026-12-19");
  });
});

describe("isValidTimezone", () => {
  it("accepte un fuseau IANA", () => {
    expect(isValidTimezone("America/Cayenne")).toBe(true);
  });

  it("refuse une valeur inventée", () => {
    expect(isValidTimezone("Mars/Olympus")).toBe(false);
  });
});
