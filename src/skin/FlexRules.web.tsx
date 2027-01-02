import type { ReactNode } from 'react';

type FlexRulesProps = { mode: 'strict' | 'compatibility'; children: ReactNode };

// A browser already lays out as "strict" does. Importing `experimental_LayoutConformance` by name,
// as the native file does, stops a strict bundler such as Vite's dev server.
export function FlexRules({ children }: FlexRulesProps) {
  return <>{children}</>;
}
