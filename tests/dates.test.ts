import { describe, expect, it } from "vitest";
import { isValidTimezone, todayIn } from "../lib/dates";

describe("todayIn", () => {
  // 22 h le 18 décembre à Cayenne (UTC-3) = 01 h le 19 décembre en UTC
  const instant = new Date("2026-12-19T01:00:00Z");

  it("renvoie la date locale du fuseau demandé", () => {
    expect(todayIn("America/Cayenne", instant)).toBe("2026-12-18");
  });

  it("diffère de la date UTC le soir", () => {
    expect(todayIn("UTC", instant)).toBe("2026-12-19");
  });

  it("est déjà demain dans un fuseau en avance sur UTC", () => {
    // 01 h UTC le 19 = 10 h le 19 à Tokyo (UTC+9)
    expect(todayIn("Asia/Tokyo", instant)).toBe("2026-12-19");
    // 20 h UTC le 18 = 05 h le 19 à Tokyo, mais encore le 18 à Cayenne
    const soir = new Date("2026-12-18T20:00:00Z");
    expect(todayIn("Asia/Tokyo", soir)).toBe("2026-12-19");
    expect(todayIn("America/Cayenne", soir)).toBe("2026-12-18");
  });

  it("bascule à minuit heure locale", () => {
    // Minuit à Cayenne = 03 h UTC
    expect(todayIn("America/Cayenne", new Date("2026-12-19T02:59:59Z"))).toBe(
      "2026-12-18",
    );
    expect(todayIn("America/Cayenne", new Date("2026-12-19T03:00:00Z"))).toBe(
      "2026-12-19",
    );
  });

  it("suit le changement d'heure en Europe", () => {
    // Été : Paris = UTC+2, donc 22 h 30 UTC = 00 h 30 le lendemain
    expect(todayIn("Europe/Paris", new Date("2026-07-01T22:30:00Z"))).toBe(
      "2026-07-02",
    );
    // Hiver : Paris = UTC+1, donc 22 h 30 UTC = 23 h 30 le même jour
    expect(todayIn("Europe/Paris", new Date("2026-01-01T22:30:00Z"))).toBe(
      "2026-01-01",
    );
  });

  it("garde le format YYYY-MM-DD avec les zéros", () => {
    expect(todayIn("UTC", new Date("2026-01-05T12:00:00Z"))).toBe("2026-01-05");
  });
});

describe("isValidTimezone", () => {
  it("accepte un fuseau IANA", () => {
    expect(isValidTimezone("America/Cayenne")).toBe(true);
  });

  it("accepte UTC et les autres fuseaux courants", () => {
    expect(isValidTimezone("UTC")).toBe(true);
    expect(isValidTimezone("Europe/Paris")).toBe(true);
    expect(isValidTimezone("Asia/Tokyo")).toBe(true);
  });

  it("refuse une valeur inventée", () => {
    expect(isValidTimezone("Mars/Olympus")).toBe(false);
  });

  it("refuse une chaîne vide ou un décalage brut", () => {
    expect(isValidTimezone("")).toBe(false);
    expect(isValidTimezone("UTC-3")).toBe(false);
  });
});
