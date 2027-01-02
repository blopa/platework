import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Dumbbell, Flame } from 'lucide-react-native';
import { View } from 'react-native';

import {
  PageIndicators,
  PlatedStatTile,
  ProgressBar,
  ProgressIndicator,
  SkeletonLoader,
  StatCard,
  StepProgressBar,
  StickerText,
} from '../src';
import { Frame } from './Frame';

const meta = { title: 'Stats/Numbers and progress' } satisfies Meta;

export default meta;

export const Tiles: StoryObj = {
  render: () => (
    <Frame>
      <StickerText size={26}>This week</StickerText>
      <View className="flex-row gap-3">
        <PlatedStatTile tone="cyan" label="Sets" value="12" icon={Dumbbell} />
        <PlatedStatTile tone="pink" label="Energy" value="420" unit="kcal" icon={Flame} />
      </View>
      <View className="flex-row gap-3">
        <StatCard
          title="Volume"
          value="8,240"
          unit="kg"
          change="+4%"
          changeType="positive"
          icon={Dumbbell}
          iconColor="#888"
        />
      </View>
    </Frame>
  ),
};

export const Progress: StoryObj = {
  render: () => (
    <Frame>
      <ProgressBar percent={25} />
      <ProgressBar percent={70} />
      <StepProgressBar current={2} total={4} />
      <PageIndicators totalPages={4} currentPage={1} />
      <SkeletonLoader width="100%" height={48} />
      <ProgressIndicator message="Syncing" />
    </Frame>
  ),
};
