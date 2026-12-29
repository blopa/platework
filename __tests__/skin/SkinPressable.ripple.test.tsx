import { SkinPressable } from '../../src/skin/SkinBox';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const mockPressableProps: Record<string, unknown>[] = [];

jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  const { createElement, forwardRef } = jest.requireActual('react');
  return {
    ...actual,
    Pressable: forwardRef((props: Record<string, unknown>, ref: unknown) => {
      mockPressableProps.push(props);
      return createElement(actual.Pressable, { ...props, ref });
    }),
  };
});

describe('SkinPressable ripple props', () => {
  beforeEach(() => {
    mockPressableProps.length = 0;
  });

  it('strips the ripple props from the outer Pressable on the plated skin', () => {
    renderWithTheme(
      createTheme('kinetic-retro'),
      <SkinPressable
        android_ripple={{ color: 'red' }}
        unstable_pressDelay={130}
        onPress={jest.fn()}
      >
        Tap
      </SkinPressable>
    );

    const outer = mockPressableProps[0];
    expect(outer.android_ripple).toBeUndefined();
    expect(outer.unstable_pressDelay).toBeUndefined();
  });
});
