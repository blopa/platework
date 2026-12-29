import type { ComponentType } from 'react';

import type { AccordionSegmentProps } from '../components/Accordion';
import type { ActionButtonProps } from '../components/ActionButton';
import type { BackButtonProps } from '../components/BackButton';
import type { BigNumberInputBoxProps } from '../components/BigNumberInput';
import type { ButtonProps } from '../components/Button';
import type { CalendarDayFaceProps } from '../components/CalendarMonth';
import type { CardStatRowProps } from '../components/CardStatRow';
import type { CheckBoxIndicatorProps } from '../components/CheckRadioBox';
import type { ChevronIndicatorProps } from '../components/ChevronIndicator';
import type { ChipProps } from '../components/Chip';
import type { ChoiceListProps } from '../components/ChoiceList';
import type { ChoiceRowProps } from '../components/ChoiceRow';
import type { DialogHeaderCloseKeyProps, DialogHeaderFrameProps } from '../components/DialogHeader';
import type { DialogSurfaceProps } from '../components/DialogSurface';
import type { GenericCardProps } from '../components/GenericCard';
import type { HeaderBarFrameProps } from '../components/HeaderBar';
import type { IconButtonProps } from '../components/IconButton';
import type { InfoCardSurfaceProps } from '../components/InfoCard';
import type { ListAddButtonProps } from '../components/ListAddButton';
import type { ListGroupProps } from '../components/ListGroup';
import type { ListRowProps } from '../components/ListRow';
import type { MenuButtonProps } from '../components/MenuButton';
import type { ModalFooterProps } from '../components/ModalFooter';
import type { ModalHeaderFrameProps } from '../components/ModalHeader';
import type { NavBarFrameProps } from '../components/NavBar';
import type { NavBarCenterButtonProps } from '../components/NavBarCenterButton';
import type { NavBarItemProps } from '../components/NavBarItem';
import type {
  NewNumericalInputBoxProps,
  NewNumericalInputStepButtonProps,
} from '../components/NewNumericalInput';
import type { NumericInputBoxProps, NumericInputStepButtonProps } from '../components/NumericInput';
import type { NumericTextFieldBoxProps } from '../components/NumericTextField';
import type { OptionCardProps } from '../components/OptionCard';
import type { OptionsMultiSelectorRowProps } from '../components/OptionsMultiSelector/OptionsMultiSelector';
import type { OptionsSelectorRowProps } from '../components/OptionsSelector';
import type { PickerButtonProps } from '../components/PickerButton';
import type { PickerFieldEditBadgeProps, PickerFieldIconProps } from '../components/PickerField';
import type { ProgressBarProps } from '../components/ProgressBar';
import type { QuoteCalloutProps } from '../components/QuoteCallout';
import type { RadioCardProps } from '../components/RadioCard';
import type { ScrollCueKeyProps } from '../components/ScrollCueKey';
import type { SectionLabelProps } from '../components/SectionLabel';
import type { SegmentedControlProps } from '../components/SegmentedControl';
import type {
  SelectableCardCheckProps,
  SelectableCardSurfaceProps,
} from '../components/SelectableCard';
import type { SettingsCardProps } from '../components/SettingsCard';
import type { SheetSurfaceProps } from '../components/SheetSurface';
import type { SkinTagProps } from '../components/SkinTag';
import type { SliderProps } from '../components/Slider';
import type { SnackbarBodyProps } from '../components/Snackbar';
import type { StatCardProps } from '../components/StatCard';
import type { StatStripTilesProps } from '../components/StatStrip';
import type {
  StepperInlineInputBoxProps,
  StepperInlineInputStepButtonProps,
} from '../components/StepperInlineInput';
import type {
  StepperInputStepKeyProps,
  StepperInputValueSlotProps,
} from '../components/StepperInput';
import type { SwitchProps } from '../components/Switch';
import type { TextInputBoxProps, TextInputLabelProps } from '../components/TextInput';
import type { ToggleInputProps } from '../components/ToggleInput';
import type { WeekdayPickerProps } from '../components/WeekdayPicker';
import type { WheelPickerBandProps } from '../components/wheelPickerParts';
import type { OverrideName } from '../config/types';
import type { DecorLayerProps } from '../skin/DecorLayer';
import type { SkinBoxProps, SkinPressableProps } from '../skin/SkinBox';
import type { SkinSurfaceProps } from '../skin/SkinSurface';
import type { StickerProps } from '../skin/Sticker';
import type { StickerTextProps } from '../skin/StickerText';
import { FlatAccordionSegment } from './FlatAccordionSegment';
import { FlatActionButton } from './FlatActionButton';
import { FlatBackButton } from './FlatBackButton';
import { FlatBigNumberInputBox } from './FlatBigNumberInputBox';
import { FlatButton } from './FlatButton';
import { FlatCalendarDayFace } from './FlatCalendarDayFace';
import { FlatCardStatRow } from './FlatCardStatRow';
import { FlatCheckBoxIndicator } from './FlatCheckBoxIndicator';
import { FlatChevronIndicator } from './FlatChevronIndicator';
import { FlatChip } from './FlatChip';
import { FlatChoiceList } from './FlatChoiceList';
import { FlatChoiceRow } from './FlatChoiceRow';
import { FlatDecorLayer } from './FlatDecorLayer';
import { FlatDialogHeaderCloseKey, FlatDialogHeaderFrame } from './FlatDialogHeader';
import { FlatDialogSurface } from './FlatDialogSurface';
import { FlatGenericCard } from './FlatGenericCard';
import { FlatHeaderBarFrame } from './FlatHeaderBarFrame';
import { FlatIconButton } from './FlatIconButton';
import { FlatInfoCardSurface } from './FlatInfoCardSurface';
import { FlatListAddButton } from './FlatListAddButton';
import { FlatListGroup } from './FlatListGroup';
import { FlatListRow } from './FlatListRow';
import { FlatMenuButton } from './FlatMenuButton';
import { FlatModalFooter } from './FlatModalFooter';
import { FlatModalHeaderAccent, FlatModalHeaderFrame } from './FlatModalHeader';
import { FlatNavBarCenterButton } from './FlatNavBarCenterButton';
import { FlatNavBarFrame } from './FlatNavBarFrame';
import { FlatNavBarItem } from './FlatNavBarItem';
import { FlatNewNumericalInputBox, FlatNewNumericalInputStepButton } from './FlatNewNumericalInput';
import { FlatNumericInputBox, FlatNumericInputStepButton } from './FlatNumericInput';
import { FlatNumericTextFieldBox } from './FlatNumericTextFieldBox';
import { FlatOptionCard } from './FlatOptionCard';
import { FlatOptionsMultiSelectorRow } from './FlatOptionsMultiSelectorRow';
import { FlatOptionsSelectorRow } from './FlatOptionsSelectorRow';
import { FlatPickerButton } from './FlatPickerButton';
import { FlatPickerFieldEditBadge, FlatPickerFieldIcon } from './FlatPickerField';
import { FlatProgressBar } from './FlatProgressBar';
import { FlatQuoteCallout } from './FlatQuoteCallout';
import { FlatRadioCard } from './FlatRadioCard';
import { FlatScrollCueKey } from './FlatScrollCueKey';
import { FlatSectionLabel } from './FlatSectionLabel';
import { FlatSegmentedControl } from './FlatSegmentedControl';
import { FlatSelectableCardCheck, FlatSelectableCardSurface } from './FlatSelectableCard';
import { FlatSettingsCard } from './FlatSettingsCard';
import { FlatSheetGrip } from './FlatSheetGrip';
import { FlatSheetSurface } from './FlatSheetSurface';
import { FlatSkinBox, FlatSkinPressable } from './FlatSkinBox';
import { FlatSkinSurface } from './FlatSkinSurface';
import { FlatSkinTag } from './FlatSkinTag';
import { FlatSnackbarBody } from './FlatSnackbarBody';
import { FlatStatCard } from './FlatStatCard';
import { FlatStatTiles } from './FlatStatTiles';
import {
  FlatStepperInlineInputBox,
  FlatStepperInlineInputStepButton,
} from './FlatStepperInlineInput';
import { FlatStepperInputStepKey, FlatStepperInputValueSlot } from './FlatStepperInput';
import { FlatSticker } from './FlatSticker';
import { FlatStickerText } from './FlatStickerText';
import { FlatSwitch } from './FlatSwitch';
import { FlatTextInputBox, FlatTextInputLabel } from './FlatTextInput';
import { FlatToggleInput } from './FlatToggleInput';
import { FlatWeekdayPicker } from './FlatWeekdayPicker';
import { FlatWheelPickerBand } from './FlatWheelPickerBand';

