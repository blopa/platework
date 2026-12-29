import { fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import {
  PickerField,
  type PickerFieldEditBadgeProps,
  PickerFieldIcon,
  type PickerFieldIconProps,
  type PickerFieldProps,
} from '../../src/components/PickerField';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({
  Calendar: () => <span data-testid="calendar-icon" />,
  Pencil: () => <span data-testid="edit-icon" />,
  X: () => <span data-testid="clear-icon" />,
}));
jest.mock('react-native-svg', () => {
  const host =
    (tag: string) =>
    ({ children, ...props }: { children?: ReactNode } & Record<string, unknown>) =>
      require('react').createElement(tag, props, children);

  return { __esModule: true, default: host('svg'), Path: host('path') };
});

const retro = createTheme('kinetic-retro');
const Calendar = require('lucide-react-native').Calendar;

const field = (props: Partial<PickerFieldProps> = {}) => (
  <PickerField onPress={jest.fn()} disabled={false} embedded={false} isCompact={false} {...props}>
    <Text>12 December</Text>
  </PickerField>
);

const fieldIsPlated = (button: HTMLElement) => {
  for (let node = button.parentElement; node; node = node.parentElement) {
    if (node.style.paddingBottom === '4px') {
      return true;
    }
  }

  return false;
};

describe('PickerField', () => {
  it.each([
    [false, true],
    [true, false],
  ])('with embedded=%s draws a plate: %s', (embedded, expected) => {
    const onPress = jest.fn();
    renderWithTheme(retro, field({ embedded, onPress }));

    expect(fieldIsPlated(screen.getByRole('button'))).toBe(expected);
    fireEvent.click(screen.getByTestId('edit-icon'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('keeps the clear button separate and drops the edit badge', () => {
    const onPress = jest.fn();
    const onClear = jest.fn();
    renderWithTheme(
      retro,
      field({
        onPress,
        clear: { label: 'Clear', accessibilityLabel: 'Clear date', onPress: onClear },
      })
    );

    const clear = screen.getByRole('button', { name: 'Clear date' });
    fireEvent.click(clear);

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
    expect(clear.parentElement?.closest('button, [role="button"]')).toBeNull();
    expect(screen.queryByTestId('edit-icon')).toBeNull();
  });

  it('lets a host app draw the edit badge and the icon', () => {
    renderWithTheme(
      retro,
      <PickerField onPress={jest.fn()} disabled={false} embedded={false} isCompact>
        <PickerFieldIcon icon={Calendar} compact tone="cyan" tilt={-3} />
      </PickerField>,
      {
        overrides: {
          'PickerField.EditBadge': ({ compact }: PickerFieldEditBadgeProps) => (
            <p>{`badge:${compact}`}</p>
          ),
          'PickerField.Icon': ({ compact, tone, tilt }: PickerFieldIconProps) => (
            <p>{`icon:${compact}:${tone}:${tilt}`}</p>
          ),
        },
      }
    );

    expect(screen.getByText('badge:true')).toBeTruthy();
    expect(screen.getByText('icon:true:cyan:-3')).toBeTruthy();
    expect(screen.queryByTestId('edit-icon')).toBeNull();
  });

  it('draws the plated icon as a tilted sticker', () => {
    const { container } = renderWithTheme(
      retro,
      <PickerFieldIcon icon={Calendar} compact={false} tone="pink" tilt={3} />
    );

    expect(screen.getByTestId('calendar-icon')).toBeTruthy();
    expect(container.innerHTML).toContain('rotate(3deg)');
  });
});
