import { fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { TimePicker } from '../../src/components/TimePicker';
import { TimePicker as WebTimePicker } from '../../src/components/TimePicker.web';
import { timeControls, type TimePickerProps } from '../../src/components/timePickerParts';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('react-native', () => {
  const { createElement, forwardRef, useImperativeHandle } = jest.requireActual('react');
  const ScrollView = forwardRef((props: { children: ReactNode }, ref: unknown) => {
    useImperativeHandle(ref, () => ({ scrollTo: () => {} }));

    return createElement('div', null, props.children);
  });

  return { ...jest.requireActual('react-native'), ScrollView };
});

const labels = {
  caption: 'Start time',
  now: 'Now',
  hours: 'Hours',
  minutes: 'Minutes',
  am: 'a.m.',
  pm: 'p.m.',
};

const at = (hours: number, minutes: number) => new Date(2020, 0, 15, hours, minutes);

const controlsFor = (value: Date) => {
  const onChange = jest.fn();

  return { onChange, ...timeControls({ value, onChange }) };
};

beforeEach(() => {
  jest.useFakeTimers().setSystemTime(new Date(2026, 5, 2, 16, 34, 56, 789));
});

afterEach(() => {
  jest.useRealTimers();
});

describe('timeControls', () => {
  it('reads midnight and noon as twelve', () => {
    expect(controlsFor(at(0, 5))).toMatchObject({ clock: '12:05', isPm: false, hourIndex: 11 });
    expect(controlsFor(at(12, 0))).toMatchObject({ clock: '12:00', isPm: true, hourIndex: 11 });
  });

  it.each([
    [at(16, 10), 0, at(13, 10)],
    [at(16, 10), 11, at(12, 10)],
    [at(4, 10), 11, at(0, 10)],
  ])('keeps the period when the hour changes (%s, row %i)', (value, index, expected) => {
    const { selectHour, onChange } = controlsFor(value);
    selectHour(index);
    expect(onChange).toHaveBeenCalledWith(expected);
  });

  it('keeps the hour when the minute or the period changes', () => {
    const { selectMinute, selectPeriod, onChange } = controlsFor(at(16, 10));
    selectMinute(45);
    selectPeriod(false);
    expect(onChange.mock.calls).toEqual([[at(16, 45)], [at(4, 10)]]);
  });

  it('takes the current time of day on the same date, without seconds', () => {
    const { selectNow, onChange } = controlsFor(at(4, 10));
    selectNow();
    expect(onChange).toHaveBeenCalledWith(at(16, 34));
  });
});

describe.each<[string, (props: TimePickerProps) => ReactNode, Parameters<typeof createTheme>]>([
  ['native plated', TimePicker, ['kinetic-retro']],
  ['native flat', TimePicker, ['kinetic-depth', { isPlated: false }]],
  ['web', WebTimePicker, ['kinetic-retro']],
])('%s TimePicker', (_name, Picker, theme) => {
  const renderPicker = () => {
    const onChange = jest.fn();
    renderWithTheme(
      createTheme(...theme),
      <Picker value={at(4, 10)} onChange={onChange} labels={labels} />
    );

    return onChange;
  };

  it('shows the time and the given labels', () => {
    renderPicker();

    expect(screen.getByText('04:10')).toBeTruthy();
    for (const label of Object.values(labels)) {
      expect(screen.getByText(label)).toBeTruthy();
    }
  });

  it('reports a pressed hour and minute', () => {
    const onChange = renderPicker();

    fireEvent.click(screen.getAllByText('05')[0]);
    fireEvent.click(screen.getByText('45'));
    expect(onChange.mock.calls).toEqual([[at(5, 10)], [at(4, 45)]]);
  });

  it('reports the other period and the current time', () => {
    const onChange = renderPicker();

    fireEvent.click(screen.getByText(labels.pm));
    fireEvent.click(screen.getByText(labels.now));
    expect(onChange.mock.calls).toEqual([[at(16, 10)], [at(16, 34)]]);
  });
});
