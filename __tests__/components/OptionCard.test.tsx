import { fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { OptionCard, type OptionCardProps } from '../../src/components/OptionCard';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({
  Check: () => null,
  ChevronRight: () => <span data-testid="chevron" />,
}));

const retro = createTheme('kinetic-retro');

function renderCard(overrides: Partial<OptionCardProps> = {}) {
  const onPress = jest.fn();
  renderWithTheme(
    retro,
    <OptionCard
      icon={<Text>Art</Text>}
      title="Title"
      description="Description"
      onPress={onPress}
      {...overrides}
    />
  );

  return onPress;
}

describe('OptionCard', () => {
  it('draws the icon, title, description and chevron, and presses', () => {
    const onPress = renderCard();

    expect(screen.getByText('Art')).toBeTruthy();
    expect(screen.getByText('Description')).toBeTruthy();
    expect(screen.getByTestId('chevron')).toBeTruthy();
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Title')).toBeTruthy();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('has no chevron when asked not to', () => {
    renderCard({ showChevron: false });

    expect(screen.queryByTestId('chevron')).toBeNull();
  });

  it('neither presses nor shows a chevron when disabled', () => {
    const onPress = renderCard({ disabled: true });

    fireEvent.click(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.queryByTestId('chevron')).toBeNull();
  });

  it('lets a host app draw it and passes the props through', () => {
    renderWithTheme(
      retro,
      <OptionCard icon={null} title="Title" description="D" onPress={jest.fn()} isSelected />,
      {
        overrides: {
          OptionCard: ({ title, isSelected }: OptionCardProps) => (
            <p>{`own:${title}:${isSelected}`}</p>
          ),
        },
      }
    );

    expect(screen.getByText('own:Title:true')).toBeTruthy();
  });
});
