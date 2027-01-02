import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Text } from 'react-native';

import {
  Button,
  CenteredDialog,
  ConfirmationDialog,
  SheetHeader,
  SheetSurface,
  Snackbar,
  useTheme,
} from '../src';
import { Frame } from './Frame';

// The library draws the box; the modal window and backdrop belong to the app.
const meta = { title: 'Feedback/Dialogs and snackbars' } satisfies Meta;

export default meta;

function Body({ children }: { children: string }) {
  const theme = useTheme();

  return <Text style={{ color: theme.colors.text.primary, padding: 16 }}>{children}</Text>;
}

export const Confirmation: StoryObj = {
  render: () => (
    <Frame>
      <ConfirmationDialog
        title="Delete workout?"
        message="This cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Keep it"
        onCancel={() => {}}
        onConfirm={() => {}}
        variant="destructive"
      />
    </Frame>
  ),
};

export const Dialog: StoryObj = {
  render: () => (
    <Frame>
      <CenteredDialog
        title="Rename"
        onClose={() => {}}
        footer={<Button label="Save" width="full" onPress={() => {}} />}
      >
        <Body>Anything can go in the middle.</Body>
      </CenteredDialog>
    </Frame>
  ),
};

export const Sheet: StoryObj = {
  render: () => (
    <Frame>
      <SheetSurface>
        <SheetHeader title="Add exercise" subtitle="Upper body" onClose={() => {}} />
        <Body>The drag gesture is yours.</Body>
      </SheetSurface>
    </Frame>
  ),
};

export const Snackbars: StoryObj = {
  render: () => (
    <Frame>
      <Snackbar
        snackbar={{ id: 1, type: 'success', message: 'Workout saved', action: 'Undo' }}
        onDismiss={() => {}}
      />
      <Snackbar
        snackbar={{ id: 2, type: 'error', message: 'Could not sync', subtitle: 'Try again later' }}
        onDismiss={() => {}}
      />
    </Frame>
  ),
};
