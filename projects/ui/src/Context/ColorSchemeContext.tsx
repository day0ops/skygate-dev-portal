import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useState,
} from "react";

export type ColorScheme = "light" | "dark";

// Keep in sync with the inline theme script in index.html.
const STORAGE_KEY = "skygate-portal-color-scheme";

/**
 * The color scheme to start with: the stored choice, then the system preference, then dark.
 * @returns the scheme the inline script in index.html has already applied to `<html>`
 */
export function getInitialColorScheme(): ColorScheme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be blocked (privacy modes); fall through to the system preference.
  }
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

interface ColorSchemeContextValue {
  colorScheme: ColorScheme;
  toggleColorScheme: () => void;
}

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(
  null
);

/**
 * Tracks the active color scheme and mirrors it to `<html data-theme>`. Only an explicit
 * toggle is persisted, so until then the portal keeps following the system preference.
 * @param children the tree that reads the scheme through `useColorScheme`
 */
export function ColorSchemeContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(
    getInitialColorScheme
  );

  // index.html sets the initial theme before the bundle loads; this keeps it in sync after toggles.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = colorScheme;
  }, [colorScheme]);

  const toggleColorScheme = useCallback(() => {
    const next = colorScheme === "dark" ? "light" : "dark";
    setColorScheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persistence is best effort; the in-memory scheme still applies.
    }
  }, [colorScheme]);

  return (
    <ColorSchemeContext.Provider value={{ colorScheme, toggleColorScheme }}>
      {children}
    </ColorSchemeContext.Provider>
  );
}

/**
 * Reads the active color scheme.
 * @returns the scheme and a `toggleColorScheme` that flips and persists it
 */
export function useColorScheme(): ColorSchemeContextValue {
  const context = useContext(ColorSchemeContext);
  if (!context) {
    throw new Error(
      "useColorScheme must be used within a ColorSchemeContextProvider"
    );
  }
  return context;
}
