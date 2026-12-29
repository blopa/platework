import { fireEvent } from '@testing-library/react';
import { Pressable, Text } from 'react-native';

import { DialogSurface } from '../../src/components/DialogSurface';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

function renderInBackdrop(swallowsPress: boolean) {
  const onBackdrop = jest.fn();
  const view = renderWithTheme(
    retro,
    <Pressable onPress={onBackdrop}>
      <DialogSurface maxWidth={400} swallowsPress={swallowsPress} testID="surface">
        <Text>Body</Text>
      </DialogSurface>
    </Pressable>
  );

  return { ...view, onBackdrop };
}

describe('DialogSurface on the memphis skin', () => {
  it('draws a plated, strongly outlined face', () => {
    const { getByTestId } = renderInBackdrop(false);
    const surface = getByTestId('surface');

    expect(surface.style.paddingRight).toBe(`${retro.skin.plateOffset.lg}px`);
    expect(surface.style.paddingBottom).toBe(`${retro.skin.plateOffset.lg}px`);
    expect(
      Array.from(surface.querySelectorAll('div')).some(
        (node) => node.style.borderTopWidth === `${retro.skin.outline.strong}px`
      )
    ).toBe(true);
  });

  it('keeps a press from reaching the backdrop when it swallows presses', () => {
    const { getByText, onBackdrop } = renderInBackdrop(true);

    fireEvent.click(getByText('Body'));

    expect(onBackdrop).not.toHaveBeenCalled();
  });

  it('lets a press through otherwise', () => {
    const { getByText, onBackdrop } = renderInBackdrop(false);

    fireEvent.click(getByText('Body'));

    expect(onBackdrop).toHaveBeenCalledTimes(1);
  });
});