type SlotProps = {
  'Accordion.Segment': AccordionSegmentProps;
  ActionButton: ActionButtonProps;
  BackButton: BackButtonProps;
  'BigNumberInput.Box': BigNumberInputBoxProps;
  Button: ButtonProps;
  'CalendarMonth.Day': CalendarDayFaceProps;
  CardStatRow: CardStatRowProps;
  CheckBoxIndicator: CheckBoxIndicatorProps;
  ChevronIndicator: ChevronIndicatorProps;
  Chip: ChipProps;
  ChoiceList: ChoiceListProps;
  ChoiceRow: ChoiceRowProps;
  DecorLayer: DecorLayerProps;
  'DialogHeader.CloseKey': DialogHeaderCloseKeyProps;
  'DialogHeader.Frame': DialogHeaderFrameProps;
  DialogSurface: DialogSurfaceProps;
  GenericCard: GenericCardProps;
  'HeaderBar.Frame': HeaderBarFrameProps;
  IconButton: IconButtonProps;
  'InfoCard.Surface': InfoCardSurfaceProps;
  ListAddButton: ListAddButtonProps;
  ListGroup: ListGroupProps;
  ListRow: ListRowProps;
  MenuButton: MenuButtonProps;
  ModalFooter: ModalFooterProps;
  'ModalHeader.Accent': object;
  'ModalHeader.Frame': ModalHeaderFrameProps;
  'NavBar.Frame': NavBarFrameProps;
  NavBarCenterButton: NavBarCenterButtonProps;
  NavBarItem: NavBarItemProps;
  'NewNumericalInput.Box': NewNumericalInputBoxProps;
  'NewNumericalInput.StepButton': NewNumericalInputStepButtonProps;
  'NumericInput.Box': NumericInputBoxProps;
  'NumericInput.StepButton': NumericInputStepButtonProps;
  'NumericTextField.Box': NumericTextFieldBoxProps;
  OptionCard: OptionCardProps;
  'OptionsMultiSelector.Row': OptionsMultiSelectorRowProps;
  'OptionsSelector.Row': OptionsSelectorRowProps;
  PickerButton: PickerButtonProps;
  'PickerField.EditBadge': PickerFieldEditBadgeProps;
  'PickerField.Icon': PickerFieldIconProps;
  ProgressBar: ProgressBarProps;
  QuoteCallout: QuoteCalloutProps;
  RadioCard: RadioCardProps;
  ScrollCueKey: ScrollCueKeyProps;
  SectionLabel: SectionLabelProps;
  SegmentedControl: SegmentedControlProps;
  'SelectableCard.Check': SelectableCardCheckProps;
  'SelectableCard.Surface': SelectableCardSurfaceProps;
  SettingsCard: SettingsCardProps;
  SheetGrip: object;
  SheetSurface: SheetSurfaceProps;
  SkinBox: SkinBoxProps;
  SkinPressable: SkinPressableProps;
  SkinSurface: SkinSurfaceProps;
  SkinTag: SkinTagProps;
  Slider: SliderProps;
  'Snackbar.Body': SnackbarBodyProps;
  StatCard: StatCardProps;
  'StatStrip.Tiles': StatStripTilesProps;
  'StepperInlineInput.Box': StepperInlineInputBoxProps;
  'StepperInlineInput.StepButton': StepperInlineInputStepButtonProps;
  'StepperInput.StepKey': StepperInputStepKeyProps;
  'StepperInput.ValueSlot': StepperInputValueSlotProps;
  Sticker: StickerProps;
  StickerText: StickerTextProps;
  Switch: SwitchProps;
  'TextInput.Box': TextInputBoxProps;
  'TextInput.Label': TextInputLabelProps;
  ToggleInput: ToggleInputProps;
  WeekdayPicker: WeekdayPickerProps;
  'WheelPicker.Band': WheelPickerBandProps;
};

