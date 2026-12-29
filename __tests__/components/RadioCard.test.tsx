import { fireEvent, screen } from '@testing-library/react';

import {
  RadioCard,
  radioCardAccessibility,
  type RadioCardProps,
} from '../../src/components/RadioCard';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');
const points = [
  { kind: 'plus', text: 'Works at once' },
  { kind: 'minus', text: 'Daily limit' },
] as const;

function renderCard(overrides: Partial<RadioCardProps> = {}) {
  const onPress = jest.fn();
  renderWithTheme(
    retro,
    <RadioCard
      title="Title"
      badge="Badge"
      price="$4.99"
      points={points}
      selected={false}
      onPress={onPress}
      {...overrides}
    />
  );

  return onPress;
}

describe('RadioCard', () => {
  it('renders the title, badge, price and every point', () => {
    renderCard();

    for (const text of ['Title', 'Badge', '$4.99', 'Works at once', 'Daily limit']) {
      expect(screen.getByText(text)).toBeTruthy();
    }
  });

  it('omits the badge and price when not given', () => {
    renderCard({ badge: undefined, price: undefined });

    expect(screen.queryByText('Badge')).toBeNull();
    expect(screen.queryByText('$4.99')).toBeNull();
  });

  it('is a radio labelled with the title and price whose aria-checked follows selected', () => {
    renderCard();

    expect(screen.getByRole('radio').getAttribute('aria-checked')).toBe('false');
    expect(screen.getByRole('radio').getAttribute('aria-label')).toBe('Title, $4.99');
  });

  it('reports the selected card as checked, on web and to native screen readers', () => {
    renderCard({ selected: true });

    expect(screen.getByRole('radio').getAttribute('aria-checked')).toBe('true');
    expect(
      radioCardAccessibility({ title: 'Title', selected: true, disabled: false }).accessibilityState
    ).toEqual({ checked: true, disabled: false });
  });

  it('calls onPress when pressed', () => {
    const onPress = renderCard();

    fireEvent.click(screen.getByRole('radio'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = renderCard({ disabled: true });

    fireEvent.click(screen.getByRole('radio'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('lets a host app draw it and passes the props through', () => {
    renderWithTheme(
      retro,
      <RadioCard title="Title" points={points} selected onPress={jest.fn()} />,
      {
        overrides: {
          RadioCard: ({ title, points: own, selected }: RadioCardProps) => (
            <p>{`own:${title}:${own.length}:${selected}`}</p>
          ),
        },
      }
    );

    expect(screen.getByText('own:Title:2:true')).toBeTruthy();
  });
});
