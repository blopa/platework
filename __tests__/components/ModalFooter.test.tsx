import { screen } from '@testing-library/react';
import { Text } from 'react-native';

import { ModalFooter } from '../../src/components/ModalFooter';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('ModalFooter', () => {
  it('rules off the footer and leaves room below it', () => {
    renderWithTheme(
      retro,
      <ModalFooter>
        <Text>Footer</Text>
      </ModalFooter>
    );

    const frame = screen.getByText('Footer').parentElement as HTMLElement;
    expect(frame.style.borderTopWidth).toBe(`${retro.skin.outline.strong}px`);
    expect(frame.style.paddingTop).toBe(`${retro.spacing.padding.base}px`);
    expect((frame.lastElementChild as HTMLElement).style.height).toBe(
      `${retro.spacing.margin.base}px`
    );
  });
});
