import { fireEvent, screen } from '@testing-library/react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';

import { ChevronIndicator } from '../../src/components/ChevronIndicator';
import { IconButton } from '../../src/components/IconButton';
import { TextButton } from '../../src/components/TextButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const plated = createTheme('kinetic-scope');
const hasPlate = (node: HTMLElement) =>
  Array.from(node.querySelectorAll('div')).some(
    (part) =>
      part.style.paddingRight === `${plated.skin.plateOffset.sm}px` &&
      part.style.paddingBottom === `${plated.skin.plateOffset.sm}px`
  );

it.each([ChevronDown, ChevronLeft, ChevronRight, ChevronUp])(
  'adds the same visual plate without adding a nested action',
  (icon) => {
    const toggle = jest.fn();
    renderWithTheme(
      plated,
      <Pressable onPress={toggle} accessibilityRole="button">
        <Text>Details</Text>
        <ChevronIndicator icon={icon} size={16} color="#888888" />
      </Pressable>
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
    const row = screen.getByRole('button', { name: 'Details' });
    expect(hasPlate(row)).toBe(true);
    const cue = row.querySelector('[aria-hidden="true"]');
    expect(cue).not.toBeNull();
    fireEvent.click(cue!);
    expect(toggle).toHaveBeenCalledTimes(1);
  }
);

it('keeps ghost chevron controls interactive and leaves close alone', () => {
  const onPress = jest.fn();
  renderWithTheme(
    plated,
    <>
      <IconButton
        icon={ChevronLeft}
        variant="ghost"
        accessibilityLabel="Previous"
        onPress={onPress}
      />
      <IconButton
        icon={ChevronRight}
        variant="ghost"
        accessibilityLabel="Next"
        disabled
        onPress={onPress}
      />
      <IconButton icon={X} variant="ghost" accessibilityLabel="Close" />
      <TextButton icon={ChevronDown} iconPosition="right" label="Details" />
    </>
  );
  expect(hasPlate(screen.getByRole('button', { name: 'Previous' }))).toBe(true);
  expect(hasPlate(screen.getByRole('button', { name: 'Next' }))).toBe(false);
  expect(screen.getByRole('button', { name: 'Next' }).innerHTML).toContain('dashed');
  expect(hasPlate(screen.getByRole('button', { name: 'Details' }))).toBe(true);
  expect(hasPlate(screen.getByRole('button', { name: 'Close' }))).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});
