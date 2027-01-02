import { ReactNode, useState } from 'react';
import {
  Pressable,
  type StyleProp,
  Text,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';

import { overridable } from '../config/overridable';
import { useIsCramped } from '../hooks/useIsCramped';
import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { PlatedList } from '../skin/PlatedList';
import { insetWidth, layoutToggleRow } from '../utils/fitText';
import { PLATED_TRACK_WIDTH, Switch } from './Switch';

export type ToggleItem = {
  key: string;
  label: string;
  subtitle?: string;
  icon?: ReactNode;
  value: boolean;
  onValueChange: (v: boolean) => void;
  disabled?: boolean;
};

export type ToggleInputProps = {
  items: ToggleItem[];
  header?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export type ToggleRowMetrics = {
  switchWidth: number;
  gap: number;
  rowPadding: number;
  paddingVertical: number;
  labelFontWeight: TextStyle['fontWeight'];
  subtitleMarginTop: number;
};

const DEFAULT_ICON_WIDTH = 40;
const MIN_TEXT_SIZE = 12;

export function ToggleRow({ item, metrics }: { item: ToggleItem; metrics?: ToggleRowMetrics }) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const cramped = useIsCramped();
  const { width: rowWidth, fontScale, onLayout: onRowLayout } = useMeasuredWidth();
  const [iconWidth, setIconWidth] = useState(DEFAULT_ICON_WIDTH);
  const switchWidth = metrics?.switchWidth ?? PLATED_TRACK_WIDTH + skin.plateOffset.sm;
  const gap = metrics?.gap ?? theme.spacing.gap.base;
  const rowPadding = metrics?.rowPadding ?? theme.spacing.padding.lg;
  const paddingVertical = metrics?.paddingVertical ?? theme.spacing.padding.base;
  const labelFontWeight = metrics?.labelFontWeight ?? theme.typography.fontWeight.semibold;
  const subtitleMarginTop = metrics?.subtitleMarginTop ?? theme.spacing.padding.xs;

  const { showIcon, stackSwitch, fontSize } = layoutToggleRow(
    item.subtitle ? [item.label, item.subtitle] : [item.label],
    insetWidth(rowWidth, rowPadding),
    {
      fontSize: theme.typography.fontSize.sm,
      minSize: MIN_TEXT_SIZE,
      iconRoom: item.icon ? iconWidth + gap : 0,
      switchRoom: switchWidth + gap,
      dropIcon: cramped,
      fontScale,
    }
  );

  return (
    <Pressable
      accessible={false}
      focusable={false}
      disabled={item.disabled}
      onPress={() => !item.disabled && item.onValueChange(!item.value)}
    >
      {({ pressed }) => (
        <View
          onLayout={onRowLayout}
          style={{
            flexDirection: stackSwitch ? 'column' : 'row',
            alignItems: stackSwitch ? 'stretch' : 'center',
            justifyContent: 'space-between',
            gap,
            paddingHorizontal: rowPadding,
            paddingVertical,
            backgroundColor: pressed ? theme.colors.background.tint : undefined,
            opacity: item.disabled ? 0.4 : 1,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap,
              flexShrink: stackSwitch ? 0 : 1,
              flexGrow: stackSwitch ? 0 : 1,
              minWidth: 0,
            }}
          >
            {showIcon ? (
              <View onLayout={(event) => setIconWidth(event.nativeEvent.layout.width)}>
                {item.icon}
              </View>
            ) : null}
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                style={{
                  fontSize,
                  color: theme.colors.text.primary,
                  fontWeight: labelFontWeight,
                }}
              >
                {item.label}
              </Text>
              {item.subtitle ? (
                <Text
                  style={{
                    fontSize,
                    color: theme.colors.text.secondary,
                    marginTop: subtitleMarginTop,
                  }}
                >
                  {item.subtitle}
                </Text>
              ) : null}
            </View>
          </View>
          <View style={{ flexShrink: 0, alignSelf: stackSwitch ? 'flex-end' : undefined }}>
            <Switch
              accessibilityLabel={item.label}
              disabled={item.disabled}
              value={item.value}
              onValueChange={item.onValueChange}
            />
          </View>
        </View>
      )}
    </Pressable>
  );
}

function PlatedToggleInput({ items, header, style }: ToggleInputProps) {
  const theme = useTheme();

  return (
    <PlatedList
      header={header}
      style={
        style
          ? [{ marginBottom: theme.spacing.padding.base }, style]
          : { marginBottom: theme.spacing.padding.base }
      }
    >
      {items.map((it) => (
        <ToggleRow key={it.key} item={it} />
      ))}
    </PlatedList>
  );
}

export const ToggleInput = overridable('ToggleInput', PlatedToggleInput);
