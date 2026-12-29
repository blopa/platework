import type { ComponentType } from 'react';

export type ThemeLabels = {
  add: string;
  back: string;
  cancel: string;
  close: string;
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
  nextMonth: string;
  notes: string;
  previousMonth: string;
  scrollDown: string;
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
  | 'CalendarMonth.Day'
  | 'CheckBoxIndicator'
  | 'CheckRadioBox'
  | 'ChevronIndicator'
  | 'Chip'
  | 'ChipScroller.ScrollView'
  | 'ChoiceList'
  | 'ChoiceRow'
  | 'DecorLayer'
  | 'DialogHeader.CloseKey'
  | 'DialogHeader.Frame'
  | 'DialogSurface'
  | 'GenericCard'
  | 'HeaderBar.Frame'
  | 'IconButton'
  | 'ListAddButton'
  | 'ListGroup'
  | 'ListRow'
  | 'MenuButton'
  | 'ModalFooter'
  | 'ModalHeader.Accent'
  | 'ModalHeader.Frame'
  | 'NewNumericalInput.Box'
  | 'NewNumericalInput.StepButton'
  | 'NumericInput.Box'
  | 'NumericInput.StepButton'
  | 'NumericTextField.Box'
  | 'OptionsMultiSelector.Row'
  | 'OptionsSelector.Row'
  | 'PickerButton'
  | 'ProgressBar'
  | 'QuoteCallout'
  | 'ScrollCueKey'
  | 'SectionLabel'
  | 'SegmentedControl'
  | 'SheetGrip'
  | 'SheetSurface'
  | 'SkinBox'
  | 'SkinPressable'
  | 'SkinSurface'
  | 'SkinTag'
  | 'Slider'
  | 'Snackbar.Body'
  | 'StatStrip.Tiles'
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
