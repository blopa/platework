import { render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { PlatedBandCard } from '../src/skin/PlatedBandCard';

function header(trailingWraps?: 'early' | 'whenNeeded' | 'never') {
  render(
    <PlatedBandCard
      tone="cyan"
      title="Set 1"
      leading={<Text>sticker</Text>}
      trailing={<Text>keys</Text>}
      trailingWraps={trailingWraps}
    >
      <Text>body</Text>
    </PlatedBandCard>
  );

  const sticker = screen.getByText('sticker');
  const title = screen.getByRole('heading');

  return { sticker, title, band: screen.getByText('keys').parentElement!.parentElement! };
}

describe('PlatedBandCard', () => {
  it('groups the leading piece with the title when the keys wrap only if they have to', () => {
    const { sticker, title, band } = header('whenNeeded');

    expect(band.children).toHaveLength(2);
    expect(band.children[0].contains(sticker)).toBe(true);
    expect(band.children[0].contains(title)).toBe(true);
  });

  it.each(['early', 'never'] as const)('lays the header out flat for %s', (trailingWraps) => {
    const { sticker, band } = header(trailingWraps);

    expect(band.children).toHaveLength(3);
    expect(band.children[0]).toBe(sticker);
  });
});
