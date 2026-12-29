import { fireEvent, screen } from '@testing-library/react';

import { NavBarItem, type NavBarItemProps } from '../../src/components/NavBarItem';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

const Icon = ({ color, size }: { color: string; size: number }) => (
  <span data-testid="icon" data-size={size} style={{ color }} />
);

describe('NavBarItem', () => {
  it('draws the selected chip with its plate, taps once with one haptic', () => {
    const onPress = jest.fn();
    const selection = jest.fn();
    renderWithTheme(retro, <NavBarItem icon={Icon} label="Home" active onPress={onPress} />, {
      haptics: { selection },
    });

    const face = screen.getByText('Home').parentElement as HTMLElement;
    expect(face.style.borderTopWidth).toBe(`${retro.skin.outline.regular}px`);
    expect((face.parentElement?.parentElement as HTMLElement).style.paddingRight).toBe(
      `${retro.skin.plateOffset.sm}px`
    );
    expect(screen.getByTestId('icon').dataset.size).toBe(String(retro.iconSize.md));
    fireEvent.click(screen.getByRole('button', { name: 'Home' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(selection).toHaveBeenCalledTimes(1);
  });

  it('reserves the plate and no side border when idle, and is named by its label override', () => {
    renderWithTheme(
      retro,
      <NavBarItem
        icon={Icon}
        label="Food"
        accessibilityLabel="Food, ready"
        active={false}
        badge
        onPress={jest.fn()}
      />
    );

    const face = screen.getByText('Food').parentElement as HTMLElement;
    expect(face.style.borderLeftWidth).toBe('0px');
    expect((face.parentElement as HTMLElement).style.paddingBottom).toBe(
      `${retro.skin.plateOffset.sm}px`
    );
    expect(screen.getByRole('button', { name: 'Food, ready' })).toBeTruthy();
  });

  it('gives an override the props, with the haptic on its press', () => {
    const onPress = jest.fn();
    const selection = jest.fn();
    renderWithTheme(retro, <NavBarItem icon={Icon} label="Home" active badge onPress={onPress} />, {
      haptics: { selection },
      overrides: {
        NavBarItem: (props: NavBarItemProps) => (
          <button onClick={props.onPress}>{`${props.label} ${props.active} ${props.badge}`}</button>
        ),
      },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Home true true' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(selection).toHaveBeenCalledTimes(1);
  });
});
