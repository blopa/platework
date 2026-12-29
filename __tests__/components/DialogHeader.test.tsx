import { fireEvent } from '@testing-library/react';

import { DialogHeader } from '../../src/components/DialogHeader';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const retro = createTheme('kinetic-retro');

describe('DialogHeader on the memphis skin', () => {
  it('draws title and subtitle and closes from the labelled key', () => {
    const onClose = jest.fn();
    const { getByRole, getByText } = renderWithTheme(
      retro,
      <DialogHeader title="Title" subtitle="Sub" onClose={onClose} />
    );

    expect(getByText('Title')).toBeTruthy();
    expect(getByText('Sub')).toBeTruthy();
    fireEvent.click(getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('takes the close label from the config', () => {
    const { getByRole } = renderWithTheme(
      retro,
      <DialogHeader title="Title" onClose={jest.fn()} />,
      { labels: { close: 'Sluiten' } }
    );

    expect(getByRole('button', { name: 'Sluiten' })).toBeTruthy();
  });

  it('does not close while disabled', () => {
    const onClose = jest.fn();
    const { getByRole } = renderWithTheme(
      retro,
      <DialogHeader title="Title" onClose={onClose} disabled />
    );

    fireEvent.click(getByRole('button', { name: 'Close' }));
    expect(onClose).not.toHaveBeenCalled();
  });
});
