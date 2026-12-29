import { fireEvent, screen } from '@testing-library/react';

import { BackButton } from '../../src/components/BackButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({ ArrowLeft: () => null }));

const retro = createTheme('kinetic-retro');

describe('BackButton', () => {
  it('goes back, on a plate', () => {
    const onPress = jest.fn();
    renderWithTheme(retro, <BackButton onPress={onPress} testID="back" />);

    const button = screen.getByTestId('back');
    fireEvent.click(button);

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('aria-label')).toBeTruthy();
    expect((button.firstElementChild as HTMLElement).style.paddingBottom).toBe(
      `${retro.skin.plateOffset.sm}px`
    );
  });
});
