import { render } from '@testing-library/react';
import { View } from 'react-native';

import { ThemeProvider } from '../../src/provider/ThemeProvider';
import { themeCssVariables } from '../../theme/tokens';

const background = (themeId: string) =>
  (themeCssVariables[themeId] as Record<string, string>)['--c-bg-primary'];
const onPage = () => document.documentElement.style.getPropertyValue('--c-bg-primary');
const onViewOf = (element: HTMLElement) =>
  element.parentElement!.style.getPropertyValue('--c-bg-primary');

beforeEach(() => document.documentElement.removeAttribute('style'));

describe('ThemeProvider on web', () => {
  it('paints the outermost theme on the page, not on its own View', () => {
    const { getByTestId } = render(
      <ThemeProvider themeId="kinetic-volt">
        <View testID="child" />
      </ThemeProvider>
    );

    expect(onPage()).toBe(background('kinetic-volt'));
    expect(onViewOf(getByTestId('child'))).toBe('');
    expect(document.documentElement.getAttribute('data-theme-id')).toBe('kinetic-volt');
    expect(document.documentElement.getAttribute('data-skin')).toBe('plated');
    expect(document.documentElement.getAttribute('data-background')).toBe('on');
  });

  it('repaints the page when the theme changes', () => {
    const { rerender } = render(<ThemeProvider themeId="kinetic-volt">{null}</ThemeProvider>);

    rerender(
      <ThemeProvider themeId="kinetic-light" isPlated={false}>
        {null}
      </ThemeProvider>
    );

    expect(onPage()).toBe(background('kinetic-light'));
    expect(document.documentElement.getAttribute('data-skin')).toBe('flat');
  });

  it.each([
    ['a provider inside another', false],
    ['a scoped provider', true],
  ])('keeps %s to its own View', (_case, scoped) => {
    const inner = (
      <ThemeProvider themeId="kinetic-light" scoped={scoped}>
        <View testID="child" />
      </ThemeProvider>
    );
    const { getByTestId } = render(
      scoped ? inner : <ThemeProvider themeId="kinetic-volt">{inner}</ThemeProvider>
    );

    expect(onViewOf(getByTestId('child'))).toBe(background('kinetic-light'));
    expect(onPage()).toBe(scoped ? '' : background('kinetic-volt'));
  });
});
