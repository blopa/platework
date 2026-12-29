import { act, fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { WheelPicker } from '../../src/components/WheelPicker';
import { WheelPicker as WebWheelPicker } from '../../src/components/WheelPicker.web';
import type { WheelPickerBandProps } from '../../src/components/wheelPickerParts';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

let mockScrollProps: Record<string, any> = {};
const mockScrollTo = jest.fn();

jest.mock('react-native', () => {
  const { createElement, forwardRef, useImperativeHandle } = jest.requireActual('react');
  const ScrollView = forwardRef((props: { children: ReactNode }, ref: unknown) => {
    mockScrollProps = props;
    useImperativeHandle(ref, () => ({ scrollTo: mockScrollTo }));

    return createElement('div', null, props.children);
  });

  return { ...jest.requireActual('react-native'), ScrollView };
});

const retro = createTheme('kinetic-retro');
const items = ['00', '01', '02', '03', '04'];
const scrolledTo = (y: number) => ({ nativeEvent: { contentOffset: { x: 0, y } } });
const opacities = () => items.map((item) => screen.getByText(item, { exact: false }).style.opacity);

beforeEach(() => {
  mockScrollTo.mockClear();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe.each([
  ['native', WheelPicker, 50],
  ['web', WebWheelPicker, 100],
])('%s WheelPicker', (_platform, Picker, delay) => {
  it('scrolls to the selected row after a delay, without animation', () => {
    renderWithTheme(
      retro,
      <Picker items={items} selectedIndex={2} onSelect={jest.fn()} rowHeight={52} />
    );

    expect(mockScrollTo).not.toHaveBeenCalled();
    act(() => {
      jest.advanceTimersByTime(delay);
    });
    expect(mockScrollTo).toHaveBeenCalledWith({ y: 104, animated: false });
    expect(mockScrollProps.nestedScrollEnabled).toBe(true);
  });

  it('selects a pressed row and scrolls to it', () => {
    const onSelect = jest.fn();
    renderWithTheme(retro, <Picker items={items} selectedIndex={0} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('03'));
    expect(onSelect).toHaveBeenCalledWith(3);
    expect(mockScrollTo).toHaveBeenCalledWith({ y: 192, animated: true });
  });

  it('fades rows by distance', () => {
    renderWithTheme(retro, <Picker items={items} selectedIndex={0} onSelect={jest.fn()} />);
    expect(opacities()).toEqual(['1', '0.4', '0.15', '0.15', '0.15']);
  });

  it('fades more gently with five visible rows', () => {
    renderWithTheme(
      retro,
      <Picker items={items} selectedIndex={0} onSelect={jest.fn()} visibleRows={5} />
    );
    expect(opacities()).toEqual(['1', '0.55', '0.3', '0.15', '0.15']);
  });

  it('shows the suffix on each row', () => {
    renderWithTheme(
      retro,
      <Picker items={items} selectedIndex={0} onSelect={jest.fn()} suffix=" ft" />
    );
    expect(screen.getAllByText('ft', { exact: false }).length).toBeGreaterThanOrEqual(items.length);
  });

  it('lets a host app draw the band', () => {
    renderWithTheme(retro, <Picker items={items} selectedIndex={0} onSelect={jest.fn()} />, {
      overrides: {
        'WheelPicker.Band': ({ inset }: WheelPickerBandProps) => <p>{`band:${inset}`}</p>,
      },
    });

    expect(screen.getByText('band:64')).toBeTruthy();
  });
});

describe('WheelPicker scrolling', () => {
  it.each(['onMomentumScrollEnd', 'onScrollEndDrag'])('selects natively on %s', (event) => {
    const onSelect = jest.fn();
    renderWithTheme(retro, <WheelPicker items={items} selectedIndex={0} onSelect={onSelect} />);

    act(() => mockScrollProps[event](scrolledTo(130)));
    expect(onSelect).toHaveBeenCalledWith(2);
    act(() => mockScrollProps[event](scrolledTo(9999)));
    expect(onSelect).toHaveBeenLastCalledWith(4);
  });

  it('selects on the web while it scrolls, and only when the row changes', () => {
    const onSelect = jest.fn();
    renderWithTheme(retro, <WebWheelPicker items={items} selectedIndex={1} onSelect={onSelect} />);

    act(() => mockScrollProps.onScroll(scrolledTo(70)));
    expect(onSelect).not.toHaveBeenCalled();
    act(() => mockScrollProps.onScroll(scrolledTo(200)));
    expect(onSelect).toHaveBeenCalledWith(3);
    act(() => mockScrollProps.onScroll(scrolledTo(-20)));
    expect(onSelect).toHaveBeenLastCalledWith(0);
  });
});
