import { fireEvent } from '@testing-library/react';

import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

describe('MonthYearPicker on the memphis skin', () => {
  it('reports the picked month, year and buttons', () => {
    const handlers = {
      onMonthPress: jest.fn(),
      onYearPress: jest.fn(),
      onCancel: jest.fn(),
      onConfirm: jest.fn(),
    };
    const { getByText } = renderWithTheme(
      retro,
      <MonthYearPicker
        title="Select month and year"
        monthHeading="Month"
        yearHeading="Year"
        months={['Jan', 'Feb']}
        selectedMonth={0}
        years={[2027, 2026]}
        selectedYear={2026}
        confirmLabel="Confirm"
        {...handlers}
      />
    );

    fireEvent.click(getByText('Feb'));
    fireEvent.click(getByText('2027'));
    fireEvent.click(getByText('Cancel'));
    fireEvent.click(getByText('Confirm'));

    expect(handlers.onMonthPress).toHaveBeenCalledWith(1);
    expect(handlers.onYearPress).toHaveBeenCalledWith(2027);
    expect(handlers.onCancel).toHaveBeenCalledTimes(1);
    expect(handlers.onConfirm).toHaveBeenCalledTimes(1);
  });
});
