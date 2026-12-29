import type { ComponentProps } from 'react';
import { Text } from 'react-native';

import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { fitLabelFontSize, lineHeightFor } from '../utils/fitText';

export type FittedTextProps = Omit<ComponentProps<typeof Text>, 'children' | 'style'> & {
  children: string;
  size: number;
  minSize: number;
  lineHeightRatio?: number;
};

export function FittedText({
  children,
  size,
  minSize,
  lineHeightRatio,
  ...props
}: FittedTextProps) {
  const { width, fontScale, onLayout } = useMeasuredWidth();
  const fontSize = fitLabelFontSize(children, width, { maxSize: size, minSize, fontScale });

  return (
    <Text
      {...props}
      onLayout={onLayout}
      style={
        lineHeightRatio === undefined
          ? { fontSize }
          : { fontSize, lineHeight: lineHeightFor(fontSize, lineHeightRatio) }
      }
    >
      {children}
    </Text>
  );
}
