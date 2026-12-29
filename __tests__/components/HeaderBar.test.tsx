import { fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { HeaderBar } from '../../src/components/HeaderBar';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

jest.mock('lucide-react-native', () => ({ ArrowLeft: () => null }));

const retro = createTheme('kinetic-retro');

describe('HeaderBar', () => {
  it('draws the root form with a big title and no back button', () => {
    renderWithTheme(
      retro,
      <HeaderBar title="Settings" subtitle="All of it" testID="header" actions={<Text>Act</Text>} />
    );

    expect(screen.getByRole('heading').textContent).toBe('Settings');
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('All of it')).toBeTruthy();
    expect(screen.getByText('Act')).toBeTruthy();
    expect(screen.getByTestId('header').style.borderBottomWidth).toBe(
      `${retro.skin.outline.regular}px`
    );
  });

  it('draws a plated back button in the pushed form and goes back', () => {
    const onBack = jest.fn();
    renderWithTheme(retro, <HeaderBar title="Settings" onBack={onBack} backTestID="back" />);

    const back = screen.getByTestId('back');
    expect(back.getAttribute('aria-label')).toBeTruthy();
    fireEvent.click(back);
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('keeps the title as a hidden heading beside center content', () => {
    renderWithTheme(
      retro,
      <HeaderBar title="Diary" subtitle="Hidden" center={<Text>Picker</Text>} />
    );

    expect(screen.getByRole('heading').textContent).toBe('Diary');
    expect(screen.getByText('Picker')).toBeTruthy();
    expect(screen.queryByText('Hidden')).toBeNull();
  });

  it('lets a host replace the frame', () => {
    renderWithTheme(retro, <HeaderBar title="Settings" onBack={() => {}} />, {
      overrides: {
        'HeaderBar.Frame': ({ pushed, children }: { pushed: boolean; children: any }) => (
          <>
            <Text>{pushed ? 'pushed frame' : 'root frame'}</Text>
            {children}
          </>
        ),
      },
    });

    expect(screen.getByText('pushed frame')).toBeTruthy();
  });
});
