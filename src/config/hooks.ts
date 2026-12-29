import { useMemo } from 'react';

import { DEFAULT_HAPTICS, DEFAULT_LABELS, DEFAULT_NUMBER_FORMAT } from './defaults';
import type { ThemeHaptics, ThemeLabels, ThemeNumberFormat } from './types';
import { useThemeConfig } from './useThemeConfig';

export function useLabels(): ThemeLabels {
  const { labels } = useThemeConfig();

  return useMemo(() => (labels ? { ...DEFAULT_LABELS, ...labels } : DEFAULT_LABELS), [labels]);
}

export function useHaptics(): ThemeHaptics {
  const { haptics } = useThemeConfig();

  return useMemo(() => (haptics ? { ...DEFAULT_HAPTICS, ...haptics } : DEFAULT_HAPTICS), [haptics]);
}

export function useNumberFormat(): ThemeNumberFormat {
  return useThemeConfig().numberFormat ?? DEFAULT_NUMBER_FORMAT;
}
