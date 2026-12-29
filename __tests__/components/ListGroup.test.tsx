import { ListGroup } from '../../src/components/ListGroup';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

const rows = (n: number) =>
  Array.from({ length: n }, (_, i) => <div key={`row-${i}`}>{`Row ${i + 1}`}</div>);

const countDividers = (container: HTMLElement, height: number) =>
  Array.from(container.querySelectorAll('div')).filter(
    (d) => d.style.height === `${height}px` && d.textContent === ''
  ).length;

describe('ListGroup on the memphis skin', () => {
  it('draws a plate wrapper with the medium plate offset', () => {
    const { container } = renderWithTheme(retro, <ListGroup>{rows(2)}</ListGroup>);

    expect(
      Array.from(container.querySelectorAll('div')).some(
        (d) => d.style.paddingRight === `${retro.skin.plateOffset.md}px`
      )
    ).toBe(true);
  });

  it('draws one outline-height divider between each pair of rows', () => {
    const { container, getByText } = renderWithTheme(retro, <ListGroup>{rows(3)}</ListGroup>);

    expect(getByText('Row 3')).toBeTruthy();
    expect(countDividers(container, retro.skin.outline.regular)).toBe(2);
  });

  it('draws no plate when flush', () => {
    const { container, getByText } = renderWithTheme(retro, <ListGroup flush>{rows(2)}</ListGroup>);

    expect(getByText('Row 1')).toBeTruthy();
    expect(
      Array.from(container.querySelectorAll('div')).some(
        (d) => d.style.paddingRight === `${retro.skin.plateOffset.md}px`
      )
    ).toBe(false);
  });
});
