import { formatAppDecimal, formatAppInteger } from '../utils/formatAppNumber';
import type { ThemeHaptics, ThemeLabels, ThemeNumberFormat } from './types';

export const DEFAULT_LABELS: ThemeLabels = {
  add: 'Add',
  back: 'Back',
  cancel: 'Cancel',
  close: 'Close',
  decrease: 'Decrease',
  decreaseValue: 'Decrease value',
  deleteItem: 'Delete item',
  deleteItems: 'Delete items',
  dismiss: 'Dismiss',
  done: 'Done',
  edit: 'Edit',
  hideValue: 'Hide value',
  increase: 'Increase',
  increaseValue: 'Increase value',
  link: 'Link',
  loading: 'Loading…',
  moreOptions: 'More options',
  moveDown: 'Move down',
  moveUp: 'Move up',
  nextMonth: 'Next month',
  notes: 'Notes',
  previousMonth: 'Previous month',
  scrollDown: 'Scroll down',
  showValue: 'Show value',
  tryAgain: 'Try again',
  unlink: 'Unlink',
};

const silent = () => {};

export const DEFAULT_HAPTICS: ThemeHaptics = { selection: silent, toggle: silent };

export const DEFAULT_NUMBER_FORMAT: ThemeNumberFormat = {
  locale: 'en-US',
  formatInteger: (value, options) => formatAppInteger('en-US', value, options),
  formatDecimal: (value, maxFractionDigits, options) =>
    formatAppDecimal('en-US', value, maxFractionDigits, options),
};
