import { describe, expect, it } from 'vitest';

import { THEME_OPTIONS } from './theme-constants';
import {
  getThemeDefinition,
  parseThemeAnimationsEnabled,
  parseThemeColor,
  parseThemeContainerWidth,
  parseThemeRadius,
  THEME_DEFINITIONS
} from './theme-definitions';

describe('theme registry', () => {
  it('offers exactly one theme', () => {
    expect(THEME_DEFINITIONS.map((definition) => definition.id)).toEqual([
      'default'
    ]);
  });

  it('keeps the current look as the default theme', () => {
    expect(getThemeDefinition('default').defaults).toEqual({
      color: 'blue',
      animationsEnabled: true,
      radius: 'md',
      containerWidth: 'default'
    });
  });

  it('falls back to the default theme for unknown ids', () => {
    expect(getThemeDefinition('crazy-color').id).toBe('default');
    expect(getThemeDefinition(null).id).toBe('default');
    expect(getThemeDefinition(undefined).id).toBe('default');
  });
});

describe('theme options', () => {
  it('follow the registry, so a new theme needs no other list', () => {
    expect(THEME_OPTIONS.map((option) => option.key)).toEqual(
      THEME_DEFINITIONS.map((definition) => definition.id)
    );
    expect(THEME_OPTIONS.map((option) => option.value)).toEqual(['Default']);
  });
});

describe('validators', () => {
  it('falls back for invalid values', () => {
    expect(parseThemeRadius('huge', 'md')).toBe('md');
    expect(parseThemeContainerWidth(null, 'default')).toBe('default');
    expect(parseThemeColor('pink', 'blue')).toBe('blue');
    // The neutral accent was removed; a saved one falls back.
    expect(parseThemeColor('foreground', 'blue')).toBe('blue');
    expect(parseThemeAnimationsEnabled('maybe', true)).toBe(true);
  });

  it('accepts valid values', () => {
    expect(parseThemeRadius('none', 'md')).toBe('none');
    expect(parseThemeContainerWidth('full', 'default')).toBe('full');
    expect(parseThemeColor('violett', 'blue')).toBe('violett');
    expect(parseThemeAnimationsEnabled('false', true)).toBe(false);
  });

  it('maps the legacy primary accent to violett', () => {
    expect(parseThemeColor('primary', 'blue')).toBe('violett');
  });
});
