import { SectionLabel } from '../../src/components/SectionLabel';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('SectionLabel on the memphis skin', () => {
  it('adds a hidden primary-tone bar under the text and keeps the header role', () => {
    const { getByRole, getByText } = renderWithTheme(retro, <SectionLabel>Goals</SectionLabel>);

    expect(getByRole('heading').textContent).toBe('Goals');
    const label = getByText('Goals');
    const bar = label.parentElement?.lastElementChild as HTMLElement;
    expect(bar).toBeTruthy();
    expect(bar.textContent).toBe('');
    expect(bar.parentElement).toBe(label.parentElement);
  });
});
