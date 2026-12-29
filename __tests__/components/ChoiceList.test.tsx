import { fireEvent, screen } from '@testing-library/react';
import { Pencil } from 'lucide-react-native';

import { ChoiceList } from '../../src/components/ChoiceList';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

describe('ChoiceList (kinetic-retro)', () => {
  it('offers one radio per choice and a separate action', () => {
    const pickSecond = jest.fn();
    const edit = jest.fn();
    renderWithTheme(
      createTheme('kinetic-retro'),
      <ChoiceList
        choices={[
          { key: 'a', title: 'First', selected: true, onPress: jest.fn(), testID: 'choice-a' },
          { key: 'b', title: 'Second', selected: false, onPress: pickSecond, testID: 'choice-b' },
        ]}
        action={{ title: 'Edit', icon: Pencil, onPress: edit, testID: 'edit' }}
      />
    );

    expect(screen.getAllByRole('radio')).toHaveLength(2);
    fireEvent.click(screen.getByTestId('choice-b'));
    fireEvent.click(screen.getByTestId('edit'));

    expect(pickSecond).toHaveBeenCalledTimes(1);
    expect(edit).toHaveBeenCalledTimes(1);
  });
});
