import { getButtonBasis } from '../../src/components/buttonMetrics';
import { createTheme } from '../../src/theme/createTheme';

const retro = createTheme('kinetic-retro');
const flat = createTheme('kinetic-depth', { isPlated: false });

const GAP = 12;
// The width inside a confirmation dialog, by window width.
const RETRO_ROW = { 320: 193.5, 390: 263.5 };

const basis = (label: string, options = {}) =>
  getButtonBasis(retro, label, { size: 'sm', ...options });
const sharesRow = (labels: string[], rowWidth: number) =>
  2 * Math.max(...labels.map((label) => basis(label))) + GAP <= rowWidth;

describe('getButtonBasis', () => {
  it('lets short labels share a row on the narrowest phone', () => {
    expect(sharesRow(['Cancel', 'Delete'], RETRO_ROW[320])).toBe(true);
  });

  it.each([
    ['Cancel', 'Restore the rest'],
    ['Cancel', 'Replace my data'],
    ['Abbrechen', 'Meine Daten ersetzen'],
    ['Отмена', 'Заменить мои данные'],
  ])('stacks %s and %s on the narrowest phone and pairs them on a wider one', (cancel, confirm) => {
    expect(sharesRow([cancel, confirm], RETRO_ROW[320])).toBe(false);
    expect(sharesRow([cancel, confirm], RETRO_ROW[390])).toBe(true);
  });

  it.each([
    ['Abbrechen', 'Den Rest wiederherstellen'],
    ['Отмена', 'Восстановить остальное'],
  ])('stacks %s and %s wherever their longest word would break', (cancel, confirm) => {
    expect(sharesRow([cancel, confirm], RETRO_ROW[390])).toBe(false);
  });

  it('counts the spinner and the spacer a loading button draws', () => {
    expect(basis('Delete', { loading: true })).toBeGreaterThan(basis('Delete'));
  });

  it('grows with large text, up to the scale the label itself stops at', () => {
    const at = (fontScale: number) => basis('Delete', { fontScale });

    expect(at(1.3)).toBeGreaterThan(at(1));
    expect(at(2)).toBe(at(1.3));
    expect(at(0.8)).toBe(at(1));
  });

  it('needs less room without a plate', () => {
    expect(getButtonBasis(flat, 'Cancel', { size: 'sm' })).toBeLessThan(basis('Cancel'));
  });
});
