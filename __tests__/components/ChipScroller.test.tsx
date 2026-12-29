import { act, screen } from '@testing-library/react';
import { forwardRef, type ReactNode, useEffect, useImperativeHandle } from 'react';

import { ChipScroller } from '../../src/components/ChipScroller';
import { SurfaceColorProvider } from '../../src/context/SurfaceColorContext';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const mockScrollTo = jest.fn();
const mockLayouts: ((event: unknown) => void)[] = [];

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native', () => {
  const React = jest.requireActual<typeof import('react')>('react');

  return {
    ...jest.requireActual('react-native'),
    View: ({ children, onLayout, testID }: any) => {
      if (onLayout) {
        mockLayouts.push(onLayout);
      }

      return React.createElement('div', { 'data-testid': testID }, children);
    },
  };
});

const FakeScrollView = forwardRef(function FakeScrollView(
  {
    children,
    onLayout,
    onContentSizeChange,
  }: {
    children?: ReactNode;
    onLayout?: (event: any) => void;
    onContentSizeChange?: (width: number, height: number) => void;
  },
  ref
) {
  useImperativeHandle(ref, () => ({ scrollTo: mockScrollTo }));
  useEffect(() => {
    onLayout?.({ nativeEvent: { layout: { width: 200 } } });
    onContentSizeChange?.(500, 0);
  }, []);

  return <div data-testid="fake-scroller">{children}</div>;
});

const retro = createTheme('kinetic-retro');
const config = { overrides: { 'ChipScroller.ScrollView': FakeScrollView } };

function Option({ label }: { label: string; selected?: boolean }) {
  return <span>{label}</span>;
}

const layoutAt = (index: number, x: number) =>
  act(() => mockLayouts.at(index)!({ nativeEvent: { layout: { x, width: 60 } } }));

beforeEach(() => {
  mockScrollTo.mockClear();
  mockLayouts.length = 0;
});

describe('ChipScroller', () => {
  it('scrolls a selected option that starts out of view into view', () => {
    renderWithTheme(
      retro,
      <ChipScroller fadeTestID="fade">
        <Option label="10" />
        <Option label="25" selected />
      </ChipScroller>,
      config
    );

    layoutAt(-1, 300);

    expect(mockScrollTo).toHaveBeenCalledWith({ x: 200, animated: false });
    expect(screen.getByTestId('fade')).toBeTruthy();
  });

  it('stays at the start when the selected option already fits', () => {
    renderWithTheme(
      retro,
      <ChipScroller>
        <Option label="10" selected />
        {null}
        <Option label="25" />
      </ChipScroller>,
      config
    );

    layoutAt(-2, 0);

    expect(mockScrollTo).not.toHaveBeenCalled();
    expect(screen.getByText('25')).toBeTruthy();
  });

  it('fades from transparent to the surface colour', () => {
    renderWithTheme(
      retro,
      <SurfaceColorProvider color="#1a2b3c">
        <ChipScroller fadeTestID="fade">
          <Option label="10" />
        </ChipScroller>
      </SurfaceColorProvider>,
      config
    );

    const stops = Array.from(screen.getByTestId('fade').querySelectorAll('stop'));
    expect(stops.map((stop) => stop.getAttribute('stop-color'))).toEqual(Array(4).fill('#1a2b3c'));
    expect(stops.map((stop) => Number(stop.getAttribute('stop-opacity')))).toEqual([
      0, 0.35, 0.75, 1,
    ]);
  });

  it('draws the scroller a host app passes, with the ref and the chips', () => {
    renderWithTheme(
      retro,
      <ChipScroller>
        <Option label="25" selected />
      </ChipScroller>,
      config
    );

    layoutAt(-1, 300);

    expect(screen.getByTestId('fake-scroller').textContent).toBe('25');
    expect(mockScrollTo).toHaveBeenCalled();
  });
});
