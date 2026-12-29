import { fireEvent } from '@testing-library/react';

import { Switch } from '../../src/components/Switch';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => {
  const icon = (name: string) => () => require('react').createElement('svg', { 'data-icon': name });

  return new Proxy(
    { __esModule: true },
    {
      get: (target, name) =>
        name in target ? target[name as keyof typeof target] : icon(String(name)),
    }
  );
});

const retro = createTheme('kinetic-retro');

describe('Switch on the memphis skin', () => {
  it('exposes the switch role, label and checked state', () => {
    const { getByRole } = renderWithTheme(
      retro,
      <Switch value={true} onValueChange={jest.fn()} accessibilityLabel="Show notes" />
    );

    const sw = getByRole('switch');
    expect(sw.getAttribute('aria-label')).toBe('Show notes');
    expect(sw.getAttribute('aria-checked')).toBe('true');
  });

  it('reports aria-checked false when off', () => {
    const { getByRole } = renderWithTheme(
      retro,
      <Switch value={false} onValueChange={jest.fn()} accessibilityLabel="Show notes" />
    );

    expect(getByRole('switch').getAttribute('aria-checked')).toBe('false');
  });

  it('calls onValueChange with the opposite value when pressed', () => {
    const onValueChange = jest.fn();
    const { getByRole } = renderWithTheme(
      retro,
      <Switch value={false} onValueChange={onValueChange} accessibilityLabel="Show notes" />
    );

    fireEvent.click(getByRole('switch'));

    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it('draws the check glyph only when on', () => {
    const { container, rerender } = renderWithTheme(
      retro,
      <Switch value={true} onValueChange={jest.fn()} accessibilityLabel="Show notes" />
    );
    expect(container.querySelector('[data-icon="Check"]')).not.toBeNull();

    rerender(<Switch value={false} onValueChange={jest.fn()} accessibilityLabel="Show notes" />);
    expect(container.querySelector('[data-icon="Check"]')).toBeNull();
  });

  it('does not call onValueChange when disabled', () => {
    const onValueChange = jest.fn();
    const { getByRole } = renderWithTheme(
      retro,
      <Switch
        value={false}
        disabled
        onValueChange={onValueChange}
        accessibilityLabel="Show notes"
      />
    );

    fireEvent.click(getByRole('switch'));

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
