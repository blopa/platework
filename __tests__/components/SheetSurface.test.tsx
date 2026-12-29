import { screen } from '@testing-library/react';
import { Text } from 'react-native';

import { SheetSurface } from '../../src/components/SheetSurface';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/skin/MemphisBackground', () => ({
  MemphisBackground: ({ surface }: { surface: string }) => (
    <div data-testid="memphis-background" data-surface={surface} />
  ),
}));

const retro = createTheme('kinetic-retro');

function normalize(color: string) {
  const element = document.createElement('div');
  element.style.backgroundColor = color;
  return element.style.backgroundColor;
}

describe('SheetSurface', () => {
  it('draws a plated face over the memphis background', () => {
    renderWithTheme(
      retro,
      <SheetSurface>
        <Text>Body</Text>
      </SheetSurface>
    );

    const surface = screen.getByTestId('sheet-surface');
    const face = surface.firstElementChild?.firstElementChild as HTMLElement;
    const background = screen.getByTestId('memphis-background');

    expect(surface.style.paddingBottom).toBe('0px');
    expect(face.style.backgroundColor).toBe(normalize(retro.skin.tones!.dark.fill));
    expect(face.style.borderTopWidth).toBe(`${retro.skin.outline.strong}px`);
    expect(face.style.borderBottomWidth).toBe('0px');
    expect(face.style.borderTopColor).toBeTruthy();
    expect(background).toBe(face.firstElementChild);
    expect(background.dataset.surface).toBe('sheet');
    expect(screen.getByText('Body')).toBeTruthy();
  });

  // A phone gives a sheet with its own scroller an explicit height; a plate that only hugs its
  // content then leaves the `flex-1` body with no room.
  it.each([
    [true, '1'],
    [false, ''],
  ])('grows the plate with the sheet only when it fills (%s)', (fills, flexGrow) => {
    renderWithTheme(
      retro,
      <SheetSurface fills={fills}>
        <Text>Body</Text>
      </SheetSurface>
    );

    expect(screen.getByTestId('sheet-surface').style.flexGrow).toBe(flexGrow);
  });

  it('applies the host style to the outer view', () => {
    renderWithTheme(
      retro,
      <SheetSurface style={[{ marginBottom: 7 }]}>
        <Text>Body</Text>
      </SheetSurface>
    );

    expect(screen.getByTestId('sheet-surface').parentElement?.style.marginBottom).toBe('7px');
  });
});
