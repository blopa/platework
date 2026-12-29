import { fireEvent, screen } from '@testing-library/react';

import { ScrollableChipRow } from '../../src/components/ScrollableChipRow';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const tabs = [
  { id: 'all', label: 'All' },
  { id: 'push', label: 'Push' },
];

describe('ScrollableChipRow', () => {
  it('plates the active tab and keeps tab presses', () => {
    const onTabChange = jest.fn();
    const { container } = renderWithTheme(
      retro,
      <ScrollableChipRow tabs={tabs} activeTab="all" onTabChange={onTabChange} />
    );

    expect(container.querySelector('[data-testid="chip-row-All-surface"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="chip-row-Push-surface"]')).toBeNull();
    fireEvent.click(screen.getByText('Push'));
    expect(onTabChange).toHaveBeenCalledWith('push');
  });

  it('can outline inactive tabs and keeps tab presses', () => {
    const onTabChange = jest.fn();
    const { container } = renderWithTheme(
      retro,
      <ScrollableChipRow tabs={tabs} activeTab="all" onTabChange={onTabChange} idleStyle="framed" />
    );

    expect(container.querySelectorAll('[data-testid="chip-row-All-surface"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-testid="chip-row-Push-surface"]')).toHaveLength(1);
    fireEvent.click(screen.getByText('Push'));
    expect(onTabChange).toHaveBeenCalledWith('push');
  });

  it.each([
    ['bare', undefined],
    ['outlined', 'framed' as const],
  ])('exposes the choices as radios when idle tabs are %s', (_name, idleStyle) => {
    const onTabChange = jest.fn();
    renderWithTheme(
      retro,
      <ScrollableChipRow
        tabs={tabs}
        activeTab="all"
        onTabChange={onTabChange}
        idleStyle={idleStyle}
        role="radio"
      />
    );

    expect(screen.getByRole('radio', { name: 'All' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('radio', { name: 'Push' }).getAttribute('aria-checked')).toBe('false');
    fireEvent.click(screen.getByRole('radio', { name: 'Push' }));
    expect(onTabChange).toHaveBeenCalledWith('push');
  });
});
