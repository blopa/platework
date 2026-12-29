import { fireEvent, screen } from '@testing-library/react';

import {
  SelectableCard,
  type SelectableCardCheckProps,
  type SelectableCardSurfaceProps,
} from '../../src/components/SelectableCard';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({
  Check: () => <span data-testid="check" />,
}));

const retro = createTheme('kinetic-retro');

function card(isSelected: boolean, onToggle = jest.fn()) {
  return (
    <SelectableCard
      isSelected={isSelected}
      onToggle={onToggle}
      accessibilityRole="checkbox"
      accessibilityLabel="Oats"
      expanded={<span>amount-editor</span>}
    >
      <span>oats-row</span>
    </SelectableCard>
  );
}

describe('SelectableCard', () => {
  it('toggles from the row and hides the extra section until selected', () => {
    const onToggle = jest.fn();
    renderWithTheme(retro, card(false, onToggle));

    fireEvent.click(screen.getByRole('checkbox', { name: 'Oats' }));

    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(screen.getByText('oats-row')).toBeTruthy();
    expect(screen.queryByText('amount-editor')).toBeNull();
    expect(screen.queryByTestId('check')).toBeNull();
  });

  it('marks itself and shows the extra section when selected', () => {
    renderWithTheme(retro, card(true));

    expect(screen.getByText('amount-editor')).toBeTruthy();
    expect(screen.getByTestId('check')).toBeTruthy();
  });

  it('lets a host app draw the surface and the check, and keeps the row', () => {
    const onToggle = jest.fn();
    renderWithTheme(retro, card(true, onToggle), {
      overrides: {
        'SelectableCard.Surface': ({ selected, children }: SelectableCardSurfaceProps) => (
          <section data-testid="surface" data-selected={String(selected)}>
            {children}
          </section>
        ),
        'SelectableCard.Check': ({ selected }: SelectableCardCheckProps) => (
          <span>{`check:${selected}`}</span>
        ),
      },
    });

    expect(screen.getByTestId('surface').getAttribute('data-selected')).toBe('true');
    expect(screen.getByText('check:true')).toBeTruthy();
    expect(screen.getByTestId('surface').textContent).toContain('amount-editor');
    fireEvent.click(screen.getByRole('checkbox', { name: 'Oats' }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
