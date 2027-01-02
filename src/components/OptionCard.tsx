import { ChevronRight } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { useTheme } from '../hooks/useTheme';
import { PlatedOptionCard, PlatedOptionTile } from '../skin/PlatedOptionRow';
import { ChevronIndicator } from './ChevronIndicator';

export type OptionCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  onPress: () => void;
  isRecommended?: boolean;
  isSelected?: boolean;
  disabled?: boolean;
  showChevron?: boolean;
  index?: number;
};

function PlatedOption({
  icon,
  title,
  description,
  onPress,
  isRecommended = false,
  isSelected = false,
  disabled = false,
  showChevron = true,
  index = 0,
}: OptionCardProps) {
  const theme = useTheme();
  const displayFont = useDisplayFont();
  const isActive = isRecommended || isSelected;

  return (
    <PlatedOptionCard
      index={index}
      selected={isActive}
      still={disabled}
      dimmed={disabled}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected, disabled }}
      onPress={disabled ? undefined : onPress}
    >
      {({ ink, inkSoft }) => (
        <>
          <PlatedOptionTile index={index} art={icon} />
          <View className="min-w-0 flex-1">
            <Text className="text-lg font-bold" style={[displayFont, { color: ink }]}>
              {title}
            </Text>
            <Text className="text-xs" style={{ color: inkSoft }}>
              {description}
            </Text>
          </View>
          {showChevron && !disabled ? (
            <ChevronIndicator icon={ChevronRight} size={theme.iconSize.md} color={ink} />
          ) : null}
        </>
      )}
    </PlatedOptionCard>
  );
}

export const OptionCard = overridable('OptionCard', PlatedOption);
