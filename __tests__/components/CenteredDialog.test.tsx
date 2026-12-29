import { fireEvent } from '@testing-library/react';
import { Text } from 'react-native';

import { CenteredDialog } from '../../src/components/CenteredDialog';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('../../src/hooks/useScrollFade', () => ({
  useScrollFade: () => ({
    scrollProps: { testID: 'modal-scroll' },
    FadeIndicator: <div data-testid="scroll-cue" />,
  }),
}));

const retro = createTheme('kinetic-retro');

describe('CenteredDialog on the memphis skin', () => {
  it('draws title and content on a plated surface and closes', () => {
    const onClose = jest.fn();
    const { getByRole, getByTestId, getByText } = renderWithTheme(
      retro,
      <CenteredDialog title="Dialog title" onClose={onClose}>
        <Text>Content</Text>
      </CenteredDialog>
    );
    const surface = getByTestId('centered-skin-surface');

    expect(getByText('Dialog title')).toBeTruthy();
    expect(getByText('Content')).toBeTruthy();
    expect(surface.style.paddingRight).toBe(`${retro.skin.plateOffset.lg}px`);
    expect(surface.style.paddingBottom).toBe(`${retro.skin.plateOffset.lg}px`);
    fireEvent.click(getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows a scroll cue beside its owned scroller and above its fixed footer', () => {
    const { getByTestId, getByText } = renderWithTheme(
      retro,
      <CenteredDialog title="Title" onClose={jest.fn()} scrollable footer={<Text>Save</Text>}>
        <Text>Body</Text>
      </CenteredDialog>
    );
    const scroller = getByTestId('modal-scroll');
    const cue = getByTestId('scroll-cue');

    expect(cue.parentElement).toBe(scroller.parentElement);
    expect(cue.parentElement?.contains(getByText('Save'))).toBe(false);
  });

  it('draws no scroller or cue unless scrollable', () => {
    const { queryByTestId } = renderWithTheme(
      retro,
      <CenteredDialog title="Title" onClose={jest.fn()}>
        <Text>Body</Text>
      </CenteredDialog>
    );

    expect(queryByTestId('scroll-cue')).toBeNull();
    expect(queryByTestId('modal-scroll')).toBeNull();
  });
});
