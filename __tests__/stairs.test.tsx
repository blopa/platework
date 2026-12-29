import { render } from '@testing-library/react';

import { Stairs } from '../src/skin/decor/Stairs';

function lineWidths(step: number) {
  const { container } = render(<Stairs step={step} color="#0000ff" outline="#000000" />);

  return Array.from(container.querySelectorAll('path'), (path) =>
    Number(path.getAttribute('stroke-width'))
  );
}

describe('Stairs', () => {
  it('scales its lines with the step', () => {
    expect(lineWidths(10)).toEqual([9, 5]);
    expect(lineWidths(5)).toEqual([4.5, 2.5]);
  });
});
