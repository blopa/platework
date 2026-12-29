import type { ReactNode } from 'react';

// Skia cannot load in the web bundle, and the web transition is a CSS class (src/transition/themeTransition.web.ts).
export function ThemeTransitionHost({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
