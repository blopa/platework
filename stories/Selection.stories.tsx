import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Dumbbell, Footprints, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import {
  CheckRadioBox,
  Chip,
  ChoiceList,
  OptionCard,
  RadioCard,
  SegmentedControl,
  Switch,
  ToggleInput,
  WeekdayPicker,
} from '../src';
import { Frame } from './Frame';

const meta = { title: 'Selection/Controls' } satisfies Meta;

export default meta;

function Toggles() {
  const [period, setPeriod] = useState('week');
  const [level, setLevel] = useState('easy');
  const [reminders, setReminders] = useState(true);
  const [days, setDays] = useState([0, 2, 4]);

  return (
    <Frame>
      <SegmentedControl
        options={[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
      <View className="flex-row items-center gap-2">
        <Chip label="Easy" selected={level === 'easy'} onPress={() => setLevel('easy')} />
        <Chip label="Hard" selected={level === 'hard'} onPress={() => setLevel('hard')} />
        <Switch accessibilityLabel="Reminders" value={reminders} onValueChange={setReminders} />
      </View>
      <WeekdayPicker
        days={['M', 'T', 'W', 'T', 'F', 'S', 'S']}
        selectedDays={days}
        onToggleDay={(day) =>
          setDays(days.includes(day) ? days.filter((d) => d !== day) : [...days, day])
        }
      />
      <CheckRadioBox
        label="Keep me signed in"
        description="On this device only"
        value={reminders}
        onValueChange={setReminders}
      />
      <ToggleInput
        items={[
          {
            key: 'reminders',
            label: 'Reminders',
            subtitle: 'Every morning',
            value: reminders,
            onValueChange: setReminders,
          },
        ]}
      />
    </Frame>
  );
}

function Cards() {
  const [choice, setChoice] = useState('lift');
  const [plan, setPlan] = useState('free');

  return (
    <Frame>
      <ChoiceList
        choices={[
          {
            key: 'lift',
            title: 'Lifting',
            subtitle: 'Sets and reps',
            selected: choice === 'lift',
            onPress: () => setChoice('lift'),
          },
          {
            key: 'run',
            title: 'Running',
            subtitle: 'Distance and pace',
            selected: choice === 'run',
            onPress: () => setChoice('run'),
          },
        ]}
        action={{ title: 'Add your own', icon: Plus, onPress: () => {} }}
      />
      <RadioCard
        title="Free"
        price="$0"
        points={[
          { kind: 'plus', text: 'Everything on your device' },
          { kind: 'minus', text: 'No sync' },
        ]}
        selected={plan === 'free'}
        onPress={() => setPlan('free')}
      />
      <RadioCard
        title="Pro"
        badge="New"
        price="$4"
        points={[{ kind: 'plus', text: 'Sync between devices' }]}
        selected={plan === 'pro'}
        onPress={() => setPlan('pro')}
      />
      <OptionCard
        icon={<Dumbbell size={20} color="#888" />}
        title="Start from a template"
        description="Pick one of ours"
        isRecommended
        onPress={() => {}}
      />
      <OptionCard
        icon={<Footprints size={20} color="#888" />}
        title="Start empty"
        description="Build it as you go"
        onPress={() => {}}
      />
    </Frame>
  );
}

export const ChipsAndToggles: StoryObj = { render: () => <Toggles /> };

export const ChoiceCards: StoryObj = { render: () => <Cards /> };
