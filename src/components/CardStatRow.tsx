import { type StyleProp, Text, type TextStyle, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type CardStat = { label: string; value: string; labelColor?: string };

export type CardStatRowProps = {
  stats: CardStat[];
  valueStyle?: StyleProp<TextStyle>;
  compact?: boolean;
};

export type CardStatRowLook = {
  rowClass: string;
  rowStyle?: ViewStyle;
  divider: { color: string; width: number };
  cellClass: string;
  labelClass: string;
  labelColor: (stat: CardStat) => TextStyle | undefined;
  valueClass: string;
  valueFont?: TextStyle;
};

export function CardStatCells({
  stats,
  valueStyle,
  look,
}: Pick<CardStatRowProps, 'stats' | 'valueStyle'> & { look: CardStatRowLook }) {
  const theme = useTheme();

  return (
    <View className={`flex-row flex-wrap ${look.rowClass}`} style={look.rowStyle}>
      {stats.map((stat, index) => (
        <View
          key={stat.label}
          className={`grow items-center ${look.cellClass}`}
          style={{
            borderLeftColor: look.divider.color,
            borderLeftWidth: index > 0 ? look.divider.width : 0,
          }}
        >
          <Text className={look.labelClass} style={look.labelColor(stat)}>
            {stat.label}
          </Text>
          <Text
            className={look.valueClass}
            style={[{ color: theme.colors.text.primary }, look.valueFont, valueStyle]}
          >
            {stat.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

function PlatedCardStatRow({ stats, valueStyle, compact = false }: CardStatRowProps) {
  const skin = usePlatedSkin();
  const displayFont = useDisplayFont();

  return (
    <CardStatCells
      stats={stats}
      valueStyle={valueStyle}
      look={{
        rowClass: '',
        rowStyle: undefined,
        divider: { color: skin.tones.dark.outline, width: skin.outline.regular },
        cellClass: compact ? 'px-0.5 py-3' : 'px-1 py-3',
        labelClass: 'text-center text-xs font-semibold text-text-secondary',
        labelColor: () => undefined,
        valueClass: `pr-1 text-center tabular-nums ${compact ? 'text-sm' : 'text-base'}`,
        valueFont: displayFont,
      }}
    />
  );
}

export const CardStatRow = overridable('CardStatRow', PlatedCardStatRow);
