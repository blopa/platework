import { fireEvent } from '@testing-library/react';

import { StepperInlineInput } from '../../src/components/StepperInlineInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

describe('StepperInlineInput skin', () => {
  it('draws the plated card and keeps the stepper handlers', () => {
    const onIncrement = jest.fn();
    const onDecrement = jest.fn();
    const { container, getByText, getAllByRole } = renderWithTheme(
      retro,
      <StepperInlineInput
        label="Rest"
        value={90}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(getByText('Rest')).toBeTruthy();
    const buttons = getAllByRole('button');
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[buttons.length - 1]);
    expect(onDecrement).toHaveBeenCalledTimes(1);
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });
});
