import { ArrowLeft } from 'lucide-react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';

import { IconButton } from './IconButton';

export type BackButtonProps = { onPress: () => void; testID?: string; accessibilityLabel?: string };

function PlatedBackButton({ onPress, testID, accessibilityLabel }: BackButtonProps) {
  const labels = useLabels();

  return (
    <IconButton
      icon={ArrowLeft}
      variant="filled"
      accessibilityLabel={accessibilityLabel ?? labels.back}
      onPress={onPress}
      testID={testID}
    />
  );
}

export const BackButton = overridable('BackButton', PlatedBackButton);
