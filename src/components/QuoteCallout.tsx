import { Quote } from 'lucide-react-native';
import { type StyleProp, Text, type ViewStyle } from 'react-native';

import { SkinBox } from '../skin/SkinBox';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SKIN_BOX_TONES } from '../theme/skinBox';

export type QuoteCalloutProps = {
  text: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedQuoteCallout({ text, className, style }: QuoteCalloutProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();

  if (!text.trim()) {
    return null;
  }

  const ink = skin.tones[SKIN_BOX_TONES.info].ink;

  return (
    <SkinBox
      tone="info"
      className={className ? `px-5 py-4 ${className}` : 'px-5 py-4'}
      style={style}
    >
      <Quote size={18} color={ink} fill={ink} style={{ marginBottom: theme.spacing.margin.xs }} />
      <Text className="text-base font-semibold leading-6 text-text-primary">{text.trim()}</Text>
    </SkinBox>
  );
}

export const QuoteCallout = overridable('QuoteCallout', PlatedQuoteCallout);
