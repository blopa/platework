import { readableInk } from '../../theme/color';
import type { Theme } from '../theme/createTheme';
import { MAX_CHROME_FONT_SCALE } from '../theme/fontScale';
import type { PlateSize, ToneName } from '../theme/skin';
import { twoLineEms } from '../utils/fitText';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ButtonVariant =
  | 'accent'
  | 'discard'
  | 'outline'
  | 'secondary'
  | 'secondaryGradient'
  | 'gradientCta'
  | 'rose'
  | 'roseOutline';

export type ButtonMetrics = {
  minHeight: number;
  paddingVertical: number;
  paddingHorizontal: number;
  borderRadius: number;
  fontSize: number;
  fontWeight: '600';
  iconSize: number;
  gap: number;
};

export function getButtonMetrics(theme: Theme): Record<ButtonSize, ButtonMetrics> {
  const { fontSize } = theme.typography;
  const base = {
    borderRadius: theme.borderRadius.control,
    fontWeight: theme.typography.fontWeight.semibold,
  } as const;

  return {
    xs: {
      ...base,
      minHeight: 36,
      paddingVertical: theme.spacing.padding['1half'],
      paddingHorizontal: theme.spacing.padding.md,
      fontSize: fontSize.xs,
      iconSize: theme.iconSize.xs,
      gap: theme.spacing.gap.xs,
    },
    sm: {
      ...base,
      minHeight: theme.components.button.height.md,
      paddingVertical: theme.spacing.padding.sm,
      paddingHorizontal: theme.spacing.padding.md,
      fontSize: fontSize.sm,
      iconSize: theme.iconSize.sm,
      gap: theme.spacing.gap.sm,
    },
    md: {
      ...base,
      minHeight: 48,
      paddingVertical: theme.spacing.padding['2half'],
      paddingHorizontal: theme.spacing.padding.base,
      fontSize: fontSize.base,
      iconSize: theme.iconSize.md,
      gap: theme.spacing.gap.sm,
    },
    lg: {
      ...base,
      minHeight: theme.components.button.height.lg,
      paddingVertical: theme.spacing.padding.md,
      paddingHorizontal: theme.spacing.padding.lg,
      fontSize: fontSize.base,
      iconSize: theme.iconSize.lg,
      gap: theme.spacing.gap.sm,
    },
    xl: {
      ...base,
      minHeight: 56,
      paddingVertical: theme.spacing.padding['3half'],
      paddingHorizontal: theme.spacing.padding.xl,
      fontSize: fontSize.lg,
      iconSize: theme.iconSize.lg,
      gap: theme.spacing.gap.md,
    },
  };
}

type ButtonBasisOptions = { size: ButtonSize; fontScale?: number; loading?: boolean };

/**
 * The width a button needs to show `label` on two lines with every word whole. As the `flexBasis` of
 * buttons in a wrapping row (the widest one's, for all of them, with `flexGrow`) it splits the row
 * evenly while the labels fit and stacks the buttons when a word would break.
 */
export function getButtonBasis(
  theme: Theme,
  label: string,
  { size, fontScale = 1, loading = false }: ButtonBasisOptions
): number {
  const { fontSize, gap, iconSize, paddingHorizontal } = getButtonMetrics(theme)[size];
  const { outline, plateOffset } = theme.skin;
  const border = Math.max(outline.regular, theme.borderWidth.thin);
  // A loading button draws its spinner on one side and a spacer as wide on the other.
  const spinnerRoom = loading ? 2 * (iconSize + gap) : 0;
  const scale = Math.min(Math.max(1, fontScale), MAX_CHROME_FONT_SCALE);

  return (
    twoLineEms(label) * fontSize * scale +
    2 * (paddingHorizontal + border) +
    plateOffset.sm +
    spinnerRoom
  );
}

