import { fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { ModalHeader } from '../../src/components/ModalHeader';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({ ArrowLeft: () => null }));

const retro = createTheme('kinetic-retro');

describe('ModalHeader', () => {
  it('draws the accent and the strong bottom rule, and goes back', () => {
    const onBack = jest.fn();
    renderWithTheme(
      retro,
      <ModalHeader title="Title" subtitle="Sub" onBack={onBack} right={<Text>Right</Text>} />
    );

    const title = screen.getByText('Title');
    expect((title.nextElementSibling as HTMLElement).style.width).toBe('32px');
    expect(title.parentElement?.parentElement?.parentElement?.style.borderBottomWidth).toBe(
      `${retro.skin.outline.strong}px`
    );
    expect(screen.getByText('Sub')).toBeTruthy();
    expect(screen.getByText('Right')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('has no back button when it cannot close', () => {
    renderWithTheme(retro, <ModalHeader title="Title" />);

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('draws no accent under an empty title', () => {
    const { container } = renderWithTheme(retro, <ModalHeader title="" />);

    expect(
      Array.from(container.querySelectorAll('div')).some((node) => node.style.width === '32px')
    ).toBe(false);
  });
});
