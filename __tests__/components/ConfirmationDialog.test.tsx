import { fireEvent } from '@testing-library/react';
import type { ComponentProps } from 'react';

import { ConfirmationDialog } from '../../src/components/ConfirmationDialog';
import { FLAT_OVERRIDES } from '../../src/flat/flatOverrides';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
// jsdom has no layout, so the real hook never sees an overflow: stand in for its cue.
jest.mock('../../src/hooks/useScrollFade', () => ({
  useScrollFade: () => ({
    scrollProps: {},
    FadeIndicator: <div data-testid="scroll-cue" />,
    scrollRef: { current: null },
  }),
}));

const retro = createTheme('kinetic-retro');
const flat = createTheme('kinetic-depth', { isPlated: false });
const LONG_MESSAGE = 'A long consent message. '.repeat(60);

function renderDialog(props: Partial<ComponentProps<typeof ConfirmationDialog>> = {}) {
  const onConfirm = jest.fn();
  const onCancel = jest.fn();
  const view = renderWithTheme(
    retro,
    <ConfirmationDialog
      title="Dialog title"
      message={LONG_MESSAGE}
      confirmLabel="Agree"
      cancelLabel="Not now"
      onCancel={onCancel}
      onConfirm={onConfirm}
      {...props}
    />
  );

  return { ...view, onConfirm, onCancel };
}

describe('ConfirmationDialog on the memphis skin', () => {
  it('draws a plated surface', () => {
    const { getByTestId } = renderDialog({ scrollable: true });
    const surface = getByTestId('confirmation-skin-surface');

    expect(surface.style.paddingRight).toBe(`${retro.skin.plateOffset.lg}px`);
    expect(surface.style.paddingBottom).toBe(`${retro.skin.plateOffset.lg}px`);
  });

  it.each([false, true])('confirms and cancels when scrollable is %s', (scrollable) => {
    const { getByText, onConfirm, onCancel } = renderDialog({ scrollable });

    fireEvent.click(getByText('Not now'));
    expect(onCancel).toHaveBeenCalledTimes(1);
    fireEvent.click(getByText('Agree'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('falls back to the cancel label of the library', () => {
    const { getByText } = renderDialog({ cancelLabel: undefined });

    expect(getByText('Cancel')).toBeTruthy();
  });

  it('disables both buttons while loading', () => {
    const { container, getByText, onConfirm, onCancel } = renderDialog({ isLoading: true });
    const disabled = Array.from(container.querySelectorAll('[role="button"]'));

    expect(disabled).toHaveLength(2);
    disabled.forEach((button) => fireEvent.click(button));
    fireEvent.click(getByText('Not now'));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('draws the warning only when there is one', () => {
    const { getByText } = renderDialog({ warning: 'Cannot be undone' });

    expect(getByText('Cannot be undone')).toBeTruthy();
  });

  it('keeps the message in a scroll container, and the title and buttons outside it', () => {
    const { getByTestId, getByText } = renderDialog({ scrollable: true });
    const scroller = getByTestId('confirmation-modal-scroll');
    const cue = getByTestId('scroll-cue');

    expect(scroller.textContent).toContain('A long consent message.');
    expect(scroller.contains(getByText('Dialog title'))).toBe(false);
    expect(scroller.contains(getByText('Agree'))).toBe(false);
    expect(scroller.contains(getByText('Not now'))).toBe(false);
    expect(cue.parentElement).toBe(scroller.parentElement);
    expect(cue.contains(getByText('Agree'))).toBe(false);
  });

  it('draws no scroll container or cue by default', () => {
    const { queryByTestId } = renderDialog();

    expect(queryByTestId('confirmation-modal-scroll')).toBeNull();
    expect(queryByTestId('scroll-cue')).toBeNull();
  });
});

describe('the button row', () => {
  const looks = [
    { look: 'plated', theme: retro, config: undefined },
    { look: 'flat', theme: flat, config: { overrides: FLAT_OVERRIDES } },
  ].flatMap((entry) => [false, true].map((scrollable) => ({ ...entry, scrollable })));

  const basesOf = (
    { theme, config, scrollable }: (typeof looks)[number],
    confirmLabel: string,
    isLoading = false
  ) => {
    const { getAllByRole, unmount } = renderWithTheme(
      theme,
      <ConfirmationDialog
        title="Dialog title"
        message="Message"
        confirmLabel={confirmLabel}
        cancelLabel="Cancel"
        onCancel={jest.fn()}
        onConfirm={jest.fn()}
        scrollable={scrollable}
        isLoading={isLoading}
      />,
      config
    );
    const bases = getAllByRole('button').map(({ style }) => {
      expect(style.flexGrow).toBe('1');

      return parseFloat(style.flexBasis);
    });
    unmount();

    expect(bases).toHaveLength(2);
    expect(bases[0]).toBe(bases[1]);

    return bases[0];
  };

  it.each(looks)('wraps by what its labels need ($look, scrollable $scrollable)', (entry) => {
    const short = basesOf(entry, 'Delete');

    expect(short).toBeGreaterThan(0);
    expect(basesOf(entry, 'Den Rest wiederherstellen')).toBeGreaterThan(short);
    expect(basesOf(entry, 'Delete', true)).toBeGreaterThan(short);
  });
});
