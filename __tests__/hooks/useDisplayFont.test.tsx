import { act, renderHook } from '@testing-library/react';

import type { ThemeConfig } from '../../src/config/types';
import { useDisplayFont } from '../../src/hooks/useDisplayFont';
import { createTheme, type Theme } from '../../src/theme/createTheme';
import { themeWrapper } from '../../test-utils/renderWithTheme';

const mockDeclared = jest.fn<Promise<void> | null, [string]>(() => null);
jest.mock('../../src/utils/declaredFontFace', () => ({
  loadDeclaredFontFace: (family: string) => mockDeclared(family),
}));

const FAMILY = 'Rubik_800ExtraBold_Italic';
const FALLBACK = { fontStyle: 'italic', fontWeight: '700' };
const FACE = { fontFamily: FAMILY, fontStyle: 'normal' };
const plated = createTheme('kinetic-retro');

function deferred() {
  let resolve: () => void = () => undefined;
  let reject: (error: Error) => void = () => undefined;
  const promise = new Promise<void>((onResolve, onReject) => {
    resolve = onResolve;
    reject = onReject;
  });

  return { promise, resolve, reject };
}

function fakeLoader() {
  const loaded = new Set<string>();
  const file = deferred();
  const load = jest.fn((family: string) => file.promise.then(() => loaded.add(family)));

  return { fontLoader: { isLoaded: (family: string) => loaded.has(family), load }, file };
}

function renderFont(config?: ThemeConfig, theme: Theme = plated) {
  return renderHook(() => useDisplayFont(), { wrapper: themeWrapper(theme, config) }).result;
}

describe('useDisplayFont', () => {
  beforeEach(() => {
    mockDeclared.mockReset();
    mockDeclared.mockReturnValue(null);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('asks for no font style at all on a flat skin and never loads the face', () => {
    const { fontLoader } = fakeLoader();
    const font = renderFont({ fontLoader }, createTheme('kinetic-depth', { isPlated: false }));

    expect(font.current).toEqual({});
    expect(fontLoader.load).not.toHaveBeenCalled();
  });

  it('keeps the system bold italic without a loader', () => {
    expect(renderFont().current).toEqual(FALLBACK);
  });

  it('warns when the file fails to load and the app does not handle it', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { fontLoader, file } = fakeLoader();
    const font = renderFont({ fontLoader });
    const error = new Error('no such file');

    await act(async () => file.reject(error));

    expect(font.current).toEqual(FALLBACK);
    expect(warn.mock.calls).toEqual([[`[platework] Could not load ${FAMILY}`, error]]);
  });

  it('hands a file that fails to load to the app instead of warning', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { fontLoader, file } = fakeLoader();
    const onFontError = jest.fn();
    const font = renderFont({ fontLoader, onFontError });
    const error = new Error('no such file');

    await act(async () => file.reject(error));

    expect(font.current).toEqual(FALLBACK);
    expect(onFontError.mock.calls).toEqual([[error, FAMILY]]);
    expect(warn).not.toHaveBeenCalled();
  });

  it('reports a declared font face that fails to load, and never loads the file', async () => {
    const face = deferred();
    mockDeclared.mockReturnValue(face.promise);
    const { fontLoader } = fakeLoader();
    const onFontError = jest.fn();
    renderFont({ fontLoader, onFontError });
    const error = new Error('blocked');

    await act(async () => face.reject(error));

    expect(onFontError.mock.calls).toEqual([[error, FAMILY]]);
    expect(fontLoader.load).not.toHaveBeenCalled();
  });

  it('tries again for the next component after a failure', async () => {
    const { fontLoader, file } = fakeLoader();
    const config = { fontLoader, onFontError: jest.fn() };
    renderFont(config);
    await act(async () => file.reject(new Error('offline')));
    renderFont(config);
    await act(async () => undefined);

    expect(fontLoader.load).toHaveBeenCalledTimes(2);
  });

  it('loads the file once for every component, then draws with the face', async () => {
    const { fontLoader, file } = fakeLoader();
    const first = renderFont({ fontLoader });
    const second = renderFont({ fontLoader });

    expect(first.current).toEqual(FALLBACK);
    expect(fontLoader.load).toHaveBeenCalledTimes(1);
    expect(fontLoader.load).toHaveBeenCalledWith(FAMILY);

    await act(async () => file.resolve());

    expect(first.current).toEqual(FACE);
    expect(second.current).toEqual(FACE);
  });

  it('waits for a font face the page already declares instead of loading the file', async () => {
    const face = deferred();
    mockDeclared.mockReturnValue(face.promise);
    const { fontLoader } = fakeLoader();
    const font = renderFont({ fontLoader });

    expect(mockDeclared).toHaveBeenCalledWith(FAMILY);
    expect(font.current).toEqual(FALLBACK);

    await act(async () => face.resolve());

    expect(font.current).toEqual(FACE);
    expect(fontLoader.load).not.toHaveBeenCalled();
  });
});
