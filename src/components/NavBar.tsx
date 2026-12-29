import type { ReactNode } from 'react';
import { type LayoutChangeEvent, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type NavBarProps = {
  bottomInset: number;
  visible?: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
  children: ReactNode;
};

export type NavBarFrameProps = NavBarProps & { visible: boolean };

export function NavBarBox({
  bottomInset,
  visible,
  onLayout,
  children,
  rowPadding,
  style,
}: NavBarFrameProps & { rowPadding: string; style?: ViewStyle }) {
  const theme = useTheme();

  return (
    <View
      className="border-t border-border-dark"
      onLayout={onLayout}
      style={{
        backgroundColor: theme.colors.background.card,
        paddingBottom: bottomInset,
        ...(visible ? null : { display: 'none' }),
        ...style,
      }}
    >
      <View className={`relative flex-row items-stretch py-2 ${rowPadding}`}>{children}</View>
    </View>
  );
}

function PlatedNavBarFrame(props: NavBarFrameProps) {
  const skin = usePlatedSkin();

  return (
    <NavBarBox
      {...props}
      rowPadding="px-0.5"
      style={{ borderTopWidth: skin.outline.strong, borderTopColor: skin.tones.dark.outline }}
    />
  );
}

const NavBarFrame = overridable('NavBar.Frame', PlatedNavBarFrame);

export function NavBar({ visible = true, ...props }: NavBarProps) {
  return <NavBarFrame {...props} visible={visible} />;
}
