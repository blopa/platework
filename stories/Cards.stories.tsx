import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Bell, Dumbbell, Heart, Inbox, Settings, User } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';

import {
  Accordion,
  EmptyStateCard,
  GenericCard,
  InfoCard,
  ListGroup,
  ListRow,
  MenuList,
  PlatedBandCard,
  ProgressBar,
  QuoteCallout,
  SettingsCard,
  SkinTag,
  useTheme,
} from '../src';
import { Frame } from './Frame';

const meta = { title: 'Cards/Cards and lists' } satisfies Meta;

export default meta;

function Body({ children }: { children: string }) {
  const theme = useTheme();

  return <Text style={{ color: theme.colors.text.primary, padding: 16 }}>{children}</Text>;
}

function Surfaces() {
  const [open, setOpen] = useState(true);

  return (
    <Frame>
      <PlatedBandCard tone="yellow" title="Upper body" subtitle="4 exercises">
        <View className="gap-3 p-4">
          <ProgressBar percent={60} />
          <View className="flex-row flex-wrap gap-2">
            <SkinTag label="Chest" tone="primary" />
            <SkinTag label="Back" tone="neutral" />
          </View>
        </View>
      </PlatedBandCard>
      <GenericCard>
        <Body>A generic card takes whatever you put in it.</Body>
      </GenericCard>
      <InfoCard
        variant="accent"
        icon={Bell}
        label="Tip"
        message="Warm up before your first working set."
      />
      <QuoteCallout text="The last rep is the one that counts." />
      <Accordion title="Details" count={2} isOpen={open} onToggle={() => setOpen(!open)}>
        <Body>Hidden until the header is tapped.</Body>
      </Accordion>
    </Frame>
  );
}

export const Cards: StoryObj = { render: () => <Surfaces /> };

export const Lists: StoryObj = {
  render: () => (
    <Frame>
      <ListGroup title="Account" footer="Only you can see these.">
        <ListRow variant="grouped" title="Profile" icon={User} onPress={() => {}} />
        <ListRow variant="grouped" title="Health" icon={Heart} value="On" onPress={() => {}} />
      </ListGroup>
      <ListRow title="Notifications" subtitle="Daily at 8:00" icon={Bell} onPress={() => {}} />
      <SettingsCard
        icon={<Settings size={20} color="#888" />}
        title="Preferences"
        subtitle="Units and language"
        onPress={() => {}}
      />
      <MenuList
        items={[
          { icon: Dumbbell, title: 'Edit workout', onPress: () => {} },
          { icon: Inbox, title: 'Archive', destructive: true, onPress: () => {} },
        ]}
      />
    </Frame>
  ),
};

export const EmptyState: StoryObj = {
  render: () => (
    <Frame>
      <EmptyStateCard
        icon={Inbox}
        title="No workouts yet"
        description="The ones you log show up here."
        buttonLabel="Log one"
        onButtonPress={() => {}}
      />
    </Frame>
  ),
};
