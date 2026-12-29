import { fireEvent, render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import {
  Button,
  type ButtonProps,
  createTheme,
  GenericCard,
  ListRow,
  Switch,
  TextInput,
  type TextInputBoxProps,
  ThemeContextProvider,
  usePlatedSkin,
  useTheme,
} from '../src';

const THEME = createTheme('kinetic-scope');

function plates(container: HTMLElement) {
  const offset = `${THEME.skin.plateOffset.sm}px`;

  return Array.from(container.querySelectorAll<HTMLElement>('div')).filter(
    (node) => node.style.paddingRight === offset
  ).length;
}

describe('without a provider', () => {
  it('draws plated controls in the default theme', () => {
    const onPress = jest.fn();
    const { container } = render(<Button label="Save" onPress={onPress} />);

    fireEvent.click(screen.getByRole('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(plates(container)).toBeGreaterThan(0);
  });
});

describe('overrides', () => {
  it('replaces a component, with the props it was given', () => {
    const OwnButton = ({ label, variant }: ButtonProps) => <Text>{`own ${label} ${variant}`}</Text>;
    const { container } = render(
      <ThemeContextProvider theme={THEME} config={{ overrides: { Button: OwnButton } }}>
        <Button label="Save" variant="outline" />
      </ThemeContextProvider>
    );

    expect(container.textContent).toBe('own Save outline');
  });

  it('replaces a component where the library itself draws it', () => {
    const { container } = render(
      <ThemeContextProvider
        theme={THEME}
        config={{ overrides: { SkinPressable: () => <Text>own box</Text> } }}
      >
        <ListRow title="Weight" variant="card" />
      </ThemeContextProvider>
    );

    expect(container.textContent).toBe('own box');
  });

  it('replaces one slot and keeps the rest of the component working', () => {
    const boxes: Pick<TextInputBoxProps, 'focused' | 'invalid'>[] = [];
    const OwnBox = ({ children, focused, invalid }: TextInputBoxProps) => {
      boxes.push({ focused, invalid });

      return children;
    };

    const onChangeText = jest.fn();
    render(
      <ThemeContextProvider theme={THEME} config={{ overrides: { 'TextInput.Box': OwnBox } }}>
        <TextInput label="Name" value="" onChangeText={onChangeText} error="Required" />
      </ThemeContextProvider>
    );

    const input = screen.getByLabelText('Name');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'Ana' } });

    expect(onChangeText).toHaveBeenCalledWith('Ana');
    expect(boxes.at(-1)).toEqual({ focused: true, invalid: true });
    expect(screen.getByText('Required')).toBeTruthy();
  });

  it('reaches a nested provider that brings only a theme', () => {
    const { container } = render(
      <ThemeContextProvider
        theme={THEME}
        config={{ overrides: { Button: () => <Text>own</Text> } }}
      >
        <ThemeContextProvider theme={createTheme('kinetic-light')}>
          <Button label="Save" />
        </ThemeContextProvider>
      </ThemeContextProvider>
    );

    expect(container.textContent).toBe('own');
  });
});

describe('default props', () => {
  it('sit under the props a component is given', () => {
    const seen: ButtonProps[] = [];
    const Spy = (props: ButtonProps) => {
      seen.push(props);

      return null;
    };

    render(
      <ThemeContextProvider
        theme={THEME}
        config={{
          overrides: { Button: Spy },
          defaultProps: { Button: { size: 'lg', width: 'full' } },
        }}
      >
        <Button label="Save" size="sm" />
      </ThemeContextProvider>
    );

    expect(seen[0]).toMatchObject({ label: 'Save', size: 'sm', width: 'full' });
  });
});

describe('custom styles and skins', () => {
  it('puts className and style on the outside of a control', () => {
    render(<Button label="Save" testID="save" style={{ marginTop: 7 }} />);

    expect(getComputedStyle(screen.getByTestId('save')).marginTop).toBe('7px');
  });

  it('merges skin numbers over the theme’s own', () => {
    const plateOffset = { sm: 0, md: 0, lg: 0 };
    const theme = createTheme('kinetic-scope', { skin: { plateOffset } });
    const { container } = render(
      <ThemeContextProvider theme={theme}>
        <Button label="Save" />
      </ThemeContextProvider>
    );

    expect(theme.skin.plateOffset).toEqual(plateOffset);
    expect(theme.skin.outline).toEqual(THEME.skin.outline);
    expect(plates(container)).toBe(0);
  });

  it('draws every control with a flat skin, which has no tones of its own', () => {
    const flat = createTheme('kinetic-scope', { isPlated: false });
    let toneFill = '';
    function Probe() {
      toneFill = usePlatedSkin().tones.primary.fill;

      return <Text>{useTheme().skin.id}</Text>;
    }

    render(
      <ThemeContextProvider theme={flat}>
        <Probe />
        <Button label="Save" />
        <Switch value onValueChange={jest.fn()} accessibilityLabel="Reminders" />
        <GenericCard>
          <Text>Card</Text>
        </GenericCard>
        <ListRow title="Weight" />
        <TextInput label="Name" value="" onChangeText={jest.fn()} />
      </ThemeContextProvider>
    );

    expect(screen.getByText('flat')).toBeTruthy();
    expect(toneFill).toBe(flat.colors.accent.primary);
    expect(screen.getByText('Card')).toBeTruthy();
  });
});
