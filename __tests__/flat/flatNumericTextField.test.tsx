import { screen } from '@testing-library/react';
import { View } from 'react-native';

import { NumericTextField } from '../../src/components/NumericTextField';
import { FlatNumericTextFieldBox } from '../../src/flat/FlatNumericTextFieldBox';
import { FLAT_OVERRIDES } from '../../src/flat/flatOverrides';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const flat = createTheme('kinetic-depth', { isPlated: false });
const config = { overrides: FLAT_OVERRIDES };

describe('NumericTextField on the flat look', () => {
  it('draws no plate and keeps its value and placeholder', () => {
    const { container } = renderWithTheme(
      flat,
      <NumericTextField
        value=""
        placeholder="0"
        onChangeText={jest.fn()}
        accessibilityLabel="Reps"
      />,
      config
    );

    expect(container.querySelector('svg')).toBeNull();
    expect((screen.getByLabelText('Reps') as HTMLInputElement).value).toBe('');
    expect(screen.getByText('0')).toBeTruthy();
  });

  it.each([
    ['at rest', {}, flat.colors.background.ink10],
    ['while focused', { focused: true }, flat.colors.accent.primary],
    ['with a bad value', { invalid: true }, flat.colors.status.error],
  ])('outlines its surface %s, so it never depends on its fill to show', (_state, props, color) => {
    renderWithTheme(
      flat,
      <>
        <FlatNumericTextFieldBox
          size="field"
          minHeight={44}
          surface
          focused={false}
          invalid={false}
          marked={false}
          {...props}
        >
          <View testID="content" />
        </FlatNumericTextFieldBox>
        <View testID="expected" style={{ borderTopColor: color }} />
      </>
    );
    const { style } = screen.getByTestId('content').parentElement!;

    expect(style.borderTopColor).toBe(screen.getByTestId('expected').style.borderTopColor);
    expect(style.borderTopWidth).toBe(`${flat.borderWidth.thin}px`);
    expect(style.borderBottomWidth).toBe(`${flat.borderWidth.medium}px`);
  });
});
