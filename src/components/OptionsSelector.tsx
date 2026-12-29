import { memo, type ReactElement, useCallback, useMemo } from 'react';
import { Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useIsCramped } from '../hooks/useIsCramped';
import { useTheme } from '../hooks/useTheme';
import { PlatedOptionCard, PlatedOptionIndicator, PlatedOptionTile } from '../skin/PlatedOptionRow';
import type { SelectorOption } from './OptionsMultiSelector/utils';

export type OptionsSelectorProps<T extends string | number> = {
  title: string;
  options: SelectorOption<T>[];
  selectedId?: T;
  onSelect: (id: T) => void;
  disabled?: boolean;
};

export type OptionsSelectorRowProps = {
  option: SelectorOption<string | number>;
  index: number;
  selected: boolean;
  showTile: boolean;
  onPress: () => void;
  disabled?: boolean;
};

function PlatedOptionsSelectorRow({
  option,
  index,
  selected,
  showTile,
  onPress,
  disabled,
}: OptionsSelectorRowProps) {
  const theme = useTheme();

  return (
    <PlatedOptionCard
      index={index}
      selected={selected}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityLabel={option.label}
      accessibilityState={{ checked: selected, disabled }}
      aria-checked={selected}
      aria-disabled={disabled}
    >
      {({ ink, inkSoft }) => (
        <>
          {showTile ? (
            <PlatedOptionTile index={index} icon={option.icon} imageUrl={option.imageUrl} />
          ) : null}
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text
              style={{
                fontSize: theme.typography.fontSize.base,
                fontWeight: theme.typography.fontWeight.bold,
                color: ink,
              }}
            >
              {option.label}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSize.xs,
                color: inkSoft,
                marginTop: theme.spacing.padding.xsHalf,
              }}
            >
              {option.description}
            </Text>
          </View>
          <PlatedOptionIndicator selected={selected} round />
        </>
      )}
    </PlatedOptionCard>
  );
}

const OptionsSelectorRow = overridable('OptionsSelector.Row', PlatedOptionsSelectorRow);

export const OptionsSelectorItem = memo(
  <T extends string | number>({
    option,
    index,
    isSelected,
    onSelect,
    disabled,
  }: {
    option: SelectorOption<T>;
    index: number;
    isSelected: boolean;
    onSelect: (id: T) => void;
    disabled?: boolean;
  }) => {
    const cramped = useIsCramped();
    const showTile = !cramped || Boolean(option.imageUrl?.trim());
    const handlePress = useCallback(() => {
      onSelect(option.id);
    }, [option.id, onSelect]);

    return (
      <OptionsSelectorRow
        option={option}
        index={index}
        selected={isSelected}
        showTile={showTile}
        onPress={handlePress}
        disabled={disabled}
      />
    );
  }
) as <T extends string | number>(props: {
  option: SelectorOption<T>;
  index: number;
  isSelected: boolean;
  onSelect: (id: T) => void;
  disabled?: boolean;
}) => ReactElement;

export function OptionsSelector<T extends string | number>({
  title,
  options,
  selectedId,
  onSelect,
  disabled,
}: OptionsSelectorProps<T>) {
  const theme = useTheme();
  const stableOnSelect = useCallback(
    (id: T) => {
      onSelect(id);
    },
    [onSelect]
  );

  const optionItems = useMemo(
    () =>
      options.map((option, index) => (
        <OptionsSelectorItem
          key={option.id}
          option={option}
          index={index}
          isSelected={selectedId === option.id}
          onSelect={stableOnSelect}
          disabled={disabled}
        />
      )),
    [options, selectedId, stableOnSelect, disabled]
  );

  return (
    <View accessibilityRole="radiogroup">
      <Text
        accessibilityRole="header"
        style={{
          fontSize: theme.typography.fontSize.xs,
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.text.secondary,
          marginBottom: theme.spacing.padding.base,
          paddingHorizontal: theme.spacing.padding.xs,
        }}
      >
        {title}
      </Text>
      <View style={{ gap: theme.spacing.gap.md }}>{optionItems}</View>
    </View>
  );
}
