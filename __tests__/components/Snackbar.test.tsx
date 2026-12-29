import { fireEvent, screen } from '@testing-library/react';
import { PanResponder, type PanResponderCallbacks } from 'react-native';

import { Snackbar, type SnackbarMessage } from '../../src/components/Snackbar';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({ AlertCircle: () => null }));
jest.mock('react-native-reanimated', () => ({
  ...jest.requireActual('../../__mocks__/react-native-reanimated.js'),
  withTiming: (value: number, _config: unknown, done?: () => void) => {
    done?.();
    return value;
  },
}));

const retro = createTheme('kinetic-retro');
const saved: SnackbarMessage = { id: 1, type: 'success', message: 'Saved' };

function normalize(color: string) {
  const element = document.createElement('div');
  element.style.color = color;
  return element.style.color;
}

describe('Snackbar', () => {
  afterEach(() => jest.restoreAllMocks());

  it('draws the yellow plate with an underlined action', () => {
    const onAction = jest.fn();
    const onDismiss = jest.fn();
    renderWithTheme(
      retro,
      <Snackbar snackbar={{ ...saved, action: 'Undo', onAction }} onDismiss={onDismiss} />
    );
    const status = screen.getByRole('status');
    const wrapper = status.parentElement?.parentElement?.parentElement;

    expect(status.textContent).toContain('Saved');
    expect(wrapper?.style.paddingRight).toBe(`${retro.skin.plateOffset.sm}px`);
    expect(wrapper?.style.paddingBottom).toBe(`${retro.skin.plateOffset.sm}px`);
    expect(status.parentElement?.style.backgroundColor).toBe(
      normalize(retro.skin.tones!.yellow.fill)
    );
    expect(status.parentElement?.getAttribute('style')).toContain(
      `${retro.skin.outline.regular}px`
    );
    expect(screen.getByText('Saved').style.color).toBe(normalize(retro.skin.tones!.yellow.ink));
    expect(screen.getByText('Undo').getAttribute('style')).toContain('underline');

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledWith(1);
  });

  it('runs the press and the secondary action, dismissing each time', () => {
    const onPress = jest.fn();
    const onSecondaryAction = jest.fn();
    const onDismiss = jest.fn();
    renderWithTheme(
      retro,
      <Snackbar
        snackbar={{ ...saved, onPress, secondaryAction: 'View', onSecondaryAction }}
        onDismiss={onDismiss}
      />
    );

    fireEvent.click(screen.getByText('Saved'));
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'View' }));
    expect(onSecondaryAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(2);
    expect(screen.getByText('View').getAttribute('style')).not.toContain('underline');
  });

  it('announces an error as an alert', () => {
    renderWithTheme(
      retro,
      <Snackbar snackbar={{ ...saved, type: 'error' }} onDismiss={() => {}} />
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it.each([
    [150, 1],
    [-150, 1],
    [60, 0],
  ])('dismisses on a swipe only past the threshold (%s)', (dx, calls) => {
    const create = jest.spyOn(PanResponder, 'create');
    const onDismiss = jest.fn();
    renderWithTheme(retro, <Snackbar snackbar={saved} onDismiss={onDismiss} />);
    const callbacks = create.mock.calls[0][0] as PanResponderCallbacks;

    callbacks.onPanResponderRelease?.({} as never, { dx } as never);

    expect(onDismiss).toHaveBeenCalledTimes(calls);
  });
});
