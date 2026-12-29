import { fireEvent, screen } from '@testing-library/react';

import { Chip, type ChipIdleStyle } from '../../src/components/Chip';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('Chip skin', () => {
  it('draws the plate on a selected chip on the memphis skin and keeps its semantics', () => {
    const onPress = jest.fn();
    renderWithTheme(retro, <Chip label="Push" selected onPress={onPress} testID="chip" />);

    const surface = screen.getByTestId('chip-surface');
    expect(surface.style.paddingRight).toBe(`${retro.skin.plateOffset.sm}px`);
    expect(screen.getByRole('radio', { name: 'Push' }).getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByTestId('chip'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('draws no plate on an unselected chip on the memphis skin', () => {
    renderWithTheme(retro, <Chip label="Legs" testID="chip" />);

    expect(screen.getByTestId('chip-surface').style.paddingRight).toBe('0px');
    expect(screen.getByRole('radio', { name: 'Legs' }).getAttribute('aria-checked')).toBe('false');
  });

  it('keeps disabled chips without a plate on the memphis skin', () => {
    const onPress = jest.fn();
    renderWithTheme(retro, <Chip label="Legs" selected disabled onPress={onPress} testID="chip" />);

    expect(screen.getByTestId('chip-surface').style.paddingRight).toBe('0px');
    fireEvent.click(screen.getByTestId('chip'));
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('Chip tab variant skin', () => {
  it('plates only the selected tab on the memphis skin', () => {
    renderWithTheme(
      retro,
      <Chip variant="tab" label="Push" selected role="button" onPress={jest.fn()} testID="tab" />
    );

    expect(screen.getByTestId('tab-surface').style.paddingRight).toBe(
      `${retro.skin.plateOffset.sm}px`
    );
  });

  it('leaves an idle tab bare on the memphis skin unless it is framed', () => {
    const tab = (idleStyle: ChipIdleStyle | undefined) => (
      <Chip
        variant="tab"
        label="Legs"
        selected={false}
        role="button"
        onPress={jest.fn()}
        testID="tab"
        idleStyle={idleStyle}
      />
    );
    const { rerender } = renderWithTheme(retro, tab(undefined));

    expect(screen.queryByTestId('tab-surface')).toBeNull();
    rerender(tab('framed'));
    expect(screen.getByTestId('tab-surface').style.paddingRight).toBe('0px');
  });
});
