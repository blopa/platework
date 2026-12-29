import { fireEvent, screen } from '@testing-library/react';
import { Pressable, Text } from 'react-native';

import { SkinBox, SkinPressable, useSkinInk } from '../../src/skin/SkinBox';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

function InkProbe({ tone }: { tone: 'neutral' | 'info' }) {
  const ink = useSkinInk(tone);

  return <Text>{ink === null ? 'no ink' : `ink:${ink}`}</Text>;
}

describe('SkinBox', () => {
  it('renders its children on the retro theme', () => {
    renderWithTheme(
      retro,
      <SkinBox tone="info" className="p-2">
        <Text>Retro child</Text>
      </SkinBox>
    );

    expect(screen.getByText('Retro child')).toBeTruthy();
  });
});

describe('SkinPressable', () => {
  it('calls onPress, onPressIn and onPressOut on the retro theme', () => {
    const onPress = jest.fn();
    const onPressIn = jest.fn();
    const onPressOut = jest.fn();
    renderWithTheme(
      retro,
      <SkinPressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
        <Text>Retro press</Text>
      </SkinPressable>
    );

    fireEvent.mouseDown(screen.getByText('Retro press'));
    fireEvent.mouseUp(screen.getByText('Retro press'));
    fireEvent.click(screen.getByText('Retro press'));

    expect(onPressIn).toHaveBeenCalled();
    expect(onPressOut).toHaveBeenCalled();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress while disabled on the retro theme', () => {
    const onPress = jest.fn();
    renderWithTheme(
      retro,
      <SkinPressable disabled onPress={onPress}>
        <Text>Disabled retro</Text>
      </SkinPressable>
    );

    fireEvent.click(screen.getByText('Disabled retro'));

    expect(onPress).not.toHaveBeenCalled();
  });

  it('leaves the role to the caller on the retro theme, so buttons never nest', () => {
    const { container } = renderWithTheme(
      retro,
      <SkinPressable onPress={jest.fn()}>
        <Pressable accessibilityRole="button">
          <Text>Menu</Text>
        </Pressable>
      </SkinPressable>
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelector('button button')).toBeNull();
  });

  it('passes a role the caller asks for through on the retro theme', () => {
    renderWithTheme(
      retro,
      <SkinPressable accessibilityRole="button" onPress={jest.fn()}>
        <Text>Retro button</Text>
      </SkinPressable>
    );

    expect(screen.getByRole('button')).toBeTruthy();
  });
});

describe('useSkinInk', () => {
  it('returns null for the neutral tone on the retro theme', () => {
    renderWithTheme(retro, <InkProbe tone="neutral" />);

    expect(screen.getByText('no ink')).toBeTruthy();
  });

  it('returns the tone ink string for the info tone on the retro theme', () => {
    renderWithTheme(retro, <InkProbe tone="info" />);

    expect(screen.getByText(/^ink:/)).toBeTruthy();
  });
});
