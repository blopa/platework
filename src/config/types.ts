import type { ComponentType, Ref } from 'react';
import type { ScrollViewInstance, ScrollViewProps } from 'react-native';

export type ThemeLabels = {
  add: string;
  back: string;
  cancel: string;
  close: string;
  decrease: string;
  decreaseValue: string;
  deleteItem: string;
  deleteItems: string;
  dismiss: string;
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
  | 'ActionButton'
  | 'BackButton'
  | 'BigNumberInput.Box'
  | 'Button'
  | 'CalendarMonth.Day'
  | 'CardStatRow'
  | 'CheckBoxIndicator'
  | 'CheckRadioBox'
  | 'ChevronIndicator'
  | 'Chip'
  | 'ChoiceList'
  | 'ChoiceRow'
  | 'DecorLayer'
  | 'DialogHeader.CloseKey'
  | 'DialogHeader.Frame'
  | 'DialogSurface'
  | 'GenericCard'
  | 'HeaderBar.Frame'
  | 'IconButton'
  | 'InfoCard.Surface'
  | 'ListAddButton'
  | 'ListGroup'
  | 'ListRow'
  | 'MenuButton'
  | 'ModalFooter'
  | 'ModalHeader.Accent'
  | 'ModalHeader.Frame'
  | 'NavBar.Frame'
  | 'NavBarCenterButton'
  | 'NavBarItem'
  | 'NewNumericalInput.Box'
  | 'NewNumericalInput.StepButton'
  | 'NumericInput.Box'
  | 'NumericInput.StepButton'
  | 'NumericTextField.Box'
  | 'OptionCard'
  | 'OptionsMultiSelector.Row'
  | 'OptionsSelector.Row'
  | 'PickerButton'
  | 'PickerField.EditBadge'
  | 'PickerField.Icon'
  | 'ProgressBar'
  | 'QuoteCallout'
  | 'RadioCard'
  | 'ScrollCueKey'
  | 'SectionLabel'
  | 'SegmentedControl'
  | 'SelectableCard.Check'
  | 'SelectableCard.Surface'
  | 'SettingsCard'
  | 'SheetGrip'
  | 'SheetSurface'
  | 'SkinBox'
  | 'SkinPressable'
  | 'SkinSurface'
  | 'SkinTag'
  | 'Slider'
  | 'Snackbar.Body'
  | 'StatCard'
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
  | 'WeekdayPicker'
  | 'WheelPicker.Band';

export type ThemeConfig = {
  /** Replaces a component, or one of its slots, everywhere it is drawn. */
  overrides?: Partial<Record<OverrideName, ComponentType<any>>>;
  /** Props merged under the ones a component is given, keyed like `overrides`. */
  defaultProps?: Partial<Record<OverrideName, object>>;
  /** The scroller `ChipScroller` scrolls with. Left out, React Native's `ScrollView`. */
  chipScrollView?: ComponentType<ScrollViewProps & { ref?: Ref<ScrollViewInstance> }>;
  labels?: Partial<ThemeLabels>;
  haptics?: Partial<ThemeHaptics>;
  numberFormat?: ThemeNumberFormat;
  fontLoader?: FontLoader;
  /** Called when the display font fails to load. Left out, the failure is a console warning. */
  onFontError?: FontErrorHandler;
};
