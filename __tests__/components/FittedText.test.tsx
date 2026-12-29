import { screen } from '@testing-library/react';

import { FittedText } from '../../src/components/FittedText';
import { useMeasuredWidth } from '../../src/hooks/useMeasuredWidth';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/hooks/useMeasuredWidth', () => ({ useMeasuredWidth: jest.fn() }));

const mockedWidth = jest.mocked(useMeasuredWidth);
const retro = createTheme('kinetic-retro');

describe('FittedText', () => {
  it('keeps the full size before it is measured', () => {
    mockedWidth.mockReturnValue({ width: null, fontScale: 1, onLayout: jest.fn() });
    renderWithTheme(
      retro,
      <FittedText size={24} minSize={12}>
        Extraordinarily
      </FittedText>
    );

    expect(screen.getByText('Extraordinarily').style.fontSize).toBe('24px');
    expect(screen.getByText('Extraordinarily').style.lineHeight).toBe('');
  });

  it('shrinks to fit a narrow slot and keeps the line height ratio', () => {
    mockedWidth.mockReturnValue({ width: 100, fontScale: 1, onLayout: jest.fn() });
    renderWithTheme(
      retro,
      <FittedText size={24} minSize={12} lineHeightRatio={1.5} testID="fitted">
        Extraordinarily
      </FittedText>
    );

    const text = screen.getByTestId('fitted');
    expect(parseFloat(text.style.fontSize)).toBeLessThan(24);
    expect(parseFloat(text.style.fontSize)).toBeGreaterThanOrEqual(12);
    expect(text.style.lineHeight).not.toBe('');
  });
});
