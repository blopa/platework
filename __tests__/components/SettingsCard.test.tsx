import { fireEvent, screen } from '@testing-library/react';
import { Star } from 'lucide-react-native';

import { ListGroup } from '../../src/components/ListGroup';
import { SettingsCard, type SettingsCardProps } from '../../src/components/SettingsCard';
import { useIsCramped } from '../../src/hooks/useIsCramped';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => {
  const icon = (name: string) => () => require('react').createElement('svg', { 'data-icon': name });

  return new Proxy(
    { __esModule: true },
    {
      get: (target, name) =>
        name in target ? target[name as keyof typeof target] : icon(String(name)),
    }
  );
});
jest.mock('../../src/hooks/useIsCramped', () => ({ useIsCramped: jest.fn() }));

const retro = createTheme('kinetic-retro');
const depth = createTheme('kinetic-depth');
const mockedCramped = jest.mocked(useIsCramped);

function renderCard(overrides: Partial<SettingsCardProps> = {}) {
  const onPress = jest.fn();
  const utils = renderWithTheme(
    retro,
    <SettingsCard
      icon={<Star />}
      title="Units"
      subtitle="Metric or imperial"
      onPress={onPress}
      {...overrides}
    />
  );

  return { ...utils, onPress };
}

describe('SettingsCard', () => {
  beforeEach(() => {
    mockedCramped.mockReturnValue(false);
  });

  it('keeps role, label and press and draws the plate padding', () => {
    const { container, onPress } = renderCard();

    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('Units');
    expect(screen.getByText('Metric or imperial')).toBeTruthy();
    expect(
      Array.from(container.querySelectorAll('div')).some(
        (node) => node.style.paddingRight === `${retro.skin.plateOffset.sm}px`
      )
    ).toBe(true);
    fireEvent.click(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('draws the icon sticker and the chevron chip when there is room', () => {
    const { container } = renderCard();

    expect(container.querySelector('[data-icon="Star"]')).not.toBeNull();
    expect(container.querySelector('[data-icon="ChevronRight"]')).not.toBeNull();
  });

  it('drops the icon sticker when cramped but keeps the title and press', () => {
    mockedCramped.mockReturnValue(true);
    const { container, onPress } = renderCard();

    expect(container.querySelector('[data-icon="Star"]')).toBeNull();
    expect(screen.getByText('Units')).toBeTruthy();
    fireEvent.click(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('replaces the chevron chip with a passed rightIcon', () => {
    const { container } = renderCard({ rightIcon: <span data-testid="custom-right" /> });

    expect(screen.getByTestId('custom-right')).toBeTruthy();
    expect(container.querySelector('[data-icon="ChevronRight"]')).toBeNull();
  });

  it('keeps its row role inside a list', () => {
    renderWithTheme(
      retro,
      <ListGroup>
        <SettingsCard icon={<Star />} title="Units" subtitle="Metric" onPress={jest.fn()} />
      </ListGroup>
    );

    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('Units');
  });

  it('lets a host app draw it and passes it the props', () => {
    renderWithTheme(
      depth,
      <SettingsCard icon={<Star />} title="Units" subtitle="Metric" onPress={jest.fn()} />,
      {
        overrides: {
          SettingsCard: ({ title, subtitle }: SettingsCardProps) => <p>{`${title}:${subtitle}`}</p>,
        },
      }
    );

    expect(screen.getByText('Units:Metric')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
