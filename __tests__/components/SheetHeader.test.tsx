import { fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { SheetGrip, SheetHeader } from '../../src/components/SheetHeader';
import { useIsCramped } from '../../src/hooks/useIsCramped';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({ X: () => null }));
jest.mock('../../src/hooks/useIsCramped', () => ({ useIsCramped: jest.fn(() => false) }));

const retro = createTheme('kinetic-retro');

function normalize(color: string) {
  const element = document.createElement('div');
  element.style.backgroundColor = color;
  return element.style.backgroundColor;
}

describe('SheetHeader', () => {
  it('names the close button and closes', () => {
    const onClose = jest.fn();
    renderWithTheme(retro, <SheetHeader title="Title" subtitle="Sub" onClose={onClose} />);

    expect(screen.getByText('Title')).toBeTruthy();
    expect(screen.getByText('Sub')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('has no close button without onClose', () => {
    renderWithTheme(retro, <SheetHeader title="Title" />);

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('gives the icon away when cramped', () => {
    const { rerender } = renderWithTheme(
      retro,
      <SheetHeader title="Title" icon={<Text>Icon</Text>} />
    );
    expect(screen.getByText('Icon')).toBeTruthy();

    jest.mocked(useIsCramped).mockReturnValue(true);
    rerender(<SheetHeader title="Title" icon={<Text>Icon</Text>} />);
    expect(screen.queryByText('Icon')).toBeNull();
  });

  it('draws the plated grip', () => {
    renderWithTheme(retro, <SheetGrip />);

    const grip = screen.getByTestId('bottom-sheet-grip');
    expect(grip.style.backgroundColor).toBe(normalize(retro.skin.tones!.primary.fill));
    expect(grip.style.borderTopColor).toBeTruthy();
    expect(grip.style.height).toBe(`${retro.skin.outline.strong * 2}px`);
  });
});
