import * as nativeTransition from '../../src/transition/themeTransition';
import * as webTransition from '../../src/transition/themeTransition.web';

describe('theme transition platform parity', () => {
  it('the web module exports every value the native module does', () => {
    const webValues = Object.keys(webTransition);

    for (const name of Object.keys(nativeTransition)) {
      expect(webValues).toContain(name);
    }
  });
});
