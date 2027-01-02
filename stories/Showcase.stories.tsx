import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Dumbbell, Flame, Heart, Settings } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import {
  BackButton,
  Button,
  Chip,
  GenericCard,
  IconButton,
  ListGroup,
  ListRow,
  PlatedBandCard,
  PlatedStatTile,
  ProgressBar,
  SectionLabel,
  SegmentedControl,
  SkinTag,
  Slider,
  StepperInput,
  StickerText,
  Switch,
  TextInput,
} from '../src';
import { Frame } from './Frame';

const meta = { title: 'Showcase/Workout screen', tags: ['!autodocs'] } satisfies Meta;

export default meta;

function Screen() {
  const [tab, setTab] = useState('today');
  const [name, setName] = useState('');
  const [reps, setReps] = useState(8);
  const [effort, setEffort] = useState(60);
  const [reminders, setReminders] = useState(true);

  return (
    <View className="items-center p-4">
      <Frame width={390}>
        <View className="flex-row items-center justify-between">
          <BackButton onPress={() => {}} />
          <StickerText size={26}>platework</StickerText>
          <IconButton icon={Settings} accessibilityLabel="Settings" onPress={() => {}} />
        </View>
        <SegmentedControl
          options={[
            { label: 'Today', value: 'today' },
            { label: 'History', value: 'history' },
          ]}
          value={tab}
          onValueChange={setTab}
        />
        <View className="flex-row gap-3">
          <PlatedStatTile tone="cyan" label="Sets" value="12" icon={Dumbbell} />
          <PlatedStatTile tone="pink" label="Energy" value="420" unit="kcal" icon={Flame} />
        </View>
        <PlatedBandCard tone="yellow" title="Upper body" subtitle="4 exercises">
          <View className="gap-3 p-4">
            <ProgressBar percent={effort} />
            <View className="flex-row flex-wrap gap-2">
              <SkinTag label="Chest" tone="primary" />
              <SkinTag label="Back" tone="neutral" />
            </View>
          </View>
        </PlatedBandCard>
        <GenericCard>
          <View className="gap-4 p-4">
            <SectionLabel>Details</SectionLabel>
            <TextInput label="Name" value={name} onChangeText={setName} placeholder="Monday" />
            <StepperInput
              label="Reps"
              value={reps}
              onChangeValue={setReps}
              onIncrement={() => setReps(reps + 1)}
              onDecrement={() => setReps(reps - 1)}
            />
            <Slider value={effort} min={0} max={100} onChange={setEffort} />
            <View className="flex-row items-center gap-2">
              <Chip label="Easy" selected onPress={() => {}} />
              <Chip label="Hard" onPress={() => {}} />
              <Switch
                accessibilityLabel="Reminders"
                value={reminders}
                onValueChange={setReminders}
              />
            </View>
          </View>
        </GenericCard>
        <ListGroup title="More">
          <ListRow variant="grouped" title="Health" icon={Heart} onPress={() => {}} />
          <ListRow variant="grouped" title="Settings" icon={Settings} onPress={() => {}} />
        </ListGroup>
        <Button label="Start workout" width="full" size="lg" onPress={() => {}} />
        <Button label="Not today" width="full" variant="outline" onPress={() => {}} />
      </Frame>
    </View>
  );
}

export const WorkoutScreen: StoryObj = { render: () => <Screen /> };
