import { fireEvent, screen } from '@testing-library/react';
import { Text, View } from 'react-native';

import { FlatCalendarDayFace } from '../../src/flat/FlatCalendarDayFace';
import { FlatDialogHeaderCloseKey } from '../../src/flat/FlatDialogHeader';
import { FlatOptionsSelectorRow } from '../../src/flat/FlatOptionsSelectorRow';
import { FLAT_OVERRIDES } from '../../src/flat/flatOverrides';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const flat = createTheme('kinetic-depth', { isPlated: false });
const config = { overrides: FLAT_OVERRIDES };

describe('flat pieces', () => {
  it('presses the close key only while enabled', () => {
    const onPress = jest.fn();
    const { rerender } = renderWithTheme(
      flat,
      <FlatDialogHeaderCloseKey onPress={onPress} disabled />,
      config
    );

    fireEvent.click(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();

    rerender(<FlatDialogHeaderCloseKey onPress={onPress} disabled={false} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('draws a selector row as a radio that says whether it is checked', () => {
    renderWithTheme(
      flat,
      <FlatOptionsSelectorRow
        option={{
          id: 'a',
          label: 'A',
          description: 'B',
          icon: () => null,
          iconBgColor: flat.colors.accent.primary,
          iconColor: flat.colors.text.onAccent,
        }}
        index={0}
        selected
        showTile
        onPress={jest.fn()}
      />,
      config
    );

    expect(screen.getByRole('radio').getAttribute('aria-checked')).toBe('true');
  });

  it.each([
    ['on the accent fill', false, flat.colors.text.onAccent],
    ['greyed when disabled', true, flat.colors.text.secondary],
  ])('draws the selected day %s', (_state, disabled, ink) => {
    renderWithTheme(
      flat,
      <>
        <FlatCalendarDayFace label="5" inMonth isToday={false} selected disabled={disabled} />
        <View testID="fill" style={{ backgroundColor: flat.colors.accent.primary }} />
        <Text testID="ink" style={{ color: ink }}>
          ink
        </Text>
      </>,
      config
    );
    const label = screen.getByText('5');

    expect((label.previousElementSibling as HTMLElement).style.backgroundColor).toBe(
      screen.getByTestId('fill').style.backgroundColor
    );
    expect(label.style.color).toBe(screen.getByTestId('ink').style.color);
  });
});
