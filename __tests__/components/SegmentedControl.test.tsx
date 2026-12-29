import { fireEvent, screen } from '@testing-library/react';

import { SegmentedControl } from '../../src/components/SegmentedControl';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const mockRecorded = {
  texts: [] as Record<string, unknown>[],
};

jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  const { createElement: mockCreateElement, forwardRef: mockForwardRef } = require('react');
  const wrap = (Component: unknown, key: 'texts') =>
    mockForwardRef((props: Record<string, unknown>, ref: unknown) => {
      mockRecorded[key].push(props);

      return mockCreateElement(Component as 'div', { ...props, ref });
    });

  return {
    ...actual,
    Text: wrap(actual.Text, 'texts'),
  };
});

const retro = createTheme('kinetic-retro');
const variants = ['elevated', 'outline', 'gradient', 'pill'] as const;
const options = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

describe('SegmentedControl content on the plated skin', () => {
  const selectedInk = retro.skin.tones!.primary.ink;
  const idleInk = retro.colors.text.secondary;

  it.each(variants)('renders each label once and tints icons for the %s variant', (variant) => {
    const weekIcon = jest.fn(() => <span>week-icon</span>);
    const monthIcon = jest.fn(() => <span>month-icon</span>);
    const onValueChange = jest.fn();

    renderWithTheme(
      retro,
      <SegmentedControl
        options={[
          { label: 'Week', value: 'week', icon: weekIcon },
          { label: 'Month', value: 'month', icon: monthIcon },
          { label: 'Year', value: 'year' },
        ]}
        value="week"
        onValueChange={onValueChange}
        variant={variant}
      />
    );

    expect(screen.getAllByText('Week')).toHaveLength(1);
    expect(screen.getAllByText('Month')).toHaveLength(1);
    expect(screen.getAllByText('Year')).toHaveLength(1);

    expect(weekIcon).toHaveBeenCalledWith(true, selectedInk);
    expect(monthIcon).toHaveBeenCalledWith(false, idleInk);
    expect(monthIcon).not.toHaveBeenCalledWith(true, expect.anything());

    fireEvent.click(screen.getByRole('radio', { name: 'Month' }));
    expect(onValueChange).toHaveBeenCalledWith('month');
  });
});

describe('SegmentedControl skin', () => {
  beforeEach(() => {
    mockRecorded.texts.length = 0;
  });

  it('plates the selected segment on the memphis skin and keeps selection and presses', () => {
    const onValueChange = jest.fn();
    renderWithTheme(
      retro,
      <SegmentedControl options={options} value="week" onValueChange={onValueChange} />
    );

    expect(screen.getByRole('radio', { name: 'Week' })).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: 'Month' }));
    expect(onValueChange).toHaveBeenCalledWith('month');
  });

  it('preserves text-xs on variant="gradient" for plated skins too', () => {
    renderWithTheme(
      retro,
      <SegmentedControl
        variant="gradient"
        options={options}
        value="week"
        onValueChange={jest.fn()}
      />
    );

    const weekText = mockRecorded.texts.find((t) => t.children === 'Week');
    const monthText = mockRecorded.texts.find((t) => t.children === 'Month');
    expect(String(weekText?.className)).toContain('text-xs');
    expect(String(monthText?.className)).toContain('text-xs');
  });
});
