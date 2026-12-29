import { IconBadge } from '../../src/components/IconBadge';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

function Glyph({ color }: { size: number; color: string }) {
  return <span data-color={color} data-testid="glyph" />;
}

const plated = (root: Element) =>
  Array.from(root.querySelectorAll('div')).some((d) => d.style.paddingBottom === '4px');

it('is a plated sticker with the sticker ink on the memphis skin', () => {
  const { container, getByTestId } = renderWithTheme(
    retro,
    <IconBadge icon={Glyph} color="#ff0000" backgroundColor="#00ff00" tone="lilac" />
  );

  expect(plated(container)).toBe(true);
  expect(getByTestId('glyph').getAttribute('data-color')).toBe(retro.skin.tones?.lilac.ink);
});
