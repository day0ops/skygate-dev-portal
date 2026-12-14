import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ColorSchemeContextProvider,
  getInitialColorScheme,
  useColorScheme,
} from "./ColorSchemeContext";

const STORAGE_KEY = "skygate-portal-color-scheme";

function Probe() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  return <button onClick={toggleColorScheme}>{colorScheme}</button>;
}

const renderProbe = () =>
  render(
    <ColorSchemeContextProvider>
      <Probe />
    </ColorSchemeContextProvider>
  );

/** Makes `prefers-color-scheme` report the given system preference. */
function preferSystemScheme(scheme: "light" | "dark") {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) =>
      ({ matches: query === `(prefers-color-scheme: ${scheme})` }) as MediaQueryList
  );
}

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("getInitialColorScheme", () => {
  it("prefers the stored choice over the system preference", () => {
    preferSystemScheme("light");
    localStorage.setItem(STORAGE_KEY, "dark");

    expect(getInitialColorScheme()).toBe("dark");
  });

  it("follows the system preference when nothing is stored", () => {
    preferSystemScheme("light");

    expect(getInitialColorScheme()).toBe("light");
  });

  it("defaults to dark, like the dashboard", () => {
    preferSystemScheme("dark");

    expect(getInitialColorScheme()).toBe("dark");
  });

  it("ignores a stored value it does not recognise", () => {
    preferSystemScheme("light");
    localStorage.setItem(STORAGE_KEY, "sepia");

    expect(getInitialColorScheme()).toBe("light");
  });
});

describe("ColorSchemeContextProvider", () => {
  it("mirrors the scheme to the document without persisting it", () => {
    preferSystemScheme("light");
    renderProbe();

    expect(document.documentElement.dataset.theme).toBe("light");
    // Only an explicit choice is stored, so the portal keeps following the system until then.
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("flips, mirrors and persists the scheme on toggle", () => {
    preferSystemScheme("dark");
    renderProbe();

    act(() => screen.getByRole("button").click());

    expect(screen.getByRole("button").textContent).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(STORAGE_KEY)).toBe("light");
  });
});
