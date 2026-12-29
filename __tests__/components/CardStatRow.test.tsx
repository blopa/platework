import { screen } from '@testing-library/react';

import { CardStatRow, type CardStatRowProps } from '../../src/components/CardStatRow';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/hooks/useDisplayFont', () => ({ useDisplayFont: () => ({}) }));

const retro = createTheme('kinetic-retro');
const stats = [
  { label: 'Protein', value: '30 g', labelColor: '#ff0000' },
  { label: 'Carbs', value: '40 g' },
];

describe('CardStatRow', () => {
  it('shows every figure', () => {
    renderWithTheme(retro, <CardStatRow stats={stats} />);

    for (const { label, value } of stats) {
      expect(screen.getByText(label)).toBeTruthy();
      expect(screen.getByText(value)).toBeTruthy();
    }
  });

  it('leaves labels untinted on the plated look', () => {
    renderWithTheme(retro, <CardStatRow stats={stats} />);

    expect(screen.getByText('Protein').style.color).not.toBe('rgb(255, 0, 0)');
  });

  it('adds the value style to every value', () => {
    renderWithTheme(retro, <CardStatRow stats={stats} valueStyle={{ opacity: 0.5 }} />);

    expect(screen.getByText('30 g').style.opacity).toBe('0.5');
    expect(screen.getByText('40 g').style.opacity).toBe('0.5');
  });

  it('lets a host app draw it and passes it the props', () => {
    renderWithTheme(retro, <CardStatRow stats={stats} compact />, {
      overrides: {
        CardStatRow: ({ stats: given, compact }: CardStatRowProps) => (
          <p>{`${given.length}:${compact}`}</p>
        ),
      },
    });

    expect(screen.getByText('2:true')).toBeTruthy();
  });
});
