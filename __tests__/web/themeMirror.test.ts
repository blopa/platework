import { createThemeMirror, type ThemeMirror } from '../../src/web/themeMirror';

const KEY = 'theme';
const newVisitor: ThemeMirror = { preference: 'a', themeId: 'a', variables: { '--c': 'a' } };
const variablesFor = (themeId: string) => (themeId === 'gone' ? undefined : { '--c': themeId });
const create = () => createThemeMirror({ storageKey: KEY, newVisitor, variablesFor });
const stored = () => JSON.parse(localStorage.getItem(KEY) ?? 'null');

beforeEach(() => localStorage.clear());

describe('createThemeMirror', () => {
  it('starts empty, on the server too', () => {
    const mirror = create();

    expect(mirror.get()).toBeNull();
    expect(mirror.getServer()).toBeNull();
    expect(stored()).toBeNull();
  });

  it('reads what an earlier visit stored', () => {
    localStorage.setItem(KEY, JSON.stringify({ preference: 'b' }));

    expect(create().get()).toEqual({ preference: 'b' });
  });

  it.each(['not json', '{}', 'null'])('ignores a stored %s', (raw) => {
    localStorage.setItem(KEY, raw);

    expect(create().get()).toBeNull();
  });

  it('writes a choice over the new-visitor look and tells its listeners', () => {
    const mirror = create();
    const listener = jest.fn();
    const unsubscribe = mirror.subscribe(listener);

    mirror.setPlated(false);
    mirror.setBackground(true);
    unsubscribe();
    mirror.setPreference('b');

    expect(listener).toHaveBeenCalledTimes(2);
    expect(stored()).toEqual({ ...newVisitor, preference: 'b', plated: false, background: true });
  });

  it('records a resolved theme with its palette, once', () => {
    const mirror = create();
    const listener = jest.fn();
    mirror.subscribe(listener);

    mirror.record('system', 'b', 'plated', true, null);
    mirror.record('system', 'b', 'plated', true, null);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(stored()).toEqual({
      preference: 'system',
      themeId: 'b',
      skinId: 'plated',
      variables: { '--c': 'b' },
      plated: true,
      background: null,
    });
  });

  it('records nothing for a theme with no palette', () => {
    const mirror = create();

    mirror.record('gone', 'gone');

    expect(mirror.get()).toBeNull();
  });

  it('keeps working when storage cannot be written', () => {
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full');
    });
    const mirror = create();

    mirror.setPreference('b');

    expect(mirror.get()?.preference).toBe('b');
    setItem.mockRestore();
  });
});
