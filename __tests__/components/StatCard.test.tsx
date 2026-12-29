import { fireEvent, screen } from '@testing-library/react';
import { Activity } from 'lucide-react-native';
import { Text } from 'react-native';

import { StatCard, type StatCardProps, StatCardSkeleton } from '../../src/components/StatCard';
import { useMeasuredWidth } from '../../src/hooks/useMeasuredWidth';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('../../src/hooks/useMeasuredWidth', () => ({ useMeasuredWidth: jest.fn() }));
jest.mock('../../src/hooks/useDisplayFont', () => ({
  useDisplayFont: () => ({ fontFamily: 'Rubik_800ExtraBold_Italic', fontStyle: 'normal' }),
}));

const mockedWidth = jest.mocked(useMeasuredWidth);
const retro = createTheme('kinetic-retro');
const card = { title: 'Weight', value: '173.1', unit: 'lbs', icon: Activity, iconColor: '#000' };

function CornerIcon() {
  return <Text>corner icon</Text>;
}

function setWidth(width: number | null) {
  mockedWidth.mockReturnValue({ width, fontScale: 1, onLayout: jest.fn() });
}

beforeEach(() => {
  setWidth(null);
});

describe('StatCard', () => {
  it('names the action on the card and runs it when pressed', () => {
    const onPress = jest.fn();
    renderWithTheme(retro, <StatCard {...card} action={{ label: 'Log weight', onPress }} />);

    const button = screen.getByRole('button', { name: 'Weight: 173.1 lbs. Log weight' });
    expect(button.textContent).toContain('173.1');
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is not a button without an action', () => {
    renderWithTheme(retro, <StatCard {...card} />);

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('keeps the icon while the title fits beside it', () => {
    setWidth(110);
    renderWithTheme(retro, <StatCard {...card} icon={CornerIcon} title="Age" />);

    expect(screen.queryByText('corner icon')).not.toBeNull();
  });

  it('gives the icon room to a title that needs it', () => {
    setWidth(110);
    renderWithTheme(retro, <StatCard {...card} icon={CornerIcon} title="Vetpercentage" />);

    expect(screen.queryByText('corner icon')).toBeNull();
    expect(screen.getByText('Vetpercentage')).toBeTruthy();
  });

  it('shrinks a multi-token value using the full line width', () => {
    setWidth(110);
    renderWithTheme(retro, <StatCard {...card} unit={undefined} value="1 h 25 m" />);

    expect(parseFloat(screen.getByText('1 h 25 m').style.fontSize)).toBeLessThan(20);
  });

  it('writes the value in the display face without a tone', () => {
    renderWithTheme(retro, <StatCard {...card} />);

    expect(screen.getByText('173.1').style.fontFamily).toContain('Rubik_800ExtraBold_Italic');
  });

  it('shows the change beside the value', () => {
    renderWithTheme(retro, <StatCard {...card} change="+2%" changeType="positive" />);

    expect(screen.getByText('+2%')).toBeTruthy();
  });

  it('lets a host app draw it and passes it the props', () => {
    renderWithTheme(retro, <StatCard {...card} tone="cyan" />, {
      overrides: {
        StatCard: ({ title, tone }: StatCardProps) => <p>{`${title}:${tone}`}</p>,
      },
    });

    expect(screen.getByText('Weight:cyan')).toBeTruthy();
    expect(screen.queryByText('173.1')).toBeNull();
  });
});

describe('StatCardSkeleton', () => {
  it('holds the header and value lines without text', () => {
    const { container } = renderWithTheme(retro, <StatCardSkeleton />);

    expect(container.textContent).toBe('');
    expect(
      Array.from(container.querySelectorAll('div')).filter(
        (node) => node.style.height === '24px' || node.style.height === '28px'
      )
    ).toHaveLength(2);
  });
});
