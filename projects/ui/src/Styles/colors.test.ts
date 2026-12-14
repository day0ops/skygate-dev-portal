import Color from "color";
import { describe, expect, it } from "vitest";
import { colors, darkColors } from "./colors";

const AA = 4.5;

describe.each([
  ["dark", darkColors],
  ["light", colors],
])("%s theme text contrast", (_name, theme) => {
  const textColors = {
    defaultText: theme.defaultText,
    textMuted: theme.textMuted,
    textAirborne: theme.textAirborne,
    textAmber: theme.textAmber,
    textLanded: theme.textLanded,
    textCancelled: theme.textCancelled,
    primary: theme.primary,
    getAction: theme.getAction,
    queryAction: theme.queryAction,
    postAction: theme.postAction,
    putAction: theme.putAction,
    patchAction: theme.patchAction,
    deleteAction: theme.deleteAction,
    defaultAction: theme.defaultAction,
    eventAction: theme.eventAction,
  };

  it.each(Object.entries(textColors))(
    "%s meets WCAG AA on the page and on a panel",
    (_key, color) => {
      expect(Color(color).contrast(Color(theme.ocean))).toBeGreaterThanOrEqual(AA);
      expect(Color(color).contrast(Color(theme.surface))).toBeGreaterThanOrEqual(AA);
    }
  );

  it.each(Object.entries(textColors))(
    "%s meets WCAG AA on its own pill tint",
    (_key, color) => {
      // pillCSS paints a 10% tint of the text color over the panel surface.
      const pill = Color(theme.surface).mix(Color(color), 0.1);
      expect(Color(color).contrast(pill)).toBeGreaterThanOrEqual(AA);
    }
  );

  it("keeps text on filled status buttons legible", () => {
    for (const fill of [
      theme.statusAirborne,
      theme.statusAmber,
      theme.statusLanded,
      theme.statusCancelled,
    ]) {
      expect(Color(theme.onStatus).contrast(Color(fill))).toBeGreaterThanOrEqual(AA);
    }
  });
});
