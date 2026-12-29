import { fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { PlatedKey } from '../../src/skin/PlatedKey';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const theme = createTheme('kinetic-retro');

function renderKey(props: { disabled?: boolean; busy?: boolean; keepsLookWhenDisabled?: boolean }) {
  const onPress = jest.fn();
  const { container } = renderWithTheme(
    theme,
    <PlatedKey face={40} tone="primary" accessibilityLabel="Send" onPress={onPress} {...props}>
      {(ink) => <Text testID="ink">{ink}</Text>}
    </PlatedKey>
  );

  return { onPress, markup: container.innerHTML, ink: screen.getByTestId('ink').textContent };
}

describe('PlatedKey', () => {
  it('draws a disabled key dashed, in faded ink', () => {
    const { onPress, markup, ink } = renderKey({ disabled: true });

    fireEvent.click(screen.getByLabelText('Send'));

    expect(onPress).not.toHaveBeenCalled();
    expect(markup).toContain('dashed');
    expect(ink).toBe(theme.colors.text.primary30);
  });

  it('keeps the normal look when busy even if also disabled, and ignores presses', () => {
    const { onPress, markup, ink } = renderKey({ disabled: true, busy: true });

    fireEvent.click(screen.getByLabelText('Send'));

    expect(onPress).not.toHaveBeenCalled();
    expect(markup).not.toContain('dashed');
    expect(ink).not.toBe(theme.colors.text.primary30);
  });

  it('keeps its look when a disabled key asks to, without saying it is busy', () => {
    const { onPress, markup, ink } = renderKey({ disabled: true, keepsLookWhenDisabled: true });

    fireEvent.click(screen.getByLabelText('Send'));

    expect(onPress).not.toHaveBeenCalled();
    expect(markup).not.toContain('dashed');
    expect(markup).not.toContain('aria-busy');
    expect(markup).toContain('aria-disabled');
    expect(ink).not.toBe(theme.colors.text.primary30);
  });

  it('keeps its look while busy and ignores presses', () => {
    const { onPress, markup, ink } = renderKey({ busy: true });

    fireEvent.click(screen.getByLabelText('Send'));

    expect(onPress).not.toHaveBeenCalled();
    expect(markup).not.toContain('dashed');
    expect(ink).not.toBe(theme.colors.text.primary30);
  });
});
