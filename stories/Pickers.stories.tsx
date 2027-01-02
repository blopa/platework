import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useState } from 'react';

import { CalendarMonth, HeightPicker, TimePicker, WheelPicker } from '../src';
import { Frame } from './Frame';

const meta = { title: 'Inputs/Pickers' } satisfies Meta;

export default meta;

// January 2027 starts on a Friday; the app works the days out, the library draws them.
const DAYS = Array.from({ length: 35 }, (_, index) => {
  const date = new Date(2027, 0, index - 3);

  return {
    key: date.toDateString(),
    label: String(date.getDate()),
    inMonth: date.getMonth() === 0,
    day: date.getDate(),
  };
});

function Calendar() {
  const [selected, setSelected] = useState(new Date(2027, 0, 14).toDateString());

  return (
    <Frame>
      <CalendarMonth
        monthLabel="January 2027"
        onMonthPress={() => {}}
        onPrevious={() => {}}
        onNext={() => {}}
        weekdayLabels={['M', 'T', 'W', 'T', 'F', 'S', 'S']}
        days={DAYS.map(({ day, ...item }) => ({
          ...item,
          isToday: item.inMonth && day === 2,
          selected: item.key === selected,
          disabled: false,
          mark: item.inMonth && [5, 7, 12].includes(day) ? 'filled' : undefined,
        }))}
        onDayPress={setSelected}
        legend={[{ mark: 'filled', label: 'Trained' }]}
      />
    </Frame>
  );
}

function Wheels() {
  const [index, setIndex] = useState(2);
  const [time, setTime] = useState(new Date(2027, 0, 2, 7, 30));
  const [height, setHeight] = useState(70);

  return (
    <Frame>
      <WheelPicker items={['4', '6', '8', '10', '12']} selectedIndex={index} onSelect={setIndex} />
      <TimePicker
        value={time}
        onChange={setTime}
        labels={{
          caption: 'Start at',
          now: 'Now',
          hours: 'Hours',
          minutes: 'Minutes',
          am: 'AM',
          pm: 'PM',
        }}
      />
      <HeightPicker
        value={height}
        onChange={setHeight}
        labels={{ caption: 'Your height', feet: 'ft', inches: 'in' }}
      />
    </Frame>
  );
}

export const Month: StoryObj = { render: () => <Calendar /> };

export const WheelsAndTime: StoryObj = { render: () => <Wheels /> };
