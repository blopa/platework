import { fireEvent } from '@testing-library/react';

import {
  type CalendarDay,
  calendarMarkStyle,
  CalendarMonth,
} from '../../src/components/CalendarMonth';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

function day(key: string, over: Partial<CalendarDay> = {}): CalendarDay {
  return {
    key,
    label: key,
    inMonth: true,
    isToday: false,
    selected: false,
    disabled: false,
    ...over,
  };
}

function renderMonth(legend?: { mark: 'filled' | 'dashed'; label: string }[]) {
  const handlers = {
    onMonthPress: jest.fn(),
    onPrevious: jest.fn(),
    onNext: jest.fn(),
    onDayPress: jest.fn(),
  };
  const view = renderWithTheme(
    retro,
    <CalendarMonth
      monthLabel="March 2026"
      weekdayLabels={['S', 'M']}
      days={[
        day('1', { selected: true }),
        day('2', { disabled: true }),
        day('3', { mark: 'dashed', accessibilityLabel: 'Third, fasted' }),
        day('4'),
      ]}
      legend={legend}
      {...handlers}
    />
  );

  return { ...view, ...handlers };
}

describe('CalendarMonth on the memphis skin', () => {
  it('gives the key of a pressed day and nothing for a disabled one', () => {
    const { getByText, onDayPress } = renderMonth();

    fireEvent.click(getByText('4'));
    fireEvent.click(getByText('2'));

    expect(onDayPress.mock.calls).toEqual([['4']]);
  });

  it('presses the heading and the labelled arrows', () => {
    const { getByRole, getByText, onMonthPress, onPrevious, onNext } = renderMonth();

    fireEvent.click(getByText('March 2026'));
    fireEvent.click(getByRole('button', { name: 'Previous month' }));
    fireEvent.click(getByRole('button', { name: 'Next month' }));

    expect(onMonthPress).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('draws the selected day on the yellow face and a marked day dashed', () => {
    const { container, getByLabelText } = renderMonth();
    const nodes = Array.from(container.querySelectorAll<HTMLElement>('div'));

    expect(
      nodes.some((node) => node.style.borderTopWidth === `${retro.skin.outline.regular}px`)
    ).toBe(true);
    expect(getByLabelText('Third, fasted').innerHTML).toContain('dashed');
  });

  it('draws the legend only when it has entries', () => {
    expect(renderMonth([]).queryByText('Tracked')).toBeNull();
    expect(renderMonth([{ mark: 'filled', label: 'Tracked' }]).getByText('Tracked')).toBeTruthy();
  });

  it('maps each mark to its style', () => {
    expect(calendarMarkStyle(retro, 'filled')).toEqual({
      backgroundColor: retro.colors.tint.primary10,
    });
    expect(calendarMarkStyle(retro, 'dashed')).toMatchObject({
      borderStyle: 'dashed',
      borderColor: retro.colors.accent.primary,
    });
  });
});
