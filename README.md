# platework

A plated design system for React Native, Expo and the web: thick outlines, hard offset plates instead of soft
shadows, cut slabs, stickers and a heavy italic display face. Nine colour themes, about ninety components, and a way
to replace any of them with your own.

**[Browse the components in Storybook](https://jubinganga.github.io/platework/)**, and switch theme and look from its
toolbar.

![The same screen in four themes: lime on dark, emerald on light, retro on dark and raspberry on light](docs/screenshots/themes.png)

It draws one look, the plated one. Everything about that look can be changed from your app: colours come from the
theme, shape comes from a set of numbers called the skin, and a component you want drawn differently can be swapped
for yours.

- [Components](#components)
- [Install](#install) and [set up](#set-up)
- [Themes](#themes) and [making it yours](#make-it-yours)
- [Working on the library](#working-on-the-library)

## Components

![Choice cards, buttons, cards, a calendar, number fields and a confirmation dialog](docs/screenshots/components.png)

| Group      | Some of what is there                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------- |
| Buttons    | `Button`, `IconButton`, `ActionButton`, `TextButton`, `BackButton`                             |
| Inputs     | `TextInput`, `SecretInput`, `NumericInput`, `BigNumberInput`, `StepperInput`, `Slider`         |
| Pickers    | `CalendarMonth`, `MonthYearPicker`, `TimePicker`, `HeightPicker`, `WheelPicker`, `PickerField` |
| Selection  | `SegmentedControl`, `Chip`, `Switch`, `ChoiceList`, `RadioCard`, `OptionCard`, `WeekdayPicker` |
| Cards      | `GenericCard`, `PlatedBandCard`, `InfoCard`, `Accordion`, `ListGroup`, `ListRow`, `MenuList`   |
| Stats      | `PlatedStatTile`, `StatCard`, `StatStrip`, `ProgressBar`, `StepProgressBar`                    |
| Feedback   | `CenteredDialog`, `ConfirmationDialog`, `SheetSurface`, `Snackbar`, `EmptyStateCard`           |
| Navigation | `HeaderBar`, `ModalHeader`, `NavBar`, `NavBarItem`, `PinnedFooter`                             |
| Decoration | `StickerText`, `Sticker`, `SkinTag`, `MemphisBackground`                                       |

[`src/index.ts`](src/index.ts) is the full list of exports.

## Install

There is no npm release. Install it from git, pinned to a [release tag](https://github.com/blopa/platework/tags):

```bash
npm install "platework@github:blopa/platework#<tag>"
```

It ships TypeScript source, which your bundler compiles along with your app. It needs these next to it:

```bash
npm install nativewind react-native-reanimated react-native-svg lucide-react-native @react-native-community/slider
npm install --save-dev tailwindcss@3
```

In an Expo app use `npx expo install` for the first line, so you get the versions your SDK expects. Web also needs
`react-dom` and `react-native-web`.

## Set up

The components are styled with [NativeWind 4](https://www.nativewind.dev/docs/getting-started/installation), so set
that up first. Then add the preset, and tell Tailwind to read the library's classes:

```js
// tailwind.config.js
const platework = require('platework/tailwind-preset');

module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}', platework.contentPath],
  presets: [require('nativewind/preset'), platework],
};
```

Wrap your app:

```tsx
import { Button, ThemeProvider } from 'platework';
import { expoFontLoader } from 'platework/expo';

const config = { fontLoader: expoFontLoader };

export default function App() {
  return (
    <ThemeProvider themeId="kinetic-scope" config={config}>
      <Button label="Start" onPress={() => {}} />
    </ThemeProvider>
  );
}
```

Keep `config` outside the component, or in a `useMemo`, so it stays the same object between renders.

`examples/expo` is a complete app with all of this in place.

### The display font

Headings use Rubik ExtraBold Italic, which is in `assets/fonts/rubik` (SIL Open Font License).

- **Expo:** pass `expoFontLoader` as above. It needs `expo-font`.
- **React Native without Expo:** add `Rubik-ExtraBoldItalic.ttf` to your native projects as it is (`react-native-asset`
  does this), then tell the library its name and that it is always there:

  ```tsx
  const skin = { displayFont: { family: 'Rubik-ExtraBoldItalic' } };
  const config = { fontLoader: { isLoaded: () => true, load: async () => {} } };

  <ThemeProvider skin={skin} config={config}>
    …
  </ThemeProvider>;
  ```

- **Web:** an `@font-face` your page declares under `Rubik_800ExtraBold_Italic` is used without a loader.

Until the font is ready, or without a loader, headings use the system font. If it fails to load they stay that way
and the library logs a warning. To send the failure to your error tracker instead, pass `onFontError`:

```tsx
const config = {
  fontLoader: expoFontLoader,
  onFontError: (error, family) => reportError(error, { family }),
};
```

## Themes

| Theme                 | Mode  | Accent                             |
| --------------------- | ----- | ---------------------------------- |
| `kinetic-scope`       | dark  | lime (the default)                 |
| `kinetic-depth`       | dark  | emerald                            |
| `kinetic-shock`       | dark  | pink                               |
| `kinetic-volt`        | dark  | yellow                             |
| `kinetic-varia`       | dark  | orange                             |
| `kinetic-retro`       | dark  | light green, with bright 90s tones |
| `kinetic-light`       | light | emerald                            |
| `kinetic-blush`       | light | raspberry                          |
| `kinetic-retro-light` | light | deep green, with bright 90s tones  |

`useTheme()` gives you the colours, spacing, type sizes and skin of the current one.

## Make it yours

![The same screen plated, softened by skin numbers, and unplated](docs/screenshots/looks.png)

From the smallest change to the largest:

**1. Style one element.** Controls take `className` and `style`, applied to their outer box.

```tsx
<Button label="Save" className="mt-4" style={{ alignSelf: 'center' }} />
```

**2. Change a component's defaults everywhere.**

```tsx
const config = { defaultProps: { Button: { size: 'lg', width: 'full' } } };
```

**3. Change the shape of everything.** The skin is plain numbers. Pass the ones you want different.

```tsx
const SOFTER = {
  cut: { chamfer: 0, slant: 0, jitter: 0 },
  outline: { regular: 1, strong: 2 },
  plateOffset: { sm: 2, md: 3, lg: 4 },
};

<ThemeProvider skin={SOFTER}>…</ThemeProvider>;
```

`isPlated={false}` sets all of them to zero: no plates, no outlines, no decoration.

**4. Replace a component, or one part of it.** Your component gets the same props, and is used wherever the library
draws the original, inside other components too.

```tsx
import type { ButtonProps, TextInputBoxProps } from 'platework';

function MyButton({ label, onPress }: ButtonProps) {
  /* … */
}

// Only the box around the field: focus, errors and the keyboard keep working.
function MyInputBox({ children, focused, invalid }: TextInputBoxProps) {
  /* … */
}

const config = { overrides: { Button: MyButton, 'TextInput.Box': MyInputBox } };
```

`OverrideName` lists every name you can use, so a typo is a type error. A name with a dot is one part of a component.

Musclog, the app this comes from, uses this to keep a second, flat look: it passes its flat components as `overrides`
when someone turns the plates off.

## Headers, sheets, dialogs and snackbars

The library draws these and leaves the behaviour to your app: `SheetSurface`, `SheetHeader`, `CenteredDialog`,
`ConfirmationDialog`, `ModalHeader`, `ModalFooter` and `HeaderBar` are the box and what is in it. The modal window, the
backdrop, the drag gesture, safe areas and keyboard handling are yours, so they work with the libraries you already use.

```tsx
<Modal visible={visible} transparent onRequestClose={onClose}>
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
    <CenteredDialog title="Rename" onClose={onClose}>
      …
    </CenteredDialog>
  </View>
</Modal>
```

`CalendarMonth` and `MonthYearPicker` take the days and names you worked out, in any locale. `Snackbar` draws one
message and reports when it is swiped away: which message is on screen, and for how long, is up to you.

`ChipScroller` scrolls with React Native's `ScrollView`. If your screens have a swipe gesture that takes the drag from
it, pass the one from `react-native-gesture-handler` as `chipScrollView` in the config.

## Bottom bars, footers and pickers

`NavBar` is the box of a bottom bar. Put a `NavBarItem` in it for each tab, and a `NavBarCenterButton` if you have one.
Pass the phone's bottom safe area as `bottomInset`. Which tab is active and where a tap goes is up to your router.

```tsx
<NavBar bottomInset={insets.bottom}>
  <NavBarItem icon={Home} label="Home" active={tab === 'home'} onPress={() => go('home')} />
  <NavBarCenterButton
    icon={Camera}
    accessibilityLabel="Take a photo"
    active={false}
    onPress={openCamera}
  />
  <NavBarItem
    icon={User}
    label="Profile"
    active={tab === 'profile'}
    onPress={() => go('profile')}
  />
</NavBar>
```

`PinnedFooter` floats over the bottom of its parent and fades into the background. `onHeightChange` tells you how much
room to leave under the content.

`WheelPicker` is one scrolling column. Put two or three side by side for a time or a height. `PickerField` is the field
that opens a picker: it draws the box and the edit icon, and you draw the value.

## Text, haptics and numbers

The library has no opinion on these. Pass what your app uses:

```tsx
const config = {
  labels: { back: t('back'), increase: t('increase') },
  haptics: { selection: () => Haptics.selectionAsync(), toggle: () => Haptics.selectionAsync() },
  numberFormat: { locale: 'pt-BR', formatInteger, formatDecimal },
};
```

Labels are English and haptics are off until you do.

## If you already manage the theme

`ThemeProvider` sets the colour variables NativeWind reads. An app that sets them itself can use
`ThemeContextProvider` with a theme from `createTheme(themeId, options)`: it passes the theme down and renders nothing.

## Working on the library

```bash
npm install
npm test
npm run typecheck
npm run format
```

`npm run storybook` shows the components from `src/` at <http://localhost:6006> and reloads as you edit them. Stories
are in `stories/`. A push to `main` publishes them to GitHub Pages (`.github/workflows/storybook.yml`).

To see a change on a device, reinstall the library in the example with `npm install platework` in `examples/expo`, then
`npm run web`.

A new theme is a file in `themes/` and a line in `theme/registry.js`.

Tests go in `__tests__/`, in the folder that matches `src/`. `renderWithTheme(theme, element)` from `test-utils/` draws
an element in a theme.

### Releasing

On a clean `main`, run `npm version patch` (or `minor`), then `git push --follow-tags`. That commits the new version
and tags it with the same number. CI fails on a tag that is not the version in `package.json`.

## License

GPL-3.0-or-later. An app that includes this library and is distributed to others has to be released under a
compatible license too.
