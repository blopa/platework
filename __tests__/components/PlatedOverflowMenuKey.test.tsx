import { fireEvent, screen } from '@testing-library/react';
import { MoreHorizontal, MoreVertical, Share2, X } from 'lucide-react-native';

import { HeaderMenuButton } from '../../src/components/HeaderMenuButton';
import { IconButton } from '../../src/components/IconButton';
import { MenuButton } from '../../src/components/MenuButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const plated = createTheme('kinetic-scope');

function hasPlate(button: HTMLElement, offset: number) {
  return Array.from(button.querySelectorAll('div')).some(
    (part) =>
      part.style.paddingRight === `${offset}px` && part.style.paddingBottom === `${offset}px`
  );
}

it('uses the same small offset in card, header and session overflow menus', () => {
  const onPress = jest.fn();
  renderWithTheme(
    plated,
    <>
      <MenuButton size="sm" accessibilityLabel="Card menu" onPress={onPress} />
      <HeaderMenuButton size="md" accessibilityLabel="Header menu" onPress={onPress} />
      <IconButton
        size="lg"
        icon={MoreVertical}
        variant="filled"
        accessibilityLabel="Session menu"
        onPress={onPress}
      />
      <MenuButton icon={MoreHorizontal} accessibilityLabel="Horizontal menu" onPress={onPress} />
    </>
  );

  for (const label of ['Card menu', 'Header menu', 'Session menu', 'Horizontal menu']) {
    const button = screen.getByRole('button', { name: label });
    expect(hasPlate(button, plated.skin.plateOffset.sm)).toBe(true);
    fireEvent.click(button);
  }

  expect(onPress).toHaveBeenCalledTimes(4);
});

it('leaves direct actions untouched', () => {
  renderWithTheme(
    plated,
    <>
      <MenuButton icon={Share2} accessibilityLabel="Share" />
      <IconButton icon={X} variant="ghost" accessibilityLabel="Close" />
    </>
  );
  for (const button of screen.getAllByRole('button')) {
    expect(hasPlate(button, plated.skin.plateOffset.sm)).toBe(false);
  }
});
