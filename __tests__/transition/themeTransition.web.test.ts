import { changeThemeAnimated } from '../../src/transition/themeTransition.web';

describe('themeTransition web styles', () => {
  beforeEach(() => {
    document.getElementById('platework-theme-transition')?.remove();
  });

  it('adds the transition and reduced-motion rules once, to the head', async () => {
    await changeThemeAnimated(() => Promise.resolve());
    await changeThemeAnimated(() => Promise.resolve());

    const styles = document.querySelectorAll('style#platework-theme-transition');
    expect(styles).toHaveLength(1);
    expect(styles[0].parentElement).toBe(document.head);

    const css = styles[0].textContent ?? '';
    expect(css).toContain('html.theme-transitioning');
    expect(css).toContain('320ms');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('transition: none !important');
  });
});
