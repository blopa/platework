import { fireEvent, screen } from '@testing-library/react';
import { Bell } from 'lucide-react-native';

import {
  InfoCard,
  type InfoCardSurfaceProps,
  type InfoCardVariant,
} from '../../src/components/InfoCard';
import { useIsCramped } from '../../src/hooks/useIsCramped';
import { createTheme } from '../../src/theme/createTheme';
import { isPlated } from '../../src/theme/skin';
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

function cssColor(color: string) {
  const probe = document.createElement('div');
  probe.style.color = color;

  return probe.style.color;
}

describe('InfoCard', () => {
  beforeEach(() => {
    mockedCramped.mockReturnValue(false);
  });

  it.each([
    ['accent', 'cyan'],
    ['success', 'primary'],
    ['warning', 'orange'],
    ['neutral', 'dark'],
  ] as [InfoCardVariant, 'cyan' | 'primary' | 'orange' | 'dark'][])(
    'writes the %s card in the ink of its %s tone',
    (variant, tone) => {
      const { skin } = retro;
      if (!isPlated(skin)) {
        throw new Error('Expected plated skin');
      }

      renderWithTheme(
        retro,
        <InfoCard variant={variant} icon={Bell} label="Reminder" message="Log it" />
      );
      const ink = cssColor(skin.tones[tone].ink);

      expect(screen.getByText('Reminder').style.color).toBe(ink);
      expect(screen.getByText('Log it').style.color).toBe(ink);
    }
  );

  it('drops the sticker when the layout is cramped', () => {
    const card = <InfoCard variant="accent" icon={Bell} label="A" message="B" />;
    const roomy = renderWithTheme(retro, card);
    const roomyViews = roomy.container.querySelectorAll('div').length;
    roomy.unmount();

    mockedCramped.mockReturnValue(true);
    const cramped = renderWithTheme(retro, card);

    expect(cramped.container.querySelectorAll('div').length).toBeLessThan(roomyViews);
  });

  it('expands and dismisses', () => {
    const onDismiss = jest.fn();
    renderWithTheme(
      retro,
      <InfoCard
        variant="accent"
        icon={Bell}
        label="Insight"
        message="A long message"
        onDismiss={onDismiss}
      />
    );
    const truncated = screen.getByText('A long message').className;

    fireEvent.click(screen.getByText('A long message'));
    expect(screen.getByText('A long message').className).not.toBe(truncated);

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('takes the dismiss label from the host app', () => {
    renderWithTheme(
      retro,
      <InfoCard variant="accent" icon={Bell} label="A" message="B" onDismiss={jest.fn()} />,
      { labels: { dismiss: 'Sluiten' } }
    );

    expect(screen.getByRole('button', { name: 'Sluiten' })).toBeTruthy();
  });

  it('lets a host app draw the surface and keeps the expanded state for it', () => {
    renderWithTheme(depth, <InfoCard variant="warning" icon={Bell} label="A" message="B" />, {
      overrides: {
        'InfoCard.Surface': ({ label, expanded, onPress }: InfoCardSurfaceProps) => (
          <button onClick={onPress}>{`${label}:${expanded}`}</button>
        ),
      },
    });

    fireEvent.click(screen.getByText('A:false'));
    expect(screen.getByText('A:true')).toBeTruthy();
  });

  it('gives the surface no press when it is not expandable', () => {
    renderWithTheme(
      depth,
      <InfoCard variant="warning" icon={Bell} label="A" message="B" expandable={false} />,
      {
        overrides: {
          'InfoCard.Surface': ({ onPress }: InfoCardSurfaceProps) => <p>{typeof onPress}</p>,
        },
      }
    );

    expect(screen.getByText('undefined')).toBeTruthy();
  });
});
