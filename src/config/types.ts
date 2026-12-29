import type { ComponentType } from 'react';

export type ThemeLabels = {
  add: string;
  back: string;
  decrease: string;
  decreaseValue: string;
  deleteItem: string;
  deleteItems: string;
  done: string;
  edit: string;
  hideValue: string;
  increase: string;
  increaseValue: string;
  link: string;
  loading: string;
  moreOptions: string;
  moveDown: string;
  moveUp: string;
  notes: string;
  showValue: string;
  tryAgain: string;
  unlink: string;
};

export type ThemeHaptics = {
  selection: () => void;
  toggle: (on: boolean) => void;
};

export type ThemeNumberFormat = {
  locale: string;
  formatInteger: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatDecimal: (
    value: number,
    maxFractionDigits: number,
    options?: Intl.NumberFormatOptions
  ) => string;
};

export type FontLoader = {
  isLoaded: (family: string) => boolean;
  load: (family: string) => Promise<unknown>;
};

export type FontErrorHandler = (error: unknown, family: string) => void;

/** Every component, and slot of one, a host app can replace or give default props. */
export type OverrideName =
  | 'Accordion.Segment'
  | 'BackButton'
  | 'Button'
  | 'CheckBoxIndicator'
  | 'CheckRadioBox'
  | 'ChevronIndicator'
  | 'Chip'
  | 'ChoiceList'
  | 'ChoiceRow'
  | 'DecorLayer'
  | 'GenericCard'
  | 'IconButton'
  | 'ListAddButton'
  | 'ListGroup'
  | 'ListRow'
  | 'MenuButton'
  | 'NewNumericalInput.Box'
  | 'NewNumericalInput.StepButton'
  | 'NumericInput.Box'
  | 'NumericInput.StepButton'
  | 'NumericTextField.Box'
  | 'OptionsMultiSelector.Row'
  | 'PickerButton'
  | 'ProgressBar'
  | 'QuoteCallout'
  | 'SectionLabel'
  | 'SegmentedControl'
  | 'SkinBox'
  | 'SkinPressable'
  | 'SkinSurface'
  | 'SkinTag'
  | 'Slider'
  | 'StepperInlineInput.Box'
  | 'StepperInlineInput.StepButton'
  | 'StepperInput.StepKey'
  | 'StepperInput.ValueSlot'
  | 'Sticker'
  | 'StickerText'
  | 'Switch'
  | 'TextInput.Box'
  | 'TextInput.Label'
  | 'ToggleInput'
  | 'WeekdayPicker';

export type ThemeConfig = {
  /** Replaces a component, or one of its slots, everywhere it is drawn. */
  overrides?: Partial<Record<OverrideName, ComponentType<any>>>;
  /** Props merged under the ones a component is given, keyed like `overrides`. */
  defaultProps?: Partial<Record<OverrideName, object>>;
  labels?: Partial<ThemeLabels>;
  haptics?: Partial<ThemeHaptics>;
  numberFormat?: ThemeNumberFormat;
  fontLoader?: FontLoader;
  /** Called when the display font fails to load. Left out, the failure is a console warning. */
  onFontError?: FontErrorHandler;
};
