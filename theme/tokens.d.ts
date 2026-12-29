import { addOpacityToHex } from './color';
export const themeColorsById: {
  [k: string]: {
    background: {
      primary: any;
      card: any;
      cardElevated: any;
      tint: any;
      imageLight: any;
      notificationCard: any;
      hairline: any;
      raised50: any;
      alwaysWhite: any;
      purpleBlob: any;
      brandBlob: any;
      brandWash: any;
      scrim10: any;
      scrim15: any;
      scrim20: any;
      scrim30: any;
      scrim40: any;
      scrim80: any;
      scrim90: any;
      neutralWash: any;
      neutralWashStrong: any;
      exerciseCardBackground: any;
      separatorLight: any;
      ink2: any;
      ink3: any;
      ink5: any;
      ink10: any;
      ink12: any;
      ink20: any;
    };
    text: {
      primary: any;
      secondary: any;
      tertiary: any;
      accent: any;
      onAccent: any;
      alwaysWhite: any;
      primary12: any;
      primary20: any;
      primary30: any;
    };
    colorfulCard: {
      background: any;
      panel: any;
      track: any;
      ink: any;
      inkSecondary: any;
    };
    snackbar: {
      surface: any;
      text: any;
      textSecondary: any;
      action: any;
    };
    shadow: any;
    accent: {
      primary: any;
      tertiary: any;
      primary40: any;
      primary50: any;
    };
    tint: {
      primary5: any;
      primary10: any;
      primary20: any;
      primary30: any;
      success20: any;
      error10: any;
      error20: any;
      info10: any;
      info20: any;
      purple10: any;
      purple13: any;
      purple20: any;
      amber10: any;
      amber20: any;
      warning10: any;
      brandBright10: any;
      indigo10: any;
      indigo20: any;
      rose10: any;
    };
    border: {
      default: any;
      light: any;
      dark: any;
      accent: any;
      dashed: any;
      brand: any;
      subtle: any;
    };
    status: {
      success: any;
      warning: any;
      error: any;
      info: any;
      purple: any;
      notificationBadge: any;
      amber: any;
      indigo: any;
      indigoLight: any;
      brandBright: any;
      brandPale: any;
      error50: any;
      info50: any;
      warning50: any;
      errorShade: any;
      brandSurface: any;
      pink: any;
      rose: any;
      neutralWash: any;
      errorLight: any;
      purpleLight: any;
    };
    rose: {
      brand: any;
    };
    macros: {
      protein: {
        text: any;
        bg: any;
      };
      carbs: {
        text: any;
        bg: any;
      };
      fat: {
        text: any;
        bg: any;
      };
      fiber: {
        text: any;
        bg: any;
      };
    };
    avatar: {
      emerald: any;
      blue: any;
      purple: any;
      pink: any;
      orange: any;
      teal: any;
      yellow: any;
      indigo: any;
    };
    avatarBg: {
      emerald: any;
      blue: any;
      purple: any;
      pink: any;
      orange: any;
      teal: any;
      yellow: any;
      indigo: any;
    };
    overlay: {
      scrim60: any;
      scrim90: any;
      ink50: any;
      ink60: any;
      ink70: any;
      ink80: any;
      ink30: any;
      ink20: any;
      ink5: any;
      backdrop: any;
      alwaysWhite20: any;
      alwaysWhite70: any;
      alwaysWhite90: any;
    };
    opacity: {
      zero: number;
      veryLight: number;
      subtle: number;
      medium: number;
      strong: number;
      full: number;
    };
    gradients: {
      progress: any[];
      workoutSessionOverlay: any[];
      overlayDark: any[];
      cameraOverlay: any[];
    };
  };
};
declare const themeColorSets: {
  [k: string]: any;
};
export const darkColors: any;
export const lightColors: any;
export namespace darkThemeColors {
  export namespace background {
    let primary: any;
    let card: any;
    let cardElevated: any;
    let tint: any;
    let imageLight: any;
    let notificationCard: any;
    let hairline: any;
    let raised50: any;
    let alwaysWhite: any;
    let purpleBlob: any;
    let brandBlob: any;
    let brandWash: any;
    let scrim10: any;
    let scrim15: any;
    let scrim20: any;
    let scrim30: any;
    let scrim40: any;
    let scrim80: any;
    let scrim90: any;
    let neutralWash: any;
    let neutralWashStrong: any;
    let exerciseCardBackground: any;
    let separatorLight: any;
    let ink2: any;
    let ink3: any;
    let ink5: any;
    let ink10: any;
    let ink12: any;
    let ink20: any;
  }
  export namespace text {
    let primary_1: any;
    export { primary_1 as primary };
    export let secondary: any;
    export let tertiary: any;
    export let accent: any;
    export let onAccent: any;
    let alwaysWhite_1: any;
    export { alwaysWhite_1 as alwaysWhite };
    export let primary12: any;
    export let primary20: any;
    export let primary30: any;
  }
  export namespace colorfulCard {
    let background_1: any;
    export { background_1 as background };
    export let panel: any;
    export let track: any;
    export let ink: any;
    export let inkSecondary: any;
  }
  export namespace snackbar {
    export let surface: any;
    let text_1: any;
    export { text_1 as text };
    export let textSecondary: any;
    export let action: any;
  }
  export let shadow: any;
  export namespace accent_1 {
    let primary_2: any;
    export { primary_2 as primary };
    let tertiary_1: any;
    export { tertiary_1 as tertiary };
    export let primary40: any;
    export let primary50: any;
  }
  export { accent_1 as accent };
  export namespace tint_1 {
    export let primary5: any;
    export let primary10: any;
    let primary20_1: any;
    export { primary20_1 as primary20 };
    let primary30_1: any;
    export { primary30_1 as primary30 };
    export let success20: any;
    export let error10: any;
    export let error20: any;
    export let info10: any;
    export let info20: any;
    export let purple10: any;
    export let purple13: any;
    export let purple20: any;
    export let amber10: any;
    export let amber20: any;
    export let warning10: any;
    export let brandBright10: any;
    export let indigo10: any;
    export let indigo20: any;
    export let rose10: any;
  }
  export { tint_1 as tint };
  export namespace border {
    let _default: any;
    export { _default as default };
    export let light: any;
    export let dark: any;
    let accent_2: any;
    export { accent_2 as accent };
    export let dashed: any;
    export let brand: any;
    export let subtle: any;
  }
  export namespace status {
    export let success: any;
    export let warning: any;
    export let error: any;
    export let info: any;
    export let purple: any;
    export let notificationBadge: any;
    export let amber: any;
    export let indigo: any;
    export let indigoLight: any;
    export let brandBright: any;
    export let brandPale: any;
    export let error50: any;
    export let info50: any;
    export let warning50: any;
    export let errorShade: any;
    export let brandSurface: any;
    export let pink: any;
    export let rose: any;
    let neutralWash_1: any;
    export { neutralWash_1 as neutralWash };
    export let errorLight: any;
    export let purpleLight: any;
  }
  export namespace rose_1 {
    let brand_1: any;
    export { brand_1 as brand };
  }
  export { rose_1 as rose };
  export namespace macros {
    namespace protein {
      let text_2: any;
      export { text_2 as text };
      export let bg: any;
    }
    namespace carbs {
      let text_3: any;
      export { text_3 as text };
      let bg_1: any;
      export { bg_1 as bg };
    }
    namespace fat {
      let text_4: any;
      export { text_4 as text };
      let bg_2: any;
      export { bg_2 as bg };
    }
    namespace fiber {
      let text_5: any;
      export { text_5 as text };
      let bg_3: any;
      export { bg_3 as bg };
    }
  }
  export namespace avatar {
    export let emerald: any;
    export let blue: any;
    let purple_1: any;
    export { purple_1 as purple };
    let pink_1: any;
    export { pink_1 as pink };
    export let orange: any;
    export let teal: any;
    export let yellow: any;
    let indigo_1: any;
    export { indigo_1 as indigo };
  }
  export namespace avatarBg {
    let emerald_1: any;
    export { emerald_1 as emerald };
    let blue_1: any;
    export { blue_1 as blue };
    let purple_2: any;
    export { purple_2 as purple };
    let pink_2: any;
    export { pink_2 as pink };
    let orange_1: any;
    export { orange_1 as orange };
    let teal_1: any;
    export { teal_1 as teal };
    let yellow_1: any;
    export { yellow_1 as yellow };
    let indigo_2: any;
    export { indigo_2 as indigo };
  }
  export namespace overlay {
    export let scrim60: any;
    let scrim90_1: any;
    export { scrim90_1 as scrim90 };
    export let ink50: any;
    export let ink60: any;
    export let ink70: any;
    export let ink80: any;
    export let ink30: any;
    let ink20_1: any;
    export { ink20_1 as ink20 };
    let ink5_1: any;
    export { ink5_1 as ink5 };
    export let backdrop: any;
    export let alwaysWhite20: any;
    export let alwaysWhite70: any;
    export let alwaysWhite90: any;
  }
  export namespace opacity {
    export let zero: number;
    export let veryLight: number;
    let subtle_1: number;
    export { subtle_1 as subtle };
    export let medium: number;
    export let strong: number;
    export let full: number;
  }
  export namespace gradients {
    let progress: any[];
    let workoutSessionOverlay: any[];
    let overlayDark: any[];
    let cameraOverlay: any[];
  }
}
/** The Tailwind `colors` tree: every entry points at a custom property. */
export function createTailwindColors(): {};
/**
 * The same variable map for NativeWind's runtime `vars()` helper.
 *
 * `vars()` passes values through untouched, while the build-time CSS parser hands
 * the runtime already-parsed channels. So an opaque token has to be supplied as an
 * `[r, g, b]` tuple here or `rgb(var(--x) / a)` has nothing numeric to work with.
 * Web keeps the string form: there, `vars()` stringifies into real CSS.
 */
export function createRuntimeCssVariables(
  themeColors: any,
  {
    web,
  }?: {
    web?: boolean | undefined;
  }
): {};
export declare let themeCssVariables: {
  [k: string]: {};
};
export declare let darkCssVariables: any;
export declare let lightCssVariables: any;
export declare let themeNativeCssVariables: {
  [k: string]: {};
};
export { addOpacityToHex, themeColorSets as themeColorSetsById };
