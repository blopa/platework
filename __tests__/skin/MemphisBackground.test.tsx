import { render } from '@testing-library/react';

import { ThemeContextProvider } from '../../src/provider/ThemeContextProvider';
import { MEMPHIS_ART } from '../../src/skin/memphisArt';
import { MemphisBackground } from '../../src/skin/MemphisBackground';
import { createTheme, type Theme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/skin/memphisArt', () => {
  const actual = jest.requireActual('../../src/skin/memphisArt');
  const [first, second, third, fourth] = actual.MEMPHIS_ART;
  return { ...actual, LAUNCH_ART: { screen: third, modal: second, sheet: fourth } };
});

const retro = createTheme('kinetic-retro');
const retroLight = createTheme('kinetic-retro-light');

function drawnIn(theme: Theme) {
  return (
    <ThemeContextProvider theme={theme}>
      <MemphisBackground />
    </ThemeContextProvider>
  );
}

describe('MemphisBackground', () => {
  it('draws the texture on both dark and light Memphis skins', () => {
    const { container, rerender } = render(drawnIn(retro));
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('svg')?.getAttribute('pointer-events')).toBe('none');
    const darkStrokes = Array.from(container.querySelectorAll('path')).map((p) =>
      p.getAttribute('stroke')
    );
    expect(darkStrokes).toContain(retro.skin.swatches!.lightCyan);

    rerender(drawnIn(retroLight));
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('svg')?.getAttribute('pointer-events')).toBe('none');
    const lightStrokes = Array.from(container.querySelectorAll('path')).map((p) =>
      p.getAttribute('stroke')
    );
    expect(lightStrokes).toContain(retroLight.skin.swatches!.blue);
    expect(lightStrokes).toContain(retroLight.skin.swatches!.purple);
  });

  it('follows hasBackground, not isPlated', () => {
    const { container } = renderWithTheme(
      createTheme('kinetic-retro', { hasBackground: false }),
      <MemphisBackground />
    );

    expect(container.firstChild).toBeNull();
  });

  it('fades the whole background by the theme strength, whatever the mode', () => {
    const faded = createTheme('kinetic-retro', { skin: { backgroundStrength: 0.5 } });
    const { container, rerender } = render(drawnIn(faded));
    const opacity = () => (container.firstChild as HTMLElement).style.opacity;
    expect(opacity()).toBe('0.5');

    rerender(drawnIn(createTheme('kinetic-retro-light', { skin: { backgroundStrength: 0.3 } })));
    expect(opacity()).toBe('0.3');
  });

  it('uses stable grain and distinct pattern ids for simultaneously mounted screens', () => {
    const { container, rerender } = renderWithTheme(
      retro,
      <>
        <MemphisBackground />
        <MemphisBackground />
      </>
    );
    const patterns = Array.from(container.querySelectorAll('pattern'));
    const ids = patterns.map((pattern) => pattern.id);
    const fills = Array.from(container.querySelectorAll('rect')).map((rect) =>
      rect.getAttribute('fill')
    );
    const paths = Array.from(patterns[0].querySelectorAll('path')).map((p) => p.getAttribute('d'));

    expect(patterns).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
    expect(fills).toEqual(ids.map((id) => `url(#${id})`));
    expect(paths[0]).toBeTruthy();

    rerender(
      <>
        <MemphisBackground />
        <MemphisBackground />
      </>
    );
    expect(Array.from(container.querySelectorAll('pattern')).map((pattern) => pattern.id)).toEqual(
      ids
    );
    expect(
      Array.from(container.querySelectorAll('pattern')[0].querySelectorAll('path')).map((p) =>
        p.getAttribute('d')
      )
    ).toEqual(paths);
  });

  it('gives each surface its own drawing and takes the top of it for a sheet', () => {
    const { container, rerender } = renderWithTheme(retro, <MemphisBackground />);
    const drawn = () => {
      const svg = container.querySelector('svg')!;
      return [
        svg.getAttribute('preserveAspectRatio'),
        ...Array.from(svg.querySelectorAll(':scope > path')).map((p) => p.getAttribute('d')),
      ];
    };
    expect(drawn()).toEqual(['xMidYMid slice', ...Object.values(MEMPHIS_ART[2])]);

    rerender(<MemphisBackground surface="modal" />);
    expect(drawn()).toEqual(['xMidYMid slice', ...Object.values(MEMPHIS_ART[1])]);

    rerender(<MemphisBackground surface="sheet" />);
    expect(drawn()).toEqual(['xMidYMin slice', ...Object.values(MEMPHIS_ART[3])]);
  });

  it("scales this launch's drawing to the screen, and repeats the first one on wide pages", () => {
    const { container, rerender } = renderWithTheme(retro, <MemphisBackground />);
    const screen = container.querySelector('svg')!;
    const shapes = Array.from(screen.querySelectorAll(':scope > path')).map((p) =>
      p.getAttribute('d')
    );
    expect(screen.getAttribute('viewBox')).toBe('0 0 360 760');
    expect(shapes).toEqual(Object.values(MEMPHIS_ART[2]));

    rerender(<MemphisBackground repeat />);
    const page = container.querySelector('svg')!;
    const [grain, art] = Array.from(page.querySelectorAll('pattern'));
    expect(page.hasAttribute('viewBox')).toBe(false);
    expect(art.getAttribute('width')).toBe('360');
    expect(art.getAttribute('height')).toBe('760');
    expect(
      Array.from(page.querySelectorAll(':scope > rect')).map((r) => r.getAttribute('fill'))
    ).toEqual([`url(#${grain.id})`, `url(#${art.id})`]);

    const columns = Array.from(art.querySelectorAll('g'));
    expect(columns.map((column) => column.getAttribute('transform'))).toEqual([
      'translate(-360 0)',
      'translate(0 0)',
      'translate(360 0)',
    ]);
    for (const column of columns) {
      expect(Array.from(column.querySelectorAll('path')).map((p) => p.getAttribute('d'))).toEqual(
        Object.values(MEMPHIS_ART[0])
      );
    }
  });

  it('draws strokes from the theme background palette on non-Retro themes like kinetic-scope', () => {
    const scope = createTheme('kinetic-scope');

    const { container } = renderWithTheme(scope, <MemphisBackground />);
    const strokes = Array.from(container.querySelectorAll('path')).map((p) =>
      p.getAttribute('stroke')
    );

    expect(strokes).toContain(scope.skin.background.line);
    expect(strokes).toContain(scope.skin.background.outline);
    expect(strokes).toContain(scope.skin.background.curve);
    expect(strokes).toContain(scope.skin.background.dots);
    expect(strokes).toContain(scope.skin.background.grainInk);
    expect(strokes).toContain(scope.skin.background.grainTint);
    expect(strokes).not.toContain(retro.skin.swatches!.pink);
    expect(strokes).not.toContain(retro.skin.swatches!.yellow);
    expect(strokes).not.toContain(retro.skin.swatches!.lightCyan);
  });
});
