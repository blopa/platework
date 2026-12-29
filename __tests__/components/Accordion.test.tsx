import { fireEvent } from '@testing-library/react';

import { Accordion } from '../../src/components/Accordion';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('Accordion', () => {
  it('plates the box on the memphis skin and keeps the title and toggle', () => {
    const onToggle = jest.fn();
    const { container, getByText } = renderWithTheme(
      retro,
      <Accordion title="Units" count={2} isOpen onToggle={onToggle}>
        <span>body</span>
      </Accordion>
    );

    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
    expect(getByText('Units', { exact: false })).toBeTruthy();
    fireEvent.click(getByText('Units', { exact: false }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
