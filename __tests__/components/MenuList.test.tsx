import { fireEvent, screen } from '@testing-library/react';

import { MenuList } from '../../src/components/MenuList';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({
  Check: () => null,
  CheckCircle2: () => null,
  ChevronRight: () => <span data-testid="chevron" />,
  Circle: () => null,
}));

const retro = createTheme('kinetic-retro');
const Icon = ({ color }: { color: string }) => <span data-testid="icon" data-color={color} />;

describe('MenuList', () => {
  it('lists destructive items last with an error icon, and presses', () => {
    const onPress = jest.fn();
    renderWithTheme(
      retro,
      <MenuList
        items={[
          { icon: Icon, title: 'Delete', destructive: true, onPress: jest.fn() },
          { icon: Icon, title: 'Edit', showChevron: true, testID: 'edit', onPress },
        ]}
      />
    );

    const rows = screen.getAllByRole('button');
    expect(rows.map((row) => row.textContent)).toEqual(['Edit', 'Delete']);
    expect(screen.getAllByTestId('icon')[1].dataset.color).toBe(retro.colors.status.error);
    expect(screen.getAllByTestId('chevron')).toHaveLength(1);
    fireEvent.click(screen.getByTestId('edit'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('draws choices without a chevron', () => {
    renderWithTheme(
      retro,
      <MenuList
        items={[
          { icon: Icon, title: 'A', selected: true, showChevron: true, onPress: jest.fn() },
          { icon: Icon, title: 'B', selected: false, showChevron: true, onPress: jest.fn() },
        ]}
      />
    );

    expect(screen.getAllByRole('radio')).toHaveLength(2);
    expect(screen.queryByTestId('chevron')).toBeNull();
  });
});
