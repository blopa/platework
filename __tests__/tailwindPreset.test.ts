import type { Config } from 'tailwindcss';
import resolveConfig from 'tailwindcss/resolveConfig';

const nativewind: Config = require('nativewind/preset');
const platework: Config = require('../tailwind-preset');

const resolved = (presets: Config[]) =>
  resolveConfig({ content: [], presets }).theme as unknown as Record<
    string,
    Record<string, unknown>
  >;

describe('the Tailwind preset next to nativewind/preset', () => {
  const alone = resolved([nativewind]);
  const together = resolved([nativewind, platework]);

  it('leaves everything but colours and radii as NativeWind set it', () => {
    const changed = Object.keys(together).filter(
      (key) => JSON.stringify(together[key]) !== JSON.stringify(alone[key])
    );

    expect(together.boxShadow).toEqual(alone.boxShadow);
    expect(
      changed.filter(
        (key) =>
          !/colors?$|colorStops$|borderRadius|^(fill|stroke|accentColor|caretColor)$/i.test(key)
      )
    ).toEqual([]);
  });

  it('adds the theme colours and radii', () => {
    expect(together.colors).toHaveProperty(['accent', 'primary']);
    expect(together.borderRadius).toMatchObject({ card: '12px', control: '8px' });
  });
});
