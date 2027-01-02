import { WeekdayPicker } from '../../src/components/WeekdayPicker';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('WeekdayPicker accessibility', () => {
  it('reads each day by its full name with its checked state', () => {
    const { getByRole } = renderWithTheme(
      retro,
      <WeekdayPicker
        days={['M', 'T']}
        dayNames={['Monday', 'Tuesday']}
        selectedDays={[1]}
        onToggleDay={jest.fn()}
      />
    );

    expect(getByRole('checkbox', { name: 'Monday' }).getAttribute('aria-checked')).toBe('false');
    expect(getByRole('checkbox', { name: 'Tuesday' }).getAttribute('aria-checked')).toBe('true');
  });
});
