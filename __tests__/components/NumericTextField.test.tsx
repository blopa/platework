import { fireEvent } from '@testing-library/react';

import { NumericTextField } from '../../src/components/NumericTextField';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('NumericTextField on the memphis skin', () => {
  it('draws a plated face and keeps role, label, value and change', () => {
    const onChangeText = jest.fn();
    const { container, getByLabelText } = renderWithTheme(
      retro,
      <NumericTextField value="8" onChangeText={onChangeText} accessibilityLabel="Reps" />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    const input = getByLabelText('Reps') as HTMLInputElement;
    expect(input.value).toBe('8');
    fireEvent.change(input, { target: { value: '10' } });
    expect(onChangeText).toHaveBeenCalledWith('10');
  });

  it('keeps the placeholder overlay and draws no outline on a non-surface field', () => {
    const { container, getByText } = renderWithTheme(
      retro,
      <NumericTextField
        value=""
        placeholder="0"
        surface={false}
        onChangeText={jest.fn()}
        accessibilityLabel="Reps"
      />
    );

    expect(getByText('0')).toBeTruthy();
    expect(container.querySelector('svg')).toBeNull();
  });
});
