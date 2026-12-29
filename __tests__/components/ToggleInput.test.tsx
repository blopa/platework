import { fireEvent } from '@testing-library/react';

import { ToggleInput } from '../../src/components/ToggleInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => {
  const icon = (name: string) => () => require('react').createElement('svg', { 'data-icon': name });

  return new Proxy(
    { __esModule: true },
    {
      get: (target, name) =>
        name in target ? target[name as keyof typeof target] : icon(String(name)),
    }
  );
});

const retro = createTheme('kinetic-retro');

const items = (onValueChange: (v: boolean) => void, value = false) => [
  { key: 'notes', label: 'Show notes', value, onValueChange },
];

describe('ToggleInput on the memphis skin', () => {
  it('draws an outlined pill switch with its role and state', () => {
    const { getByRole } = renderWithTheme(retro, <ToggleInput items={items(jest.fn(), true)} />);

    expect(getByRole('switch').getAttribute('aria-label')).toBe('Show notes');
  });

  it('toggles through its row when pressed', () => {
    const onValueChange = jest.fn();
    const { getByText } = renderWithTheme(retro, <ToggleInput items={items(onValueChange)} />);

    fireEvent.click(getByText('Show notes'));
    expect(onValueChange).toHaveBeenCalledWith(true);
  });
});

describe('ToggleInput switch state on the memphis skin', () => {
  it('reports aria-checked true and false from the value', () => {
    const on = renderWithTheme(retro, <ToggleInput items={items(jest.fn(), true)} />);

    expect(on.getByRole('switch').getAttribute('aria-checked')).toBe('true');
    on.unmount();

    const off = renderWithTheme(retro, <ToggleInput items={items(jest.fn(), false)} />);
    expect(off.getByRole('switch').getAttribute('aria-checked')).toBe('false');
  });

  it('shows the check glyph only when on', () => {
    const on = renderWithTheme(retro, <ToggleInput items={items(jest.fn(), true)} />);

    expect(on.getByRole('switch').querySelector('[data-icon="Check"]')).not.toBeNull();
    on.unmount();

    const off = renderWithTheme(retro, <ToggleInput items={items(jest.fn(), false)} />);
    expect(off.getByRole('switch').querySelector('[data-icon="Check"]')).toBeNull();
  });

  it('draws one divider fewer than rows', () => {
    const twoItems = [
      { key: 'notes', label: 'Show notes', value: false, onValueChange: jest.fn() },
      { key: 'steps', label: 'Show steps', value: true, onValueChange: jest.fn() },
    ];
    const { container, getAllByRole } = renderWithTheme(retro, <ToggleInput items={twoItems} />);

    expect(getAllByRole('switch')).toHaveLength(2);
    const dividers = Array.from(container.querySelectorAll('div')).filter(
      (d) => d.style.height === `${retro.skin.outline.regular}px` && d.textContent === ''
    );
    expect(dividers).toHaveLength(1);
  });
});
