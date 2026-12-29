import './global.css';

import { Dumbbell, Flame, Heart, Settings } from 'lucide-react-native';
import {
  BackButton,
  Button,
  type ButtonProps,
  Chip,
  GenericCard,
  IconButton,
  isPlated,
  ListGroup,
  ListRow,
  MemphisBackground,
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
  type ThemeConfig,
  type ThemeId,
  ThemeProvider,
  ToggleInput,
  useTheme,
} from 'platework';
import { expoFontLoader } from 'platework/expo';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

type Look = 'plated' | 'rounded' | 'flat';

const THEMES: { label: string; value: ThemeId }[] = [
  { label: 'Scope', value: 'kinetic-scope' },
  { label: 'Retro', value: 'kinetic-retro' },
  { label: 'Light', value: 'kinetic-light' },
];

const LOOKS: { label: string; value: Look }[] = [
  { label: 'Plated', value: 'plated' },
  { label: 'Softer', value: 'rounded' },
  { label: 'Own', value: 'flat' },
];

// A host app's own button, used wherever the library draws `Button`.
function PillButton({ label, onPress }: ButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        backgroundColor: theme.colors.accent.primary,
        borderRadius: 999,
        padding: 14,
      }}
    >
      <Text style={{ color: theme.colors.text.onAccent, fontWeight: '600', textAlign: 'center' }}>
        {label}
      </Text>
    </Pressable>
  );
}

// The skin is numbers, so an app can soften the look without replacing a component.
const SOFTER_SKIN = {
  cut: { chamfer: 0, slant: 0, jitter: 0 },
  outline: { regular: 1, strong: 2 },
  plateOffset: { sm: 2, md: 3, lg: 4 },
};

const CONFIG: ThemeConfig = { fontLoader: expoFontLoader };
const OWN_CONFIG: ThemeConfig = { ...CONFIG, overrides: { Button: PillButton } };

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>('kinetic-scope');
  const [look, setLook] = useState<Look>('plated');

  return (
    <ThemeProvider
      themeId={themeId}
      isPlated={look !== 'flat'}
      skin={look === 'rounded' ? SOFTER_SKIN : undefined}
      config={look === 'flat' ? OWN_CONFIG : CONFIG}
    >
      <Screen themeId={themeId} onTheme={setThemeId} look={look} onLook={setLook} />
    </ThemeProvider>
  );
}

function Screen({
  themeId,
  onTheme,
  look,
  onLook,
}: {
  themeId: ThemeId;
  onTheme: (id: ThemeId) => void;
  look: Look;
  onLook: (look: Look) => void;
}) {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [reps, setReps] = useState(8);
  const [effort, setEffort] = useState(60);
  const [reminders, setReminders] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background.primary }}>
      {isPlated(theme.skin) ? <MemphisBackground /> : null}
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          maxWidth: 480,
          padding: 16,
          paddingTop: 48,
          width: '100%',
        }}
      >
        <View className="flex-row items-center justify-between">
          <BackButton onPress={() => undefined} />
          <StickerText size={26}>platework</StickerText>
          <IconButton icon={Settings} accessibilityLabel="Settings" onPress={() => undefined} />
        </View>

        <SegmentedControl
          options={THEMES}
          value={themeId}
          onValueChange={(value) => onTheme(value as ThemeId)}
        />
        <SegmentedControl
          options={LOOKS}
          value={look}
          onValueChange={(value) => onLook(value as Look)}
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
            <View className="flex-row gap-2">
              <Chip label="Easy" selected onPress={() => undefined} />
              <Chip label="Hard" onPress={() => undefined} />
              <Switch
                accessibilityLabel="Reminders"
                value={reminders}
                onValueChange={setReminders}
              />
            </View>
          </View>
        </GenericCard>

        <ListGroup title="More">
          <ListRow variant="grouped" title="Health" icon={Heart} onPress={() => undefined} />
          <ListRow variant="grouped" title="Settings" icon={Settings} onPress={() => undefined} />
        </ListGroup>

        <ToggleInput
          items={[
            {
              key: 'reminders',
              label: 'Reminders',
              value: reminders,
              onValueChange: setReminders,
            },
          ]}
        />

        <Button label="Start workout" width="full" size="lg" onPress={() => undefined} />
        <Button label="Not today" width="full" variant="outline" onPress={() => undefined} />
      </ScrollView>
    </View>
  );
}
