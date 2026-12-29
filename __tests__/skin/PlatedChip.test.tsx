import { screen } from '@testing-library/react';

import { PlatedChip } from '../../src/skin/PlatedChip';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('PlatedChip (retro)', () => {
  it('renders the label', () => {
    renderWithTheme(retro, <PlatedChip label="Chest day" tone="cyan" />);

    expect(screen.getByText('Chest day')).toBeTruthy();
  });

  it('renders a caption beside the label when one is passed', () => {
    renderWithTheme(retro, <PlatedChip caption="Volume" label="5,240 kg" tone="cyan" />);

    expect(screen.getByText('Volume')).toBeTruthy();
    expect(screen.getByText('5,240 kg')).toBeTruthy();
  });

  it('omits the caption when none is passed', () => {
    renderWithTheme(retro, <PlatedChip label="Only label" tone="cyan" />);

    expect(screen.getByText('Only label')).toBeTruthy();
    expect(screen.queryByText('Volume')).toBeNull();
  });

  it('renders the icon when one is passed', () => {
    const Star = () => <svg data-testid="chip-icon" />;
    renderWithTheme(retro, <PlatedChip icon={Star as never} label="Star" tone="yellow" />);

    expect(screen.getByTestId('chip-icon')).toBeTruthy();
  });

  it('draws no icon when none is passed', () => {
    renderWithTheme(retro, <PlatedChip label="Plain" tone="yellow" />);

    expect(screen.queryByTestId('chip-icon')).toBeNull();
  });
});
