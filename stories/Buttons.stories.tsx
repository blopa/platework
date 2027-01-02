import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Camera, Pencil, Plus, Settings, Share2 } from 'lucide-react-native';
import { View } from 'react-native';

import { ActionButton, BackButton, Button, IconButton, TextButton } from '../src';
import { Frame } from './Frame';

const VARIANTS = ['accent', 'secondary', 'outline', 'gradientCta', 'rose', 'roseOutline'] as const;

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: { label: 'Start workout', onPress: () => {} },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    width: { control: 'inline-radio', options: [undefined, 'full'] },
  },
  render: (args) => (
    <Frame>
      <Button {...args} />
    </Frame>
  ),
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { size: 'lg', width: 'full' } };

export const Variants: Story = {
  render: (args) => (
    <Frame>
      {VARIANTS.map((variant) => (
        <Button {...args} key={variant} variant={variant} label={variant} width="full" />
      ))}
    </Frame>
  ),
};

export const States: Story = {
  render: (args) => (
    <Frame>
      <Button {...args} icon={Plus} label="With an icon" width="full" />
      <Button {...args} loading label="Loading" width="full" />
      <Button {...args} disabled label="Disabled" width="full" />
    </Frame>
  ),
};

export const IconAndTextButtons: Story = {
  render: () => (
    <Frame>
      <View className="flex-row items-center gap-3">
        <BackButton onPress={() => {}} />
        <IconButton icon={Settings} accessibilityLabel="Settings" onPress={() => {}} />
        <IconButton icon={Camera} accessibilityLabel="Camera" onPress={() => {}} />
        <TextButton label="Text button" onPress={() => {}} />
      </View>
      <View className="gap-3">
        <ActionButton tone="accent" label="Edit" icon={Pencil} onPress={() => {}} />
        <ActionButton tone="muted" label="Share" icon={Share2} onPress={() => {}} />
      </View>
    </Frame>
  ),
};
