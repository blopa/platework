import { fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { clampHeightInches, HeightPicker } from '../../src/components/HeightPicker';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('react-native', () => {
  const { createElement, forwardRef, useImperativeHandle } = jest.requireActual('react');
  const ScrollView = forwardRef((props: { children: ReactNode }, ref: unknown) => {
    useImperativeHandle(ref, () => ({ scrollTo: () => {} }));

    return createElement('div', null, props.children);
  });

  return { ...jest.requireActual('react-native'), ScrollView };
});

const labels = { caption: 'Your height', feet: 'Feet', inches: 'Inches' };

/** A wheel row is one text with its unit inside it. */
const row = (text: string) =>
  screen.getByText(
    (_, element) => element?.getAttribute('dir') === 'auto' && element.textContent === text
  );

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('clampHeightInches', () => {
  it.each([
    [67, 67],
    [70.6, 71],
    [5, 17],
    [200, 104],
  ])('shows %d inches as %d', (totalInches, expected) => {
    expect(clampHeightInches(totalInches)).toBe(expected);
  });
});

describe('HeightPicker', () => {
  const renderPicker = () => {
    const onChange = jest.fn();
    renderWithTheme(
      createTheme('kinetic-retro'),
      <HeightPicker value={67} onChange={onChange} labels={labels} />
    );

    return onChange;
  };

  it('shows the height and the given labels', () => {
    renderPicker();

    // The large readout and the inches wheel both say it.
    expect(screen.getAllByText('07')).toHaveLength(2);
    for (const label of Object.values(labels)) {
      expect(screen.getByText(label)).toBeTruthy();
    }
  });

  it('keeps the inches when the feet change, and the feet when the inches change', () => {
    const onChange = renderPicker();

    fireEvent.click(row('6 ft'));
    fireEvent.click(row('03 in'));
    expect(onChange.mock.calls).toEqual([[6 * 12 + 7], [5 * 12 + 3]]);
  });
});
