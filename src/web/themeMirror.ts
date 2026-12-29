import type { SkinId } from '../theme/skin';

/** What a browser remembers about the theme, readable before any of the app has loaded. */
export type ThemeMirror<Preference extends string = string, Id extends string = string> = {
  preference: Preference;
  themeId?: Id;
  skinId?: SkinId;
  variables?: Record<string, string>;
  plated?: boolean | null;
  background?: boolean | null;
};

export type ThemeMirrorOptions<Preference extends string, Id extends string> = {
  storageKey: string;
  /** What is shown while nothing is stored, and what the first change starts from. */
  newVisitor: ThemeMirror<Preference, Id>;
  variablesFor: (themeId: Id) => Record<string, string> | undefined;
};

/** A `localStorage` store for the theme preference, shaped for `useSyncExternalStore`. */
export function createThemeMirror<Preference extends string, Id extends string>({
  storageKey,
  newVisitor,
  variablesFor,
}: ThemeMirrorOptions<Preference, Id>) {
  type Mirror = ThemeMirror<Preference, Id>;

  const listeners = new Set<() => void>();

  function storage(): Storage | null {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage;
    } catch {
      // Safari in private mode throws on the property access itself.
      return null;
    }
  }

  function read(): Mirror | null {
    const raw = storage()?.getItem(storageKey);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as Mirror;
      return parsed?.preference ? parsed : null;
    } catch {
      return null;
    }
  }

  let snapshot = read();

  function commit(next: Mirror): void {
    snapshot = next;

    try {
      storage()?.setItem(storageKey, JSON.stringify(next));
    } catch {}

    listeners.forEach((listener) => listener());
  }

  const shown = (): Mirror => snapshot ?? newVisitor;

  return {
    subscribe(listener: () => void): () => void {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
    get: (): Mirror | null => snapshot,
    getServer: (): null => null,
    setPreference(preference: Preference): void {
      commit({ ...shown(), preference });
    },
    setPlated(plated: boolean): void {
      commit({ ...shown(), plated });
    },
    setBackground(background: boolean): void {
      commit({ ...shown(), background });
    },
    record(
      preference: Preference,
      themeId: Id,
      skinId?: SkinId,
      plated: boolean | null = null,
      background: boolean | null = null
    ): void {
      if (
        snapshot?.preference === preference &&
        snapshot?.themeId === themeId &&
        snapshot?.skinId === skinId &&
        (snapshot?.plated ?? null) === plated &&
        (snapshot?.background ?? null) === background
      ) {
        return;
      }

      const variables = variablesFor(themeId);
      if (!variables) {
        return;
      }

      commit({ preference, themeId, skinId, variables, plated, background });
    },
  };
}
