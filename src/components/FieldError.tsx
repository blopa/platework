import { useEffect } from 'react';
import { AccessibilityInfo, Platform, Text } from 'react-native';

type FieldErrorProps = {
  message?: string | null;
};

export function FieldError({ message }: FieldErrorProps) {
  useEffect(() => {
    // accessibilityLiveRegion is Android and web only.
    if (message && Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(message);
    }
  }, [message]);

  if (!message) {
    return null;
  }

  return (
    <Text accessibilityLiveRegion="polite" className="text-sm text-status-error">
      {message}
    </Text>
  );
}
