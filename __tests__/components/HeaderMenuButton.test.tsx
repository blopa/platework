import { fireEvent, screen } from '@testing-library/react';

import { HeaderMenuButton } from '../../src/components/HeaderMenuButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({
  __esModule: true,
  MoreVertical: ({ color }: { color?: string }) =>
    require('react').createElement('svg', { 'data-icon': 'MoreVertical', 'data-color': color }),
}));

const retro = createTheme('kinetic-retro');

const iconColor = () =>
  document.querySelector('[data-icon="MoreVertical"]')?.getAttribute('data-color');

describe('HeaderMenuButton', () => {
  it('opens the menu and names itself on the plated skin', () => {
    const onPress = jest.fn();
    renderWithTheme(retro, <HeaderMenuButton onPress={onPress} />);

    fireEvent.click(screen.getByLabelText('More options'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores a flat ink and keeps its own', () => {
    renderWithTheme(retro, <HeaderMenuButton onPress={jest.fn()} flatInk="#123456" />);
    expect(iconColor()).toBe(retro.skin.tones!.dark.ink);
  });
});
