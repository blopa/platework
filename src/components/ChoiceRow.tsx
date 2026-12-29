import type { LucideIcon } from 'lucide-react-native';
import { Text } from 'react-native';

import { overridable } from '../config/overridable';
import { PlatedOptionCard, PlatedOptionTile } from '../skin/PlatedOptionRow';

export type ChoiceRowProps = {
  index: number;
  title: string;
  tileIcon: LucideIcon;
  disabled?: boolean;
  onPress: () => void;
};

function PlatedChoiceRow({ index, title, tileIcon, disabled = false, onPress }: ChoiceRowProps) {
  return (
    <PlatedOptionCard
      index={index}
      selected={false}
      dimmed={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
    >
      {({ ink }) => (
        <>
          <PlatedOptionTile index={index} icon={tileIcon} />
          <Text className="min-w-0 flex-1 text-base font-semibold" style={{ color: ink }}>
            {title}
          </Text>
        </>
      )}
    </PlatedOptionCard>
  );
}

export const ChoiceRow = overridable('ChoiceRow', PlatedChoiceRow);
