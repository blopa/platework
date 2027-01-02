import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useState } from 'react';
import { Text as RNText } from 'react-native';

import {
  BigNumberInput,
  NumericInput,
  SecretInput,
  Slider,
  StepperInput,
  TextInput,
  useTheme,
} from '../src';
import { Frame } from './Frame';

const meta = { title: 'Inputs/Fields' } satisfies Meta;

export default meta;

function TextFields() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('not-an-email');
  const [secret, setSecret] = useState('hunter2');

  return (
    <Frame>
      <TextInput label="Name" value={name} onChangeText={setName} placeholder="Monday" />
      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        error="That is not an email address"
      />
      <SecretInput label="Password" value={secret} onChangeText={setSecret} />
    </Frame>
  );
}

function Unit({ children }: { children: string }) {
  const theme = useTheme();

  return <RNText style={{ color: theme.colors.text.secondary }}>{children}</RNText>;
}

function NumberFields() {
  const [reps, setReps] = useState(8);
  const [weight, setWeight] = useState('72.5');
  const [target, setTarget] = useState('2400');
  const [effort, setEffort] = useState(60);

  return (
    <Frame>
      <StepperInput
        label="Reps"
        value={reps}
        onChangeValue={setReps}
        onIncrement={() => setReps(reps + 1)}
        onDecrement={() => setReps(reps - 1)}
      />
      <NumericInput label="Weight" unit="kg" value={weight} onChangeText={setWeight} />
      <BigNumberInput
        label="Daily target"
        value={target}
        onChange={setTarget}
        topRightElement={<Unit>kcal</Unit>}
      />
      <Slider value={effort} min={0} max={100} onChange={setEffort} />
    </Frame>
  );
}

export const Text: StoryObj = { render: () => <TextFields /> };

export const Numbers: StoryObj = { render: () => <NumberFields /> };
