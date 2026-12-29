import { type StyleProp, Text, type TextStyle, type ViewStyle } from 'react-native';

import { SkinBox } from '../skin/SkinBox';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SKIN_BOX_TONES, type SkinBoxTone } from '../theme/skinBox';

export type SkinTagProps = {
  label: string;
  tone: SkinBoxTone;
  displayFontOnPlated?: boolean;
  className?: string;
  textClassName?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  flatClassName?: string;
  flatStyle?: StyleProp<ViewStyle>;
  flatTextStyle?: StyleProp<TextStyle>;
};

function PlatedSkinTag({
  label,
  tone,
  displayFontOnPlated = true,
  className = 'rounded-tag px-2 py-1',
  textClassName = 'text-xs font-semibold',
  style,
  textStyle,
}: SkinTagProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const displayFont = useDisplayFont();
  const ink = tone === 'neutral' ? theme.colors.text.primary : skin.tones[SKIN_BOX_TONES[tone]].ink;

  return (
    <SkinBox tone={tone} className={className} style={style}>
      <Text
        className={textClassName}
        style={[{ color: ink }, textStyle, displayFontOnPlated ? displayFont : undefined]}
      >
        {label}
      </Text>
    </SkinBox>
  );
}

export const SkinTag = overridable('SkinTag', PlatedSkinTag);
