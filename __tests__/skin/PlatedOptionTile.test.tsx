import { waitFor } from '@testing-library/react';

import { PlatedOptionTile } from '../../src/skin/PlatedOptionRow';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const photo = 'https://example.com/photo.jpg';
const fallback = { uri: 'https://example.com/fallback.jpg' };

describe('PlatedOptionTile', () => {
  it('shows the fallback picture only when there is no photo', async () => {
    const { container, rerender } = renderWithTheme(
      createTheme('kinetic-retro'),
      <PlatedOptionTile index={0} imageUrl="  " fallbackSource={fallback} />
    );
    await waitFor(() =>
      expect(container.querySelector(`img[src="${fallback.uri}"]`)).not.toBeNull()
    );

    rerender(<PlatedOptionTile index={0} imageUrl={photo} fallbackSource={fallback} />);
    await waitFor(() => expect(container.querySelector(`img[src="${photo}"]`)).not.toBeNull());
    expect(container.querySelector(`img[src="${fallback.uri}"]`)).toBeNull();
  });
});
