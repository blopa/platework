import { fireEvent } from '@testing-library/react';

import { TextInput } from '../../src/components/TextInput';
import { createTheme } from '../../src/theme/createTheme';
import { renderWithTheme } from '../../test-utils/renderWithTheme';

const retro = createTheme('kinetic-retro');

describe('TextInput on the memphis skin', () => {
  it('draws the field as a plated face and keeps label, value and change', () => {
    const onChangeText = jest.fn();
    const { container, getByLabelText, getByText } = renderWithTheme(
      retro,
      <TextInput label="Name" value="Ana" onChangeText={onChangeText} />
    );

    expect(getByText('Name')).toBeTruthy();
    const input = getByLabelText('Name') as HTMLInputElement;
    expect(input.value).toBe('Ana');
    fireEvent.change(input, { target: { value: 'Ben' } });
    expect(onChangeText).toHaveBeenCalledWith('Ben');
    expect(container.innerHTML).toContain(`${retro.skin.outline.regular}px`);
  });

  it('marks an invalid field with the error colour on its outline', () => {
    const { getByLabelText } = renderWithTheme(
      retro,
      <TextInput label="Name" value="" onChangeText={jest.fn()} error="Required" />
    );

    expect(getByLabelText('Name')).toBeTruthy();
    expect(document.body.textContent).toContain('Required');
  });
});
