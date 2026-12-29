import { fireEvent } from '@testing-library/react';

import { StepperInput } from '../../src/components/StepperInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

describe('StepperInput skin', () => {
  it('draws plated buttons and calls the handlers', () => {
    const onIncrement = jest.fn();
    const onDecrement = jest.fn();
    const { container, getByLabelText, getByText } = renderWithTheme(
      retro,
      <StepperInput
        label="Weight"
        value={60}
        unit="kg"
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(getByText('kg')).toBeTruthy();
    fireEvent.click(getByLabelText('Decrease value'));
    fireEvent.click(getByLabelText('Increase value'));
    expect(onDecrement).toHaveBeenCalledTimes(1);
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });
});