type DrawnByItsParts = 'CheckRadioBox';

type HostBehaviour = 'ChipScroller.ScrollView';

type FlatOverrides = {
  [Slot in Exclude<OverrideName, DrawnByItsParts | HostBehaviour>]: ComponentType<SlotProps[Slot]>;
};

export const FLAT_OVERRIDES: FlatOverrides = {
  'Accordion.Segment': FlatAccordionSegment,
  ActionButton: FlatActionButton,
  BackButton: FlatBackButton,
  'BigNumberInput.Box': FlatBigNumberInputBox,
  Button: FlatButton,
  'CalendarMonth.Day': FlatCalendarDayFace,
  CardStatRow: FlatCardStatRow,
  CheckBoxIndicator: FlatCheckBoxIndicator,
  ChevronIndicator: FlatChevronIndicator,
  Chip: FlatChip,
  ChoiceList: FlatChoiceList,
  ChoiceRow: FlatChoiceRow,
  DecorLayer: FlatDecorLayer,
  'DialogHeader.CloseKey': FlatDialogHeaderCloseKey,
  'DialogHeader.Frame': FlatDialogHeaderFrame,
  DialogSurface: FlatDialogSurface,
  GenericCard: FlatGenericCard,
  'HeaderBar.Frame': FlatHeaderBarFrame,
  IconButton: FlatIconButton,
  'InfoCard.Surface': FlatInfoCardSurface,
  ListAddButton: FlatListAddButton,
  ListGroup: FlatListGroup,
  ListRow: FlatListRow,
  MenuButton: FlatMenuButton,
  ModalFooter: FlatModalFooter,
  'ModalHeader.Accent': FlatModalHeaderAccent,
  'ModalHeader.Frame': FlatModalHeaderFrame,
  'NavBar.Frame': FlatNavBarFrame,
  NavBarCenterButton: FlatNavBarCenterButton,
  NavBarItem: FlatNavBarItem,
  'NewNumericalInput.Box': FlatNewNumericalInputBox,
  'NewNumericalInput.StepButton': FlatNewNumericalInputStepButton,
  'NumericInput.Box': FlatNumericInputBox,
  'NumericInput.StepButton': FlatNumericInputStepButton,
  'NumericTextField.Box': FlatNumericTextFieldBox,
  OptionCard: FlatOptionCard,
  'OptionsMultiSelector.Row': FlatOptionsMultiSelectorRow,
  'OptionsSelector.Row': FlatOptionsSelectorRow,
  PickerButton: FlatPickerButton,
  'PickerField.EditBadge': FlatPickerFieldEditBadge,
  'PickerField.Icon': FlatPickerFieldIcon,
  ProgressBar: FlatProgressBar,
  QuoteCallout: FlatQuoteCallout,
  RadioCard: FlatRadioCard,
  ScrollCueKey: FlatScrollCueKey,
  SectionLabel: FlatSectionLabel,
  SegmentedControl: FlatSegmentedControl,
  'SelectableCard.Check': FlatSelectableCardCheck,
  'SelectableCard.Surface': FlatSelectableCardSurface,
  SettingsCard: FlatSettingsCard,
  SheetGrip: FlatSheetGrip,
  SheetSurface: FlatSheetSurface,
  SkinBox: FlatSkinBox,
  SkinPressable: FlatSkinPressable,
  SkinSurface: FlatSkinSurface,
  SkinTag: FlatSkinTag,
  // Loaded on first use: it pulls in the native slider module.
  get Slider() {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- an import would load the native module with the whole flat look
    return (require('./FlatSlider') as typeof import('./FlatSlider')).FlatSlider;
  },
  'Snackbar.Body': FlatSnackbarBody,
  StatCard: FlatStatCard,
  'StatStrip.Tiles': FlatStatTiles,
  'StepperInlineInput.Box': FlatStepperInlineInputBox,
  'StepperInlineInput.StepButton': FlatStepperInlineInputStepButton,
  'StepperInput.StepKey': FlatStepperInputStepKey,
  'StepperInput.ValueSlot': FlatStepperInputValueSlot,
  Sticker: FlatSticker,
  StickerText: FlatStickerText,
  Switch: FlatSwitch,
  'TextInput.Box': FlatTextInputBox,
  'TextInput.Label': FlatTextInputLabel,
  ToggleInput: FlatToggleInput,
  WeekdayPicker: FlatWeekdayPicker,
  'WheelPicker.Band': FlatWheelPickerBand,
};
