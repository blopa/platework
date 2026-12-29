import { screen } from '@testing-library/react';
import { Text } from 'react-native';

import { NavBar, type NavBarFrameProps } from '../../src/components/NavBar';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('NavBar', () => {
  it('takes its own room with the strong rule and the bottom inset', () => {
    const { container } = renderWithTheme(
      retro,
      <NavBar bottomInset={20}>
        <Text>Item</Text>
      </NavBar>
    );

    const box = container.firstElementChild as HTMLElement;
    expect(box.style.borderTopWidth).toBe(`${retro.skin.outline.strong}px`);
    expect(box.style.paddingBottom).toBe('20px');
    expect(box.style.display).not.toBe('none');
    expect(box.getAttribute('class') ?? '').not.toContain('absolute');
  });

  it('hides while staying mounted', () => {
    const { container } = renderWithTheme(
      retro,
      <NavBar bottomInset={0} visible={false}>
        <Text>Item</Text>
      </NavBar>
    );

    expect((container.firstElementChild as HTMLElement).style.display).toBe('none');
    expect(screen.getByText('Item')).toBeTruthy();
  });

  it('gives an override the frame props', () => {
    renderWithTheme(
      retro,
      <NavBar bottomInset={8}>
        <Text>Item</Text>
      </NavBar>,
      {
        overrides: {
          'NavBar.Frame': ({ bottomInset, visible, children }: NavBarFrameProps) => (
            <section aria-label={`${bottomInset} ${visible}`}>{children}</section>
          ),
        },
      }
    );

    expect(screen.getByLabelText('8 true').textContent).toBe('Item');
  });
});
