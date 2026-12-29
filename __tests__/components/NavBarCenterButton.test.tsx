import { fireEvent, screen } from '@testing-library/react';

import {
  centerButtonDiameter,
  NavBarCenterButton,
  type NavBarCenterButtonProps,
} from '../../src/components/NavBarCenterButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('react-native', () => {
  const native = jest.requireActual('react-native-web');
  const React = require('react');
  const Component = native.Pressable;

  return {
    ...native,
    View: ({ pointerEvents, ...props }: any) =>
      pointerEvents === 'box-only'
        ? React['createElement']('div', { 'data-pointer-events': pointerEvents }, props.children)
        : React['createElement'](native.View, { ...props, pointerEvents }),
    Pressable: ({ accessibilityState, ...props }: any) =>
      React['createElement'](
        'div',
        { 'data-disabled': accessibilityState?.disabled },
        React['createElement'](Component, props)
      ),
  };
});

const retro = createTheme('kinetic-retro');
const Icon = ({ color }: { color: string }) => <span data-testid="icon" style={{ color }} />;

describe('NavBarCenterButton', () => {
  it('draws the coin and keeps the button action and disabled state', () => {
    const onPress = jest.fn();
    renderWithTheme(
      retro,
      <NavBarCenterButton
        icon={Icon as never}
        accessibilityLabel="Camera"
        active={false}
        unavailable
        onPress={onPress}
      />
    );

    const button = screen.getByRole('button', { name: 'Camera' });
    expect(button.parentElement?.getAttribute('data-disabled')).toBe('true');
    const face = screen.getByTestId('icon').parentElement as HTMLElement;
    expect(face.style.borderTopWidth).toBe(`${retro.skin.outline.strong}px`);
    expect(screen.getByTestId('icon').closest('[data-pointer-events="box-only"]')).toBeTruthy();
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shrinks on a narrow screen', () => {
    expect(centerButtonDiameter(320)).toBe(64);
    expect(centerButtonDiameter(390)).toBe(80);
  });

  it('gives an override the props', () => {
    renderWithTheme(
      retro,
      <NavBarCenterButton icon={Icon as never} accessibilityLabel="Camera" active />,
      {
        overrides: {
          NavBarCenterButton: (props: NavBarCenterButtonProps) => (
            <span>{`${props.accessibilityLabel} ${props.active}`}</span>
          ),
        },
      }
    );

    expect(screen.getByText('Camera true')).toBeTruthy();
  });
});
