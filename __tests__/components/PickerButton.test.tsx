import { fireEvent } from '@testing-library/react';
import { Text } from 'react-native';

import { PickerButton } from '../../src/components/PickerButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const icon = <Text>icon</Text>;

function chevronFace(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('[aria-hidden="true"] div')).find(
    (node) => node.style.width === '16px' && node.style.height === '16px'
  );
}

describe('PickerButton on the memphis skin', () => {
  it('draws the field as a plated face and keeps label and press', () => {
    const onPress = jest.fn();
    const { container, getByText } = renderWithTheme(
      retro,
      <PickerButton label="Kilograms" icon={icon} onPress={onPress} />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(chevronFace(container)).toBeDefined();
    fireEvent.click(getByText('Kilograms'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
