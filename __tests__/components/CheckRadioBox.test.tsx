import { fireEvent } from '@testing-library/react';

import { CheckRadioBox } from '../../src/components/CheckRadioBox';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('CheckRadioBox on the memphis skin', () => {
  it('plates the box and keeps label and toggle', () => {
    const onValueChange = jest.fn();
    const { container, getByText } = renderWithTheme(
      retro,
      <CheckRadioBox label="Metric" value={true} onValueChange={onValueChange} type="radio" />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    fireEvent.click(getByText('Metric'));
    expect(onValueChange).toHaveBeenCalledWith(false);
  });
});
