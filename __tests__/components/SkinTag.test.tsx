import { screen } from '@testing-library/react';

import { SkinTag } from '../../src/components/SkinTag';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/hooks/useDisplayFont', () => ({ useDisplayFont: () => ({}) }));

const normalizedColor = (color: string) => {
  const element = document.createElement('div');
  element.style.color = color;

  return element.style.color;
};

describe('SkinTag', () => {
  it.each(['kinetic-retro', 'kinetic-retro-light'] as const)(
    'keeps a neutral tag readable on %s',
    (id) => {
      const theme = createTheme(id);
      renderWithTheme(theme, <SkinTag label="Equipment" tone="neutral" />);

      expect(screen.getByText('Equipment').style.color).toBe(
        normalizedColor(theme.colors.text.primary)
      );
    }
  );
});
