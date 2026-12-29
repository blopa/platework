import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';

import { useLabels } from '../config/hooks';
import { TextInput } from './TextInput';

type SecretInputProps = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function SecretInput({ label = '', value, onChangeText, placeholder }: SecretInputProps) {
  const labels = useLabels();
  const [visible, setVisible] = useState(false);

  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={!visible}
      action={{
        icon: visible ? Eye : EyeOff,
        accessibilityLabel: visible ? labels.hideValue : labels.showValue,
        onPress: () => setVisible((v) => !v),
      }}
    />
  );
}
