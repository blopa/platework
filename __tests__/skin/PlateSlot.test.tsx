import { screen } from '@testing-library/react';
import { View } from 'react-native';

import { PlateSlot } from '../../src/skin/SkinSurface';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('PlateSlot', () => {
  it('reserves plate padding via PlateSlot on plated skins', () => {
    renderWithTheme(
      retro,
      <PlateSlot reserve="sm" testID="plated-slot">
        <View />
      </PlateSlot>
    );

    const slot = screen.getByTestId('plated-slot');
    expect(slot.style.paddingRight).toBe(`${retro.skin.plateOffset.sm}px`);
    expect(slot.style.paddingBottom).toBe(`${retro.skin.plateOffset.sm}px`);
  });
});
