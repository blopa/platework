import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Camera, Home, Settings, User } from 'lucide-react-native';
import { useState } from 'react';

import { HeaderBar, IconButton, NavBar, NavBarCenterButton, NavBarItem } from '../src';
import { Frame } from './Frame';

const meta = { title: 'Navigation/Bars' } satisfies Meta;

export default meta;

function Bars() {
  const [tab, setTab] = useState('home');

  return (
    <Frame>
      <HeaderBar
        title="Workouts"
        subtitle="This week"
        onBack={() => {}}
        actions={<IconButton icon={Settings} accessibilityLabel="Settings" onPress={() => {}} />}
      />
      <NavBar bottomInset={0}>
        <NavBarItem
          icon={Home}
          label="Home"
          active={tab === 'home'}
          onPress={() => setTab('home')}
        />
        <NavBarCenterButton
          icon={Camera}
          accessibilityLabel="Take a photo"
          active={false}
          onPress={() => {}}
        />
        <NavBarItem
          icon={User}
          label="Profile"
          active={tab === 'profile'}
          onPress={() => setTab('profile')}
        />
      </NavBar>
    </Frame>
  );
}

export const HeaderAndNavBar: StoryObj = { render: () => <Bars /> };
