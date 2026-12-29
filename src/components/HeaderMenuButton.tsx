import { useLabels } from '../config/hooks';
import { MoreVertical } from 'lucide-react-native';

import { IconButton, type IconButtonSize } from './IconButton';
import { useTheme } from '../hooks/useTheme';

type HeaderMenuButtonProps = {
  onPress: () => void;
  accessibilityLabel?: string;
  flatInk?: string;
  size?: IconButtonSize;
  testID?: string;
};

export function HeaderMenuButton({
  onPress,
  accessibilityLabel,
  flatInk,
  size,
  testID,
}: HeaderMenuButtonProps) {
  const theme = useTheme();
  const labels = useLabels();

  return (
    <IconButton
      icon={MoreVertical}
      variant="header"
      size={size}
      flatInk={flatInk ?? theme.colors.text.secondary}
      accessibilityLabel={accessibilityLabel ?? labels.moreOptions}
      onPress={onPress}
      testID={testID}
    />
  );
}
