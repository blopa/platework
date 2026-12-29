import { fireEvent, screen } from '@testing-library/react';
import { View } from 'react-native';

import { Button } from '../../src/components/Button';
import { FLAT_OVERRIDES } from '../../src/flat/flatOverrides';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const flat = createTheme('kinetic-depth', { isPlated: false });
const config = { overrides: FLAT_OVERRIDES };

describe('Button on the flat look', () => {
  it('draws no plate and keeps its role, label and press', () => {
    const onPress = jest.fn();
    const { container } = renderWithTheme(
      flat,
      <Button label="Save" onPress={onPress} testID="save" />,
      config
    );

    expect(container.querySelector('svg')).toBeNull();
    const button = screen.getByRole('button');
    expect(button.textContent).toBe('Save');
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores platedTone and stickerTone on the flat look', () => {
    const onPress = jest.fn();
    const { container } = renderWithTheme(
      flat,
      <Button
        label="Finish workout"
        variant="outline"
        platedTone="lilac"
        stickerTone="primary"
        icon={() => <View testID="action-icon" />}
        onPress={onPress}
      />,
      config
    );

    expect(container.querySelector('svg')).toBeNull();
    expect(screen.getByTestId('action-icon')).toBeTruthy();
    const button = screen.getByRole('button');
    expect(button.textContent).toBe('Finish workout');
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows a static button face without an interactive role', () => {
    const onPress = jest.fn();
    renderWithTheme(flat, <Button label="Example" presentationOnly onPress={onPress} />, config);

    fireEvent.click(screen.getByText('Example'));
    expect(screen.queryByRole('button')).toBeNull();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('replaces the plated Button when FLAT_OVERRIDES is given', () => {
    const { container } = renderWithTheme(
      flat,
      <Button label="Next" onPress={jest.fn()} />,
      config
    );

    expect(container.querySelector('svg')).toBeNull();
    expect(screen.getByRole('button').textContent).toBe('Next');
  });
});
