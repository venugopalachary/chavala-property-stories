// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { EDITION_KEY, setEdition } from "@/hooks/use-edition";

describe("edition selector", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "dark";
  });

  it("switches to the light edition and remembers it", () => {
    setEdition("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(EDITION_KEY)).toBe("light");
  });

  it("switches back to the black edition and remembers it", () => {
    setEdition("light");
    setEdition("black");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(EDITION_KEY)).toBe("black");
  });
});
