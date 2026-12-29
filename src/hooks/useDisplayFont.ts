import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { TextStyle } from 'react-native';

import type { FontErrorHandler, FontLoader } from '../config/types';
import { useThemeConfig } from '../config/useThemeConfig';
import { loadDeclaredFontFace } from '../utils/declaredFontFace';
import { useTheme } from './useTheme';

const NO_FONT: TextStyle = {};
const SYSTEM_FALLBACK: TextStyle = { fontStyle: 'italic', fontWeight: '700' };

const listeners = new Set<() => void>();
const requested = new Set<string>();
const declaredReady = new Set<string>();

function isReady(family: string, loader: FontLoader | undefined): boolean {
  return declaredReady.has(family) || Boolean(loader?.isLoaded(family));
}

function load(family: string, loader: FontLoader | undefined): Promise<unknown> | null {
  const declared = loadDeclaredFontFace(family);
  if (declared) {
    return declared.then(() => {
      declaredReady.add(family);
    });
  }

  return loader ? loader.load(family) : null;
}

const warn: FontErrorHandler = (error, family) =>
  console.warn(`[platework] Could not load ${family}`, error);

function requestFont(
  family: string,
  loader: FontLoader | undefined,
  onError: FontErrorHandler = warn
) {
  if (requested.has(family) || isReady(family, loader)) {
    return;
  }

  const loading = load(family, loader);
  if (!loading) {
    return;
  }

  requested.add(family);
  loading
    .then(() => listeners.forEach((listener) => listener()))
    .catch((error: unknown) => onError(error, family))
    .finally(() => requested.delete(family));
}

/**
 * The skin's display face. The web uses a `@font-face` the page declares; native
 * apps pass `fontLoader` (see `platework/expo`), else the system face is used.
 */
export function useDisplayFont(): TextStyle {
  const { skin } = useTheme();
  const { fontLoader, onFontError } = useThemeConfig();
  const family = skin.displayFont?.family ?? null;

  const subscribe = useCallback(
    (listener: () => void) => {
      listeners.add(listener);
      if (family) {
        requestFont(family, fontLoader, onFontError);
      }

      return () => {
        listeners.delete(listener);
      };
    },
    [family, fontLoader, onFontError]
  );
  const ready = useSyncExternalStore(
    subscribe,
    () => (family ? isReady(family, fontLoader) : false),
    () => false
  );

  return useMemo(() => {
    if (!family) {
      return NO_FONT;
    }

    return ready ? { fontFamily: family, fontStyle: 'normal' } : SYSTEM_FALLBACK;
  }, [family, ready]);
}