export function getButtonFill(
  theme: Theme,
  variant: ButtonVariant,
  isDisabled: boolean
): string | undefined {
  if (isDisabled) {
    return variant === 'outline' || variant === 'roseOutline'
      ? undefined
      : theme.colors.background.ink10;
  }

  // eslint-disable-next-line @typescript-eslint/switch-exhaustiveness-check
  switch (variant) {
    case 'discard':
    case 'rose':
      return theme.colors.rose.brand;
    case 'secondary':
    case 'secondaryGradient':
      return theme.colors.background.tint;
    case 'outline':
    case 'roseOutline':
      return undefined;
    default:
      return theme.colors.accent.primary;
  }
}

export function getButtonInk(theme: Theme, variant: ButtonVariant, isDisabled: boolean): string {
  if (isDisabled) {
    return theme.colors.text.primary30;
  }

  // eslint-disable-next-line @typescript-eslint/switch-exhaustiveness-check
  switch (variant) {
    case 'outline':
      return theme.colors.text.secondary;
    case 'roseOutline':
      return theme.colors.rose.brand;
    case 'secondary':
    case 'secondaryGradient':
      return theme.colors.text.primary;
    case 'discard':
    case 'rose':
      return readableInk(theme.colors.rose.brand, [
        theme.colors.text.onAccent,
        theme.colors.text.alwaysWhite,
      ]);
    default:
      return theme.colors.text.onAccent;
  }
}

export function getButtonIconInk(
  theme: Theme,
  variant: ButtonVariant,
  isDisabled: boolean
): string {
  if (!isDisabled && variant === 'secondary') {
    return theme.colors.accent.primary;
  }

  return getButtonInk(theme, variant, isDisabled);
}

export function getButtonBorder(
  theme: Theme,
  variant: ButtonVariant
): { borderWidth: number; borderStyle: 'solid'; borderColor: string } {
  // eslint-disable-next-line @typescript-eslint/switch-exhaustiveness-check
  switch (variant) {
    case 'outline':
      return {
        borderWidth: theme.borderWidth.thin,
        borderStyle: 'solid',
        borderColor: theme.colors.background.ink10,
      };
    case 'roseOutline':
      return {
        borderWidth: theme.borderWidth.thin,
        borderStyle: 'solid',
        borderColor: theme.colors.rose.brand,
      };
    case 'secondary':
      return {
        borderWidth: theme.borderWidth.thin,
        borderStyle: 'solid',
        borderColor: theme.colors.border.default,
      };
    case 'secondaryGradient':
      return {
        borderWidth: theme.borderWidth.thin,
        borderStyle: 'solid',
        borderColor: theme.colors.border.brand,
      };
    default:
      return { borderWidth: 0, borderStyle: 'solid', borderColor: 'transparent' };
  }
}

export type ButtonSkinLook = {
  tone: ToneName;
  plate: PlateSize | 'none';
  tier: 'rect' | 'slab';
};

export const BUTTON_WIDTH_CLASSES = {
  full: 'w-full',
  'flex-1': 'flex-1',
  'flex-2': 'flex-[2]',
  auto: '',
} as const;

export function getButtonSkinLook(
  variant: ButtonVariant,
  size: ButtonSize,
  isDisabled: boolean
): ButtonSkinLook {
  if (isDisabled) {
    return { tone: 'dark', plate: 'none', tier: 'rect' };
  }

  const isLarge = size === 'lg' || size === 'xl';

  // eslint-disable-next-line @typescript-eslint/switch-exhaustiveness-check
  switch (variant) {
    case 'outline':
    case 'roseOutline':
      return { tone: 'dark', plate: 'sm', tier: 'rect' };
    case 'secondary':
    case 'secondaryGradient':
      return { tone: 'dark', plate: 'sm', tier: 'rect' };
    case 'discard':
    case 'rose':
      return { tone: 'pink', plate: isLarge ? 'md' : 'sm', tier: isLarge ? 'slab' : 'rect' };
    case 'gradientCta':
      return { tone: 'yellow', plate: isLarge ? 'md' : 'sm', tier: isLarge ? 'slab' : 'rect' };
    default:
      return { tone: 'primary', plate: isLarge ? 'md' : 'sm', tier: isLarge ? 'slab' : 'rect' };
  }
}
