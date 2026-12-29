import { fireEvent } from '@testing-library/react';

import { NumericInput } from '../../src/components/NumericInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

const props = {
  label: 'Reps',
  value: '8',
  unit: 'reps',
  onChangeText: jest.fn(),
  onIncrement: jest.fn(),
  onDecrement: jest.fn(),
};

describe('NumericInput on the memphis skin', () => {
  it('draws the plated field and keeps the value, unit and step handlers', () => {
    const { container, getByLabelText, getAllByRole } = renderWithTheme(
      retro,
      <NumericInput {...props} />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect((getByLabelText('Reps') as HTMLInputElement).value).toBe('8');
    const buttons = getAllByRole('button');
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);
    expect(props.onIncrement).toHaveBeenCalledTimes(1);
    expect(props.onDecrement).toHaveBeenCalledTimes(1);
  });
});
