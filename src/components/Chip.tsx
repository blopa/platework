import { Check, type LucideIcon } from 'lucide-react-native';
import { Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { useHaptics } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { plateReserveStyle, SkinSurface } from '../skin/SkinSurface';
import { usePressTravel } from '../skin/usePressTravel';
import type { ToneName } from '../theme/skin';
import { choiceProps, type ChoiceRole } from './choiceProps';

export type ChipVariant = 'outline' | 'solid' | 'speech' | 'tab';

export type ChipRole = ChoiceRole;

export type ChipIdleStyle = 'framed' | 'framedOnTint';

export type ChipProps = {
  label: string;
  onPress?: () => void;
  selected?: boolean;
  variant?: ChipVariant;
  role?: ChipRole;
  icon?: LucideIcon;
  platedTone?: Exclude<ToneName, 'dark'>;
  disabled?: boolean;
  checkmark?: boolean;
  idleStyle?: ChipIdleStyle;
  accessibilityLabel?: string;
  testID?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedChipRoot(props: ChipProps) {
  const isIdleBareTab = props.variant === 'tab' && !props.selected && props.idleStyle === undefined;

  return isIdleBareTab ? <PlatedIdleTab {...props} /> : <PlatedChip {...props} />;
}

export const Chip = overridable('Chip', PlatedChipRoot);

function PlatedChip({
  label,
  onPress,
  selected = false,
  variant = 'outline',
  role = 'radio',
  icon: Icon,
  platedTone,
  disabled = false,
  checkmark = false,
  accessibilityLabel,
  testID,
  className,
  style,
}: ChipProps) {
  const haptics = useHaptics();
  const theme = useTheme();
  const skin = usePlatedSkin();
  const displayFont = useDisplayFont();
  const press = usePressTravel();
  const isSpeech = variant === 'speech';
  const isTab = variant === 'tab';
  const drawsPlate = (selected || Boolean(platedTone)) && !disabled;
  const tone: ToneName = platedTone ?? (drawsPlate ? 'primary' : 'dark');

  let ink = skin.tones[tone].ink;
  if (disabled && !platedTone) {
    ink = theme.colors.text.tertiary;
  }

  const faceClassName = `${platedTone ? 'min-h-11' : 'min-h-9'} flex-row items-center justify-center ${
    isTab ? 'px-4' : 'px-3'
  } ${isSpeech ? 'max-w-full gap-2 py-2' : 'gap-1.5'}`;

  return (
    <Pressable
      {...choiceProps(role, selected, onPress, disabled, haptics.selection)}
      accessibilityLabel={accessibilityLabel}
      aria-disabled={disabled}
      disabled={disabled}
      onPressIn={drawsPlate ? press.onPressIn : undefined}
      onPressOut={drawsPlate ? press.onPressOut : undefined}
      testID={testID}
      hitSlop={4}
      className={`${platedTone ? 'min-h-11' : 'min-h-9'} min-w-9 flex-row items-center justify-center ${
        !drawsPlate && !disabled ? 'active:opacity-70' : ''
      } ${className ?? ''}`}
      style={[
        disabled && platedTone ? { opacity: 0.5 } : undefined,
        isTab && !selected ? plateReserveStyle(skin, 'sm') : undefined,
        style,
      ]}
    >
      <SkinSurface
        tone={tone}
        plate={drawsPlate ? 'sm' : 'none'}
        tier="rect"
        radius={isSpeech ? theme.borderRadius.card : theme.borderRadius.control}
        press={drawsPlate ? press.progress : undefined}
        testID={testID ? `${testID}-surface` : undefined}
        faceClassName={faceClassName}
        faceStyle={isSpeech ? { borderBottomLeftRadius: theme.borderRadius.tag } : undefined}
      >
        {Icon ? <Icon size={theme.iconSize.sm} color={ink} /> : null}
        <Text
          className={`text-sm ${platedTone ? 'font-semibold' : 'font-medium'} ${isSpeech ? 'shrink' : ''}`}
          style={[platedTone ? displayFont : undefined, { color: ink }]}
        >
          {label}
        </Text>
        {checkmark && selected ? <Check size={theme.iconSize.sm} color={ink} /> : null}
      </SkinSurface>
    </Pressable>
  );
}

function PlatedIdleTab({
  label,
  onPress,
  role = 'radio',
  icon: Icon,
  disabled = false,
  accessibilityLabel,
  testID,
  className,
  style,
}: ChipProps) {
  const haptics = useHaptics();
  const theme = useTheme();
  const skin = usePlatedSkin();
  const ink = disabled ? theme.colors.text.tertiary : theme.colors.text.secondary;

  return (
    <Pressable
      {...choiceProps(role, false, onPress, disabled, haptics.selection)}
      accessibilityLabel={accessibilityLabel}
      aria-disabled={disabled}
      disabled={disabled}
      testID={testID}
      hitSlop={4}
      className={`min-h-9 min-w-9 flex-row items-center justify-center ${
        disabled ? 'opacity-50' : 'active:opacity-70'
      } ${className ?? ''}`}
      style={style ? [plateReserveStyle(skin, 'sm'), style] : plateReserveStyle(skin, 'sm')}
    >
      <View className="min-h-9 flex-row items-center justify-center gap-1.5 px-4">
        {Icon ? <Icon size={theme.iconSize.sm} color={ink} /> : null}
        <Text className="text-sm font-medium" style={{ color: ink }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
