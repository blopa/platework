import { fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { StatStrip, type StatStripSurface } from '../../src/components/StatStrip';
import { useMeasuredWidth } from '../../src/hooks/useMeasuredWidth';
import { createTheme, type Theme } from '../../src/theme/createTheme';
import { isPlated } from '../../src/theme/skin';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('../../src/hooks/useMeasuredWidth', () => ({ useMeasuredWidth: jest.fn() }));
jest.mock('react-native', () => ({
  ...jest.requireActual('react-native'),
  experimental_LayoutConformance: ({ mode, children }: { mode: string; children: ReactNode }) =>
    require('react').createElement('div', { 'data-layout': mode }, children),
}));

const mockedWidth = jest.mocked(useMeasuredWidth);
const retro = createTheme('kinetic-retro');
const platedDepth = createTheme('kinetic-depth', { isPlated: true });
const items = [{ key: 'one', value: '1', label: 'One', valueColor: '#ffffff' }];

function cssColor(color: string): string {
  const probe = document.createElement('div');
  probe.style.backgroundColor = color;

  return probe.style.backgroundColor;
}

const rulesOf = (element: Element) =>
  element.closest('[data-layout]')?.getAttribute('data-layout') ?? null;

function holderOf(element: Element): Element | null {
  let holder = element.parentElement;
  while (holder?.hasAttribute('data-layout')) {
    holder = holder.parentElement;
  }

  return holder;
}

beforeEach(() => {
  mockedWidth.mockReturnValue({ width: null, fontScale: 1, onLayout: jest.fn() });
});

describe('StatStrip', () => {
  it('renders nothing when there is nothing to show', () => {
    const { container } = renderWithTheme(retro, <StatStrip items={[]} />);

    expect(container.innerHTML).toBe('');
  });

  it('puts the number above its label in every cell', () => {
    renderWithTheme(retro, <StatStrip items={items} platedAs="strip" />);

    expect(
      screen.getByText('1').compareDocumentPosition(screen.getByText('One')) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('keeps the plated energy line height stable across startup and a tightly allocated column', () => {
    const strip = () => (
      <StatStrip
        items={[
          {
            key: 'burned',
            value: '2,659',
            unit: 'kcal',
            label: 'Burned so far',
            valueColor: '#fff',
          },
        ]}
      />
    );
    const { rerender } = renderWithTheme(retro, strip());
    const figure = () => screen.getByText('2,659');
    const lineHeight = figure().style.lineHeight;
    const roomy = figure().style.fontSize;
    expect(lineHeight).not.toBe('');

    mockedWidth.mockReturnValue({ width: 31, fontScale: 1.3, onLayout: jest.fn() });
    rerender(strip());
    expect(parseFloat(figure().style.fontSize)).toBeLessThan(parseFloat(roomy));
    expect(figure().style.lineHeight).toBe(lineHeight);
    expect(screen.getByText('Burned so far')).toBeTruthy();

    mockedWidth.mockReturnValue({ width: 160, fontScale: 1, onLayout: jest.fn() });
    rerender(strip());
    expect(figure().style.fontSize).toBe(roomy);
    expect(figure().style.lineHeight).toBe(lineHeight);
  });

  it.each([
    ['card', (theme: Theme) => theme.colors.background.card],
    ['page', (theme: Theme) => theme.colors.background.primary],
    ['colorfulCard', (theme: Theme) => theme.colors.colorfulCard.panel],
  ] as const)('paints the %s surface of the ruled strip', (surface, expectedFill) => {
    const { container } = renderWithTheme(
      retro,
      <StatStrip items={items} surface={surface as StatStripSurface} platedAs="strip" />
    );

    expect((container.firstElementChild as HTMLElement).style.backgroundColor).toBe(
      cssColor(expectedFill(retro))
    );
  });

  it('adds a plate only to the boxed strip', () => {
    if (!isPlated(retro.skin)) {
      throw new Error('Expected plated skin');
    }

    const unboxed = renderWithTheme(retro, <StatStrip platedAs="strip" items={items} />);
    expect((unboxed.container.firstElementChild as HTMLElement).style.backgroundColor).toBe(
      cssColor(retro.colors.background.card)
    );
    expect(unboxed.container.innerHTML).not.toContain(
      `padding-right: ${retro.skin.plateOffset.sm}px`
    );
    unboxed.unmount();
    const boxed = renderWithTheme(retro, <StatStrip platedAs="box" items={items} />);
    expect(boxed.container.innerHTML).toContain(`padding-right: ${retro.skin.plateOffset.sm}px`);
  });

  it.each([
    ['retro', retro],
    ['plated depth', platedDepth],
  ])('only raises actionable stats in %s', (_name, theme) => {
    const { skin } = theme;
    if (!isPlated(skin)) {
      throw new Error('Expected plated skin');
    }

    const onPress = jest.fn();
    renderWithTheme(
      theme,
      <StatStrip
        items={[
          {
            key: 'burned',
            value: '64',
            unit: 'kcal',
            label: 'Burned so far',
            valueColor: '#ffffff',
            plateTone: 'yellow',
          },
          {
            key: 'steps',
            value: '110',
            label: 'Steps',
            valueColor: '#ffffff',
            onPress,
            accessibilityLabel: 'Steps: 110',
          },
        ]}
      />
    );
    const burned = screen.getByTestId('stat-burned');
    expect(parseFloat(burned.style.paddingRight || '0')).toBe(0);
    expect(screen.getByText('Burned so far').parentElement?.style.backgroundColor).not.toBe('');
    expect(burned.closest('[role=button]')).toBeNull();
    expect(screen.getByTestId('stat-steps').style.paddingRight).toBe(`${skin.plateOffset.sm}px`);
    expect(screen.getByText('64').textContent).toBe('64 kcal');
    expect(parseFloat(screen.getByText('kcal').style.fontSize)).toBeLessThan(
      parseFloat(screen.getByText('64').style.fontSize)
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Steps: 110' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('bounds the compact plates and their contents by strict rules, including tappable cells', () => {
    const onPress = jest.fn();
    renderWithTheme(
      retro,
      <StatStrip
        items={[
          { key: 'protein', value: '111', label: 'Protein', valueColor: '#fff' },
          {
            key: 'carbs',
            value: '312',
            label: 'Carbs',
            valueColor: '#fff',
            onPress,
            accessibilityLabel: 'Carbs details',
          },
        ]}
      />
    );

    for (const [key, value] of [
      ['stat-protein', '111'],
      ['stat-carbs', '312'],
    ]) {
      expect(rulesOf(holderOf(screen.getByTestId(key))!)).toBe('strict');
      expect(rulesOf(screen.getByText(value, { exact: false }))).toBe('strict');
    }

    fireEvent.click(screen.getByRole('button', { name: 'Carbs details' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('lets a host app draw the tiles and leaves the ruled strip alone', () => {
    const config = {
      overrides: {
        'StatStrip.Tiles': ({ surface }: { surface: string }) => <p>{`tiles:${surface}`}</p>,
      },
    };
    const tiles = renderWithTheme(retro, <StatStrip items={items} surface="page" />, config);
    expect(screen.getByText('tiles:page')).toBeTruthy();
    tiles.unmount();

    renderWithTheme(retro, <StatStrip items={items} platedAs="strip" />, config);
    expect(screen.getByText('One')).toBeTruthy();
    expect(screen.queryByText(/^tiles:/)).toBeNull();
  });
});
