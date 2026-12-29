import { useMemo } from 'react';

import { isPlated, type PlatedSkin } from '../theme/skin';
import { useTheme } from './useTheme';

/**
 * The skin a plated component is drawn with. A flat skin (every number zero) is
 * completed with tones from the palette, so it draws without outlines or plates.
 */
export function usePlatedSkin(): PlatedSkin {
  const { skin, fallbackTones } = useTheme();

  return useMemo(
    () =>
      isPlated(skin)
        ? skin
        : ({
            ...skin,
            id: 'plated',
            tones: fallbackTones,
            swatches: null,
          } as unknown as PlatedSkin),
    [skin, fallbackTones]
  );
}
