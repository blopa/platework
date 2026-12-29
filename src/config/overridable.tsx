import type { ComponentType } from 'react';

import type { OverrideName } from './types';
import { useThemeConfig } from './useThemeConfig';

/** Lets a host app replace a component, or a slot of one, through `ThemeConfig.overrides`. */
export function overridable<P extends object>(name: OverrideName, Base: ComponentType<P>) {
  function Overridable(props: P) {
    const { overrides, defaultProps } = useThemeConfig();
    const Component = (overrides?.[name] ?? Base) as ComponentType<any>;

    return <Component {...defaultProps?.[name]} {...props} />;
  }

  Overridable.displayName = name;

  return Overridable;
}
