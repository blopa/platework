import { fireEvent, screen } from '@testing-library/react';
import type { ReactElement } from 'react';

import { CheckRadioBox } from '../../src/components/CheckRadioBox';
import { Chip } from '../../src/components/Chip';
import NewNumericalInput from '../../src/components/NewNumericalInput';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import { StepperInlineInput } from '../../src/components/StepperInlineInput';
import { StepperInput } from '../../src/components/StepperInput';
import { Switch } from '../../src/components/Switch';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const selection = jest.fn();
const toggle = jest.fn();
const renderControl = (element: ReactElement) =>
  renderWithTheme(retro, element, { haptics: { selection, toggle } });

const segmentOptions = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

describe('control haptics on the plated skin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('ticks once when the plate-capable switch changes value', () => {
    const onValueChange = jest.fn();
    renderControl(<Switch accessibilityLabel="Save" value={false} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('switch', { name: 'Save' }));

    expect(toggle).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveBeenCalledWith(true);
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it('ticks once when a stepper changes the value', () => {
    const onIncrement = jest.fn();
    const onDecrement = jest.fn();
    renderControl(
      <StepperInput label="Weight" value={60} onIncrement={onIncrement} onDecrement={onDecrement} />
    );
    fireEvent.click(screen.getByLabelText(/increase/i));
    fireEvent.click(screen.getByLabelText(/decrease/i));

    expect(onIncrement).toHaveBeenCalledTimes(1);
    expect(onDecrement).toHaveBeenCalledTimes(1);
    expect(selection).toHaveBeenCalledTimes(2);
  });

  it('ticks once per press on the inline stepper', () => {
    const onIncrement = jest.fn();
    const onDecrement = jest.fn();
    renderControl(
      <StepperInlineInput
        label="Rest"
        value={90}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    );
    fireEvent.click(screen.getByLabelText(/increase/i));

    expect(onIncrement).toHaveBeenCalledTimes(1);
    expect(selection).toHaveBeenCalledTimes(1);
  });

  it('ticks when the number input steps, but not when it is clamped at its minimum', () => {
    const onChange = jest.fn();
    const { rerender } = renderControl(
      <NewNumericalInput label="Sets" value={0} min={0} onChange={onChange} />
    );
    fireEvent.click(screen.getByLabelText(/decrease/i));

    expect(onChange).toHaveBeenCalledWith(0);
    expect(selection).not.toHaveBeenCalled();

    rerender(<NewNumericalInput label="Sets" value={3} min={0} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText(/decrease/i));

    expect(onChange).toHaveBeenCalledWith(2);
    expect(selection).toHaveBeenCalledTimes(1);
  });

  it('ticks once when an unselected segment is pressed and never for the selected one', () => {
    const onValueChange = jest.fn();
    renderControl(
      <SegmentedControl options={segmentOptions} value="week" onValueChange={onValueChange} />
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Week' }));

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(selection).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('radio', { name: 'Month' }));

    expect(onValueChange).toHaveBeenLastCalledWith('month');
    expect(selection).toHaveBeenCalledTimes(1);
  });

  it('ticks a selection chip press and nothing for a button chip or a disabled one', () => {
    const onPress = jest.fn();
    const { rerender } = renderControl(<Chip label="Push" role="radio" onPress={onPress} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Push' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(selection).toHaveBeenCalledTimes(1);

    rerender(<Chip label="Push" role="button" onPress={onPress} />);
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));

    expect(onPress).toHaveBeenCalledTimes(2);
    expect(selection).toHaveBeenCalledTimes(1);

    rerender(<Chip label="Push" role="checkbox" disabled onPress={onPress} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Push' }));

    expect(onPress).toHaveBeenCalledTimes(2);
    expect(selection).toHaveBeenCalledTimes(1);
  });

  it('ticks a checkbox from off to on and from on to off', () => {
    const onValueChange = jest.fn();
    const { rerender } = renderControl(
      <CheckRadioBox label="Remind me" value={false} onValueChange={onValueChange} />
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Remind me' }));

    expect(toggle).toHaveBeenLastCalledWith(true);

    rerender(<CheckRadioBox label="Remind me" value onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Remind me' }));

    expect(toggle).toHaveBeenLastCalledWith(false);
    expect(toggle).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });
});
