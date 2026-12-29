import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';

import { SurfaceColorProvider } from '../../src/context/SurfaceColorContext';
import { useScrollFade } from '../../src/hooks/useScrollFade';
import { createTheme, type Theme } from '../../src/theme/createTheme';
import { isPlated } from '../../src/theme/skin';
import { themeWrapper } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const SCROLL_DOWN = 'Scroll down';

function cssColor(color: string): string {
  const probe = document.createElement('div');
  probe.style.backgroundColor = color;

  return probe.style.backgroundColor;
}

function showScrollCue(theme: Theme) {
  const wrapper = themeWrapper(theme);
  const hook = renderHook(() => useScrollFade(undefined, 'subtle'), { wrapper });

  act(() => {
    hook.result.current.scrollProps.onLayout({ nativeEvent: { layout: { height: 100 } } });
    hook.result.current.scrollProps.onContentSizeChange(200, 300);
  });

  const view = render(hook.result.current.FadeIndicator, { wrapper });

  return { hook, view };
}

describe('useScrollFade', () => {
  it('fades from transparent to the surface colour', () => {
    const Wrapper = themeWrapper(retro);
    const { result } = renderHook(() => useScrollFade(), {
      wrapper: ({ children }) => (
        <Wrapper>
          <SurfaceColorProvider color="#1a2b3c">{children}</SurfaceColorProvider>
        </Wrapper>
      ),
    });

    act(() => {
      result.current.scrollProps.onLayout({ nativeEvent: { layout: { height: 200 } } });
      result.current.scrollProps.onContentSizeChange(300, 600);
    });

    const { container } = render(
      <Wrapper>
        <SurfaceColorProvider color="#1a2b3c">{result.current.FadeIndicator}</SurfaceColorProvider>
      </Wrapper>
    );
    const stops = Array.from(container.querySelectorAll('stop'));

    expect(stops.map((stop) => stop.getAttribute('stop-color'))).toEqual(['#1a2b3c', '#1a2b3c']);
    expect(stops.map((stop) => Number(stop.getAttribute('stop-opacity')))).toEqual([0, 1]);
  });

  it('recomputes on layout and content size changes as well as on scroll', () => {
    const { result } = renderHook(() => useScrollFade(), { wrapper: themeWrapper(retro) });

    act(() => {
      result.current.scrollProps.onLayout({ nativeEvent: { layout: { height: 200 } } });
      result.current.scrollProps.onContentSizeChange(300, 500);
    });
    expect(result.current.FadeIndicator).not.toBeNull();

    act(() => {
      result.current.scrollProps.onScroll({
        nativeEvent: {
          layoutMeasurement: { height: 200 },
          contentOffset: { y: 300 },
          contentSize: { height: 500 },
        },
      });
    });
    expect(result.current.FadeIndicator).toBeNull();

    act(() => {
      result.current.scrollProps.onContentSizeChange(300, 700);
    });
    expect(result.current.FadeIndicator).not.toBeNull();

    act(() => {
      result.current.scrollProps.onLayout({ nativeEvent: { layout: { height: 400 } } });
    });
    expect(result.current.FadeIndicator).toBeNull();
  });

  it('resets the saved offset when the scroller is replaced, and shows again when content grows', () => {
    const wrapper = themeWrapper(retro);
    const hook = renderHook(() => useScrollFade(undefined, 'subtle'), { wrapper });
    const layout = (target: number, height = 100) =>
      hook.result.current.scrollProps.onLayout({ nativeEvent: { target, layout: { height } } });
    const scroll = (y: number, contentHeight = 300) =>
      hook.result.current.scrollProps.onScroll({
        nativeEvent: {
          layoutMeasurement: { height: 100 },
          contentOffset: { y },
          contentSize: { height: contentHeight },
        },
      });

    act(() => {
      layout(1);
      hook.result.current.scrollProps.onContentSizeChange(200, 300);
      scroll(200);
    });
    const view = render(hook.result.current.FadeIndicator, { wrapper });
    expect(screen.queryByRole('button', { name: SCROLL_DOWN })).toBeNull();

    act(() => layout(1));
    view.rerender(hook.result.current.FadeIndicator);
    expect(screen.queryByRole('button', { name: SCROLL_DOWN })).toBeNull();

    act(() => layout(2));
    view.rerender(hook.result.current.FadeIndicator);
    expect(screen.getByRole('button', { name: SCROLL_DOWN })).toBeTruthy();

    act(() => {
      hook.result.current.scrollProps.onContentSizeChange(200, 100);
    });
    view.rerender(hook.result.current.FadeIndicator);
    expect(screen.queryByRole('button', { name: SCROLL_DOWN })).toBeNull();

    act(() => {
      hook.result.current.scrollProps.onContentSizeChange(200, 300);
    });
    view.rerender(hook.result.current.FadeIndicator);
    expect(screen.getByRole('button', { name: SCROLL_DOWN })).toBeTruthy();
    view.unmount();
  });

  it.each(['kinetic-retro', 'kinetic-retro-light'] as const)(
    'uses the yellow plated button in %s',
    (themeId) => {
      const theme = createTheme(themeId);
      if (!isPlated(theme.skin)) {
        throw new Error('Expected plated skin');
      }

      const { view } = showScrollCue(theme);
      const button = screen.getByRole('button', { name: SCROLL_DOWN });
      const { yellow } = theme.skin.tones;
      const elements = Array.from(button.querySelectorAll('div'));
      const faceColor = cssColor(yellow.fill);
      const plateColor = cssColor(yellow.plate);

      expect(elements.some((element) => element.style.backgroundColor === faceColor)).toBe(true);
      expect(
        elements.some(
          (element) =>
            element.style.backgroundColor === plateColor || element.style.borderColor === plateColor
        )
      ).toBe(true);
      expect(
        elements.some(
          (element) => element.style.borderTopLeftRadius === `${theme.borderRadius.tag}px`
        )
      ).toBe(true);
      view.unmount();
    }
  );

  it('scrolls to the end when tapped and goes away once there', () => {
    const scrollToEnd = jest.fn();
    const { hook, view } = showScrollCue(retro);
    hook.result.current.scrollRef.current = { scrollToEnd } as never;

    fireEvent.click(screen.getByRole('button', { name: SCROLL_DOWN }));
    expect(scrollToEnd).toHaveBeenCalledWith({ animated: true });

    act(() => {
      hook.result.current.scrollProps.onScroll({
        nativeEvent: {
          layoutMeasurement: { height: 100 },
          contentOffset: { y: 200 },
          contentSize: { height: 300 },
        },
      });
    });
    view.rerender(hook.result.current.FadeIndicator);
    expect(screen.queryByRole('button', { name: SCROLL_DOWN })).toBeNull();
    view.unmount();
  });
});
