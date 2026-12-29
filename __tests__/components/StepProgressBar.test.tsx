import { screen } from '@testing-library/react';

import { StepProgressBar } from '../../src/components/StepProgressBar';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

function cssColor(color: string): string {
  const probe = document.createElement('div');
  probe.style.backgroundColor = color;

  return probe.style.backgroundColor;
}

describe('StepProgressBar', () => {
  it('fills the steps reached and carries the label', () => {
    renderWithTheme(
      retro,
      <StepProgressBar current={2} total={3} accessibilityLabel="Step 2 of 3" />
    );

    const segments = Array.from(screen.getByLabelText('Step 2 of 3').children) as HTMLElement[];
    expect(segments.map((segment) => segment.style.backgroundColor)).toEqual([
      cssColor(retro.colors.accent.primary),
      cssColor(retro.colors.accent.primary),
      cssColor(retro.colors.border.light),
    ]);
  });

  it('has no label unless it is given one', () => {
    const { container } = renderWithTheme(retro, <StepProgressBar current={1} total={2} />);

    expect(container.querySelector('[aria-label]')).toBeNull();
  });
});
