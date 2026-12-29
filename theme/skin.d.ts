export function createBackgroundPalette(
  skinPalette: any,
  palette: any,
  mode: any
):
  | Readonly<
      | {
          grainInk: any;
          grainInkOpacity: 0.1;
          grainTint: any;
          grainTintOpacity: 0.15;
          line: '#fb7da8';
          lineOpacity: 0.24;
          outline: '#f7cb46';
          outlineOpacity: 0.2;
          curve: '#c0f7fe';
          curveOpacity: 0.15;
          dots: '#f7cb46';
          dotsOpacity: 0.23;
        }
      | {
          grainInk: any;
          grainInkOpacity: 0.08;
          grainTint: '#552cb7';
          grainTintOpacity: 0.12;
          line: '#fb7da8';
          lineOpacity: 0.42;
          outline: '#f7cb46';
          outlineOpacity: 0.55;
          curve: '#058cd7';
          curveOpacity: 0.22;
          dots: '#f7cb46';
          dotsOpacity: 0.6;
        }
    >
  | Readonly<
      | {
          grainInk: any;
          grainInkOpacity: 0.09;
          grainTint: any;
          grainTintOpacity: 0.1;
          line: any;
          lineOpacity: 0.2;
          outline: any;
          outlineOpacity: 0.2;
          curve: any;
          curveOpacity: 0.18;
          dots: any;
          dotsOpacity: 0.2;
        }
      | {
          grainInk: any;
          grainInkOpacity: 0.07;
          grainTint: any;
          grainTintOpacity: 0.1;
          line: any;
          lineOpacity: 0.26;
          outline: any;
          outlineOpacity: 0.25;
          curve: any;
          curveOpacity: 0.18;
          dots: any;
          dotsOpacity: 0.28;
        }
    >;
/**
 * Derive plated tones strictly from a theme's neutral surfaces and brand ramp so
 * non-Retro plated themes keep their own restrained colours instead of Memphis candy hues.
 */
export function createPaletteTones(
  palette: any,
  mode: any
): Readonly<{
  dark: Readonly<{
    fill: any;
    plate: string;
    ink: any;
    inkSoft: any;
    outline: any;
  }>;
  primary: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  yellow: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  paper: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  cyan: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  pink: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  orange: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
  lilac: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: any;
  }>;
}>;
export const FLAT_SKIN: Readonly<{
  id: 'flat';
  outline: Readonly<{
    regular: 0;
    strong: 0;
  }>;
  plateOffset: Readonly<{
    sm: 0;
    md: 0;
    lg: 0;
  }>;
  cut: Readonly<{
    chamfer: 0;
    slant: 0;
    jitter: 0;
  }>;
  pressTravel: 0;
  decorDensity: 0;
  displayFont: null;
}>;
export const MEMPHIS_SKIN: Readonly<{
  outline: Readonly<{
    regular: 2;
    strong: 3;
  }>;
  plateOffset: Readonly<{
    sm: 4;
    md: 6;
    lg: 8;
  }>;
  cut: Readonly<{
    chamfer: 12;
    slant: 8;
    jitter: 3;
  }>;
  pressTravel: 1;
  decorDensity: 1;
  displayFont: Readonly<{
    family: 'Rubik_800ExtraBold_Italic';
  }>;
  id: 'memphis';
}>;
export const MEMPHIS_SWATCHES: Readonly<{
  orange: '#ffc567';
  pink: '#fb7da8';
  red: '#fd5a46';
  purple: '#552cb7';
  green: '#00995e';
  blue: '#058cd7';
  magenta: '#fe90e8';
  lightCyan: '#c0f7fe';
  lightGreen: '#99e885';
  yellow: '#f7cb46';
  lightYellow: '#ffdc8b';
  black: '#000000';
}>;
export const MEMPHIS_TONES: Readonly<{
  primary: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  cyan: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  pink: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  orange: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  yellow: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  lilac: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
  paper: Readonly<{
    fill: any;
    plate: any;
    ink: string;
    inkSoft: string;
    outline: '#000000';
  }>;
}>;
export const PLATED_SKIN: Readonly<{
  outline: Readonly<{
    regular: 2;
    strong: 3;
  }>;
  plateOffset: Readonly<{
    sm: 4;
    md: 6;
    lg: 8;
  }>;
  cut: Readonly<{
    chamfer: 12;
    slant: 8;
    jitter: 3;
  }>;
  pressTravel: 1;
  decorDensity: 1;
  displayFont: Readonly<{
    family: 'Rubik_800ExtraBold_Italic';
  }>;
  id: 'plated';
}>;
export const SKINS: Readonly<{
  flat: typeof FLAT_SKIN;
  plated: Readonly<{
    outline: Readonly<{
      regular: 2;
      strong: 3;
    }>;
    plateOffset: Readonly<{
      sm: 4;
      md: 6;
      lg: 8;
    }>;
    cut: Readonly<{
      chamfer: 12;
      slant: 8;
      jitter: 3;
    }>;
    pressTravel: 1;
    decorDensity: 1;
    displayFont: Readonly<{
      family: 'Rubik_800ExtraBold_Italic';
    }>;
    id: 'plated';
  }>;
  memphis: Readonly<{
    outline: Readonly<{
      regular: 2;
      strong: 3;
    }>;
    plateOffset: Readonly<{
      sm: 4;
      md: 6;
      lg: 8;
    }>;
    cut: Readonly<{
      chamfer: 12;
      slant: 8;
      jitter: 3;
    }>;
    pressTravel: 1;
    decorDensity: 1;
    displayFont: Readonly<{
      family: 'Rubik_800ExtraBold_Italic';
    }>;
    id: 'memphis';
  }>;
}>;
