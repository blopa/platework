import { fireEvent, screen } from '@testing-library/react';

import { EmptyStateCard, type EmptyStateCardProps } from '../../src/components/EmptyStateCard';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const Icon = (() => <span data-testid="icon" />) as unknown as EmptyStateCardProps['icon'];

function renderCard(overrides: Partial<EmptyStateCardProps> = {}) {
  const onButtonPress = jest.fn();
  const result = renderWithTheme(
    retro,
    <EmptyStateCard
      icon={Icon}
      title="Nothing yet"
      description="Add one"
      buttonLabel="Add"
      onButtonPress={onButtonPress}
      {...overrides}
    />
  );

  return { onButtonPress, ...result };
}

describe('EmptyStateCard', () => {
  it('draws the icon, copy and button, and presses', () => {
    const { onButtonPress } = renderCard();

    expect(screen.getByTestId('icon')).toBeTruthy();
    expect(screen.getByText('Nothing yet')).toBeTruthy();
    expect(screen.getByText('Add one')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(onButtonPress).toHaveBeenCalledTimes(1);
  });

  it('draws the art instead of the icon', () => {
    renderCard({ art: <span>mascot</span> });

    expect(screen.getByText('mascot')).toBeTruthy();
    expect(screen.queryByTestId('icon')).toBeNull();
  });

  it('wraps the content in a card only when it is not bare', () => {
    const carded = renderCard().container.innerHTML;
    document.body.innerHTML = '';
    const bare = renderCard({ bare: true }).container.innerHTML;

    expect(carded.length).toBeGreaterThan(bare.length);
  });
});
