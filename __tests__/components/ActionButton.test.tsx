import { fireEvent, screen } from '@testing-library/react';

import { ActionButton, type ActionButtonProps } from '../../src/components/ActionButton';
import { useMeasuredWidth } from '../../src/hooks/useMeasuredWidth';
import { createTheme } from '../../src/theme/createTheme';
import { isPlated } from '../../src/theme/skin';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('../../src/hooks/useMeasuredWidth', () => ({ useMeasuredWidth: jest.fn() }));

const mockedWidth = jest.mocked(useMeasuredWidth);
const retro = createTheme('kinetic-retro');
const Icon = (() => <span data-testid="icon" />) as unknown as ActionButtonProps['icon'];

beforeEach(() => {
  mockedWidth.mockReturnValue({ width: null, fontScale: 1, onLayout: jest.fn() });
});

describe('ActionButton', () => {
  it('draws the sticker, label and plate, and presses', () => {
    if (!isPlated(retro.skin)) {
      throw new Error('Expected plated skin');
    }

    const onPress = jest.fn();
    const { container } = renderWithTheme(
      retro,
      <ActionButton
        tone="accent"
        skinTone="cyan"
        label={'Log\nfood'}
        icon={Icon}
        onPress={onPress}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Log food' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('icon')).toBeTruthy();
    expect(container.innerHTML).toContain(`padding-right: ${retro.skin.plateOffset.sm}px`);
    expect(screen.getByText(/Log/).style.color).toBeTruthy();
  });

  it('gives the icon up when the label has no room beside it', () => {
    mockedWidth.mockReturnValue({ width: 80, fontScale: 1.3, onLayout: jest.fn() });
    renderWithTheme(retro, <ActionButton tone="muted" label="Supercalifragilistic" icon={Icon} />);

    expect(screen.queryByTestId('icon')).toBeNull();
    expect(screen.getByText('Supercalifragilistic')).toBeTruthy();
  });

  it('lets a host app draw it and passes the props through', () => {
    renderWithTheme(retro, <ActionButton tone="muted" label="Scan" icon={Icon} />, {
      overrides: {
        ActionButton: ({ label, tone }: ActionButtonProps) => <p>{`own:${tone}:${label}`}</p>,
      },
    });

    expect(screen.getByText('own:muted:Scan')).toBeTruthy();
  });
});
