import { screen } from '@testing-library/react';
import { Share2 } from 'lucide-react-native';

import { IconButton } from '../../src/components/IconButton';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('react-native', () => ({
  ...jest.requireActual('react-native'),
  Pressable: ({
    accessibilityLabel,
    accessibilityHint,
  }: {
    accessibilityLabel?: string;
    accessibilityHint?: string;
  }) =>
    require('react').createElement('button', {
      'aria-label': accessibilityLabel,
      'data-hint': accessibilityHint,
    }),
}));

describe('IconButton', () => {
  it('passes its accessibility hint to the key on kinetic-retro', () => {
    renderWithTheme(
      createTheme('kinetic-retro'),
      <IconButton
        icon={Share2}
        variant="header"
        accessibilityLabel="Share"
        accessibilityHint="Sends a summary of the session"
      />
    );

    expect(screen.getByLabelText('Share').getAttribute('data-hint')).toBe(
      'Sends a summary of the session'
    );
  });
});
