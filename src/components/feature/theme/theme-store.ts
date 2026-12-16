import { AGENT_MODE } from '@/lib/agent-mode';

import {
  THEME_ANIMATION_SETTINGS_DEFAULT,
  THEME_APPEARANCE_DEFAULT,
  THEME_FONT_SIZE_DEFAULT,
  THEME_KEY,
  THEME_KEY_ANIMATION,
  THEME_KEY_APPEARANCE,
  THEME_KEY_COLOR,
  THEME_KEY_CONTAINER_WIDTH,
  THEME_KEY_FONT_SIZE,
  THEME_KEY_RADIUS
} from './theme-constants';
import {
  getThemeDefinition,
  getThemeOption,
  parseThemeAnimationsEnabled,
  parseThemeAppearance,
  parseThemeColor,
  parseThemeContainerWidth,
  parseThemeFontSize,
  parseThemeRadius,
  THEME_DEFINITION_DEFAULT
} from './theme-definitions';

import type {
  ThemeActions,
  ThemeAnimationSettings,
  ThemeAppearance,
  ThemeColor,
  ThemeContainerWidth,
  ThemeFontSize,
  ThemeOption,
  ThemeRadius,
  ThemeState
} from './theme-types';

/**
 * The theme settings live here, outside React. A setter writes the `data-theme-*` attribute on
 * <html> in the same call, so CSS restyles the page in the same frame, then notifies the few
 * components that display that setting. The page tree never re-renders because a setting changed.
 * Client-only: imported by client components, never by server code.
 */

const INITIAL_STATE: ThemeState = {
  theme: getThemeOption(THEME_DEFINITION_DEFAULT.id),
  themeColor: THEME_DEFINITION_DEFAULT.defaults.color,
  themeFontSize: THEME_FONT_SIZE_DEFAULT,
  themeAppearance: THEME_APPEARANCE_DEFAULT,
  themeAnimationSettings: {
    ...THEME_ANIMATION_SETTINGS_DEFAULT,
    isEnabled:
      !AGENT_MODE && THEME_DEFINITION_DEFAULT.defaults.animationsEnabled
  },
  themeRadius: THEME_DEFINITION_DEFAULT.defaults.radius,
  themeContainerWidth: THEME_DEFINITION_DEFAULT.defaults.containerWidth,
  isInitialized: false
};

let state: ThemeState = INITIAL_STATE;
const listeners = new Set<() => void>();

export const getThemeState = () => state;
export const getThemeServerState = () => INITIAL_STATE;

export const subscribeToTheme = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

function update(patch: Partial<ThemeState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

// Storage can throw (private windows, blocked site data). A setting then still applies for the
// session and the theme defaults return on the next load.
function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Ignore: see above.
  }
}

const html = () => document.documentElement;

function setClass(prefix: string, value: string) {
  const element = html();
  element.classList.forEach((className) => {
    if (className.startsWith(prefix)) element.classList.remove(className);
  });
  element.classList.add(`${prefix}${value}`);
}

function applyAppearance(appearance: ThemeAppearance) {
  const resolved =
    appearance === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : appearance;

  setClass('theme-appearance-', resolved);
  html().dataset.themeAppearance = appearance;
}

function applyTheme(option: ThemeOption) {
  setClass('theme-style-', option.key);
  html().dataset.theme = option.key;
}

function applyColor(color: ThemeColor) {
  setClass('theme-color-', color);
  html().dataset.themeColor = color;
}

function applyFontSize(fontSize: ThemeFontSize) {
  setClass('theme-font-size-', fontSize);
  html().style.fontSize =
    fontSize === 'sm' ? '90%' : fontSize === 'lg' ? '110%' : '100%';
  html().dataset.themeFontSize = fontSize;
}

function applyAnimations(isEnabled: boolean) {
  html().dataset.themeAnimations = isEnabled ? 'on' : 'off';
}

function applyRadius(radius: ThemeRadius) {
  html().dataset.themeRadius = radius;
}

function applyContainerWidth(width: ThemeContainerWidth) {
  html().dataset.themeContainerWidth = width;
}

function setThemeColor(themeColor: ThemeColor) {
  applyColor(themeColor);
  writeStorage(THEME_KEY_COLOR, themeColor);
  update({ themeColor });
}

/** Selecting a theme applies that theme's defaults. Appearance and font size stay. */
function setTheme(option: ThemeOption) {
  const { defaults } = getThemeDefinition(option.key);
  const theme = getThemeOption(option.key);
  const animationsEnabled = !AGENT_MODE && defaults.animationsEnabled;
  const themeAnimationSettings: ThemeAnimationSettings = {
    ...THEME_ANIMATION_SETTINGS_DEFAULT,
    isEnabled: animationsEnabled
  };

  applyTheme(theme);
  applyColor(defaults.color);
  applyAnimations(animationsEnabled);
  applyRadius(defaults.radius);
  applyContainerWidth(defaults.containerWidth);

  writeStorage(THEME_KEY, theme.key);
  writeStorage(THEME_KEY_COLOR, defaults.color);
  if (!AGENT_MODE)
    writeStorage(THEME_KEY_ANIMATION, String(defaults.animationsEnabled));
  writeStorage(THEME_KEY_RADIUS, defaults.radius);
  writeStorage(THEME_KEY_CONTAINER_WIDTH, defaults.containerWidth);

  update({
    theme,
    themeColor: defaults.color,
    themeAnimationSettings,
    themeRadius: defaults.radius,
    themeContainerWidth: defaults.containerWidth
  });
}

/** One stable object: calling a setter never causes a render by itself. */
export const themeActions: ThemeActions = {
  setTheme,
  setThemeColor
};

/** Restore the saved settings once after hydration. Invalid values fall back to the theme's defaults. */
export function initThemeStore() {
  const theme = getThemeOption(readStorage(THEME_KEY));
  const { defaults } = getThemeDefinition(theme.key);

  const themeColor = parseThemeColor(
    readStorage(THEME_KEY_COLOR),
    defaults.color
  );
  const themeFontSize = parseThemeFontSize(
    readStorage(THEME_KEY_FONT_SIZE),
    THEME_FONT_SIZE_DEFAULT
  );
  const themeAppearance = parseThemeAppearance(
    readStorage(THEME_KEY_APPEARANCE),
    THEME_APPEARANCE_DEFAULT
  );
  const themeRadius = parseThemeRadius(
    readStorage(THEME_KEY_RADIUS),
    defaults.radius
  );
  const themeContainerWidth = parseThemeContainerWidth(
    readStorage(THEME_KEY_CONTAINER_WIDTH),
    defaults.containerWidth
  );
  const themeAnimationSettings: ThemeAnimationSettings = {
    ...THEME_ANIMATION_SETTINGS_DEFAULT,
    isEnabled:
      !AGENT_MODE &&
      parseThemeAnimationsEnabled(
        readStorage(THEME_KEY_ANIMATION),
        defaults.animationsEnabled
      )
  };

  applyTheme(theme);
  applyColor(themeColor);
  applyFontSize(themeFontSize);
  applyAppearance(themeAppearance);
  applyAnimations(themeAnimationSettings.isEnabled);
  applyRadius(themeRadius);
  applyContainerWidth(themeContainerWidth);

  update({
    theme,
    themeColor,
    themeFontSize,
    themeAppearance,
    themeAnimationSettings,
    themeRadius,
    themeContainerWidth,
    isInitialized: true
  });
}

/** Re-resolve `system` appearance when the OS preference changes. */
export function resolveSystemAppearance() {
  applyAppearance('system');
}
