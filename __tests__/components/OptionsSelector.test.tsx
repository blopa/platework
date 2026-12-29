import { fireEvent, screen, waitFor } from '@testing-library/react';

import type { SelectorOption } from '../../src/components/OptionsMultiSelector/utils';
import { OptionsSelector } from '../../src/components/OptionsSelector';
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

jest.mock('../../src/hooks/useIsCramped', () => ({ useIsCramped: () => false }));

const retro = createTheme('kinetic-retro');

function FakeIcon() {
  return <svg data-icon="Fake" />;
}

const options: SelectorOption<string>[] = [
  {
    id: 'kg',
    label: 'Kilograms',
    description: 'Metric weights',
    icon: FakeIcon,
    iconBgColor: '#000',
    iconColor: '#fff',
  },
  {
    id: 'lbs',
    label: 'Pounds',
    description: 'Imperial weights',
    icon: FakeIcon,
    iconBgColor: '#000',
    iconColor: '#fff',
    imageUrl: 'https://example.com/lbs.png',
  },
];

const selector = (selectedId: string, onSelect = jest.fn(), disabled?: boolean) => (
  <OptionsSelector
    title="Units"
    options={options}
    selectedId={selectedId}
    onSelect={onSelect}
    disabled={disabled}
  />
);

describe('OptionsSelector', () => {
  it('renders labelled radios whose checked state follows selectedId', () => {
    renderWithTheme(retro, selector('lbs'));

    expect(screen.getByRole('radio', { name: 'Kilograms' }).getAttribute('aria-checked')).toBe(
      'false'
    );
    expect(screen.getByRole('radio', { name: 'Pounds' }).getAttribute('aria-checked')).toBe('true');
  });

  it('calls onSelect with the id and blocks disabled taps', () => {
    const onSelect = jest.fn();
    const { rerender } = renderWithTheme(retro, selector('kg', onSelect));

    fireEvent.click(screen.getByRole('radio', { name: 'Pounds' }));
    expect(onSelect).toHaveBeenCalledWith('lbs');

    rerender(selector('kg', onSelect, true));
    fireEvent.click(screen.getByRole('radio', { name: 'Pounds' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('draws the photo for an option with imageUrl and the icon for one without', async () => {
    const { container } = renderWithTheme(retro, selector('kg'));

    await waitFor(() =>
      expect(container.querySelector('img[src="https://example.com/lbs.png"]')).not.toBeNull()
    );
    expect(container.querySelector('[data-icon="Fake"]')).not.toBeNull();
  });

  it('draws the check glyph only on the selected radio', () => {
    renderWithTheme(retro, selector('kg'));

    expect(
      screen.getByRole('radio', { name: 'Kilograms' }).querySelector('[data-icon="Check"]')
    ).not.toBeNull();
    expect(
      screen.getByRole('radio', { name: 'Pounds' }).querySelector('[data-icon="Check"]')
    ).toBeNull();
  });

  it('lets a host app draw the row', () => {
    const onSelect = jest.fn();
    renderWithTheme(retro, selector('kg', onSelect), {
      overrides: {
        'OptionsSelector.Row': ({ option, selected, showTile, onPress }: any) => (
          <button onClick={onPress}>{`${option.label}:${selected}:${showTile}`}</button>
        ),
      },
    });

    expect(screen.getByText('Kilograms:true:true')).toBeTruthy();
    fireEvent.click(screen.getByText('Pounds:false:true'));
    expect(onSelect).toHaveBeenCalledWith('lbs');
  });
});
