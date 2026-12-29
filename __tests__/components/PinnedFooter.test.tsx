import { screen } from '@testing-library/react';
import { Text } from 'react-native';

import { PinnedFooter } from '../../src/components/PinnedFooter';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('PinnedFooter', () => {
  it('fades into the page from the bottom up, behind its content', () => {
    const { container } = renderWithTheme(
      retro,
      <PinnedFooter>
        <Text>Save</Text>
      </PinnedFooter>
    );

    const stops = Array.from(container.querySelectorAll('stop')).map((stop) => [
      Number(stop.getAttribute('offset')),
      Number(stop.getAttribute('stop-opacity')),
    ]);
    const { full, subtle } = retro.colors.opacity;
    expect(stops).toEqual([
      [0, subtle],
      [1 / 3, full],
      [2 / 3, full],
      [1, 1],
    ]);
    const content = screen.getByText('Save').parentElement as HTMLElement;
    expect(content.previousElementSibling?.querySelector('svg')).toBeTruthy();
  });

  it('keeps the accessory inside the footer, over a spacer of the part above it', () => {
    const { container } = renderWithTheme(
      retro,
      <PinnedFooter
        topAccessory={<Text>Cue</Text>}
        topAccessoryHeight={80}
        topAccessoryOverlap={24}
      >
        <Text>Save</Text>
      </PinnedFooter>
    );

    const footer = container.firstElementChild as HTMLElement;
    expect((footer.firstElementChild as HTMLElement).style.height).toBe('56px');
    const accessory = screen.getByText('Cue').parentElement as HTMLElement;
    expect(accessory.style.height).toBe('80px');
    expect(accessory.style.top).toBe('0px');
  });
});
