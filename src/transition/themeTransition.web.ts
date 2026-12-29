export const THEME_TRANSITION_FADE_MS = 320;
export const THEME_TRANSITION_FALLBACK_MS = 1500;

const TRANSITION_CLASS = 'theme-transitioning';
const STYLE_ID = 'platework-theme-transition';

let clearTimer: ReturnType<typeof setTimeout> | null = null;

export type ThemeTransitionHost = {
  depth: number;
  capture: () => Promise<void>;
  reveal: () => void;
};

export function registerThemeTransitionHost(_host: ThemeTransitionHost): () => void {
  return () => {};
}

export function revealThemeTransition(): void {}

function ensureTransitionStyle(): void {
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
html.${TRANSITION_CLASS},
html.${TRANSITION_CLASS} *,
html.${TRANSITION_CLASS} *::before,
html.${TRANSITION_CLASS} *::after {
  transition:
    background-color ${THEME_TRANSITION_FADE_MS}ms ease,
    border-color ${THEME_TRANSITION_FADE_MS}ms ease,
    color ${THEME_TRANSITION_FADE_MS}ms ease,
    fill ${THEME_TRANSITION_FADE_MS}ms ease,
    stroke ${THEME_TRANSITION_FADE_MS}ms ease !important;
}

@media (prefers-reduced-motion: reduce) {
  html.${TRANSITION_CLASS},
  html.${TRANSITION_CLASS} *,
  html.${TRANSITION_CLASS} *::before,
  html.${TRANSITION_CLASS} *::after {
    transition: none !important;
  }
}
`;
  document.head.appendChild(style);
}

export async function changeThemeAnimated(apply: () => Promise<void>): Promise<void> {
  if (typeof document === 'undefined') {
    await apply();
    return;
  }

  ensureTransitionStyle();

  const root = document.documentElement;
  if (clearTimer !== null) {
    clearTimeout(clearTimer);
  }

  root.classList.add(TRANSITION_CLASS);
  clearTimer = setTimeout(() => {
    root.classList.remove(TRANSITION_CLASS);
    clearTimer = null;
  }, THEME_TRANSITION_FADE_MS + 80);

  await apply();
}
