import { fireEvent, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import { BigNumberInput, type BigNumberInputBoxProps } from '../../src/components/BigNumberInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('react-native-svg', () => {
  const host =
    (tag: string) =>
    ({ children, ...props }: { children?: ReactNode } & Record<string, unknown>) =>
      require('react').createElement(tag, props, children);

  return { __esModule: true, default: host('svg'), Path: host('path'), Rect: host('rect') };
});

const retro = createTheme('kinetic-retro');

const input = (onChange = jest.fn()) => (
  <BigNumberInput
    label="Protein"
    value="12"
    onChange={onChange}
    topRightElement={<Text>g</Text>}
    size="half"
  />
);

describe('BigNumberInput', () => {
  it('draws the plated field and forwards changes', () => {
    const onChange = jest.fn();
    renderWithTheme(retro, input(onChange));

    expect(screen.getByText('Protein')).toBeTruthy();
    expect(screen.getByText('g')).toBeTruthy();
    fireEvent.change(screen.getByDisplayValue('12'), { target: { value: '15' } });
    expect(onChange).toHaveBeenCalledWith('15');
  });

  it('lets a host app draw the box and tells it about focus', () => {
    renderWithTheme(retro, input(), {
      overrides: {
        'BigNumberInput.Box': ({
          focused,
          variant,
          size,
          padding,
          children,
        }: BigNumberInputBoxProps) => (
          <div>
            <p>{`box:${focused}:${variant}:${size}:${padding}`}</p>
            {children}
          </div>
        ),
      },
    });

    const padding = retro.spacing.padding.base;
    expect(screen.getByText(`box:false:default:half:${padding}`)).toBeTruthy();
    fireEvent.focus(screen.getByDisplayValue('12'));
    expect(screen.getByText(`box:true:default:half:${padding}`)).toBeTruthy();
    fireEvent.blur(screen.getByDisplayValue('12'));
    expect(screen.getByText(`box:false:default:half:${padding}`)).toBeTruthy();
  });
});
