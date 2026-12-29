import { ArrowLeft } from 'lucide-react-native';

import type { BackButtonProps } from '../components/BackButton';
import { IconButton } from '../components/IconButton';
import { useLabels } from '../config/hooks';

export function FlatBackButton({ onPress, testID, accessibilityLabel }: BackButtonProps) {
  const labels = useLabels();

  return (
    <IconButton
      icon={ArrowLeft}
      variant="ghost"
      accessibilityLabel={accessibilityLabel ?? labels.back}
      onPress={onPress}
      testID={testID}
    />
  );
}
