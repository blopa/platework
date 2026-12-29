import { fireEvent } from '@testing-library/react';

import NewNumericalInput from '../../src/components/NewNumericalInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

describe('NewNumericalInput skin', () => {
  it('draws the plated face and still steps the value', () => {
    const onChange = jest.fn();
    const { container, getByDisplayValue, getAllByRole } = renderWithTheme(
      retro,
      <NewNumericalInput label="Sets" value={3} onChange={onChange} />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(getByDisplayValue('3')).toBeTruthy();
    fireEvent.click(getAllByRole('button')[1]);
    expect(onChange).toHaveBeenCalledWith(4);
  });
});
