import { fireEvent } from '@testing-library/react';

import { WeekdayPicker } from '../../src/components/WeekdayPicker';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');
const days = ['M', 'T', 'W'];

describe('WeekdayPicker', () => {
  it('outlines each day with the skin outline on the memphis skin', () => {
    const onToggleDay = jest.fn();
    const { container, getByText } = renderWithTheme(
      retro,
      <WeekdayPicker days={days} selectedDays={[1]} onToggleDay={onToggleDay} />
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(getByText('T')).toBeTruthy();
    fireEvent.click(getByText('M'));
    expect(onToggleDay).toHaveBeenCalledWith(0);
  });
});
