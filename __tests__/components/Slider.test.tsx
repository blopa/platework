import { fireEvent } from '@testing-library/react';

import { Slider } from '../../src/components/Slider';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('@react-native-community/slider', () => ({
  __esModule: true,
  default: ({ value, onValueChange }: { value: number; onValueChange: (next: number) => void }) =>
    require('react').createElement('input', {
      value,
      onChange: (event: { target: { value: string } }) => onValueChange(Number(event.target.value)),
    }),
}));

const retro = createTheme('kinetic-retro');

describe('Slider', () => {
  it('draws a square knob and an outlined track on the memphis skin', () => {
    const { container } = renderWithTheme(
      retro,
      <Slider value={3} min={0} max={10} onChange={jest.fn()} variant="solid" />
    );

    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('3');
    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
  });

  it('renders the drawn knob and track on the memphis skin', () => {
    const { getByTestId } = renderWithTheme(
      retro,
      <Slider value={3} min={0} max={10} onChange={jest.fn()} variant="solid" />
    );

    expect(getByTestId('slider-knob')).toBeTruthy();
    expect(getByTestId('slider-track')).toBeTruthy();
  });

  it('still calls onChange with the new value on the memphis skin', () => {
    const onChange = jest.fn();
    const { container } = renderWithTheme(
      retro,
      <Slider value={3} min={0} max={10} onChange={onChange} variant="solid" />
    );

    const input = container.querySelector('input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '7' } });

    expect(onChange).toHaveBeenCalledWith(7);
  });
});
