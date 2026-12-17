import {
  createDarkTheme,
  createLightTheme,
  type BrandVariants,
  type Theme,
} from '@fluentui/react-components';

function hexToHsl(hex: string): [number, number, number] {
  const red = parseInt(hex.slice(1, 3), 16) / 255;
  const green = parseInt(hex.slice(3, 5), 16) / 255;
  const blue = parseInt(hex.slice(5, 7), 16) / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const lightness = (maximum + minimum) / 2;
  const difference = maximum - minimum;
  let hue = 0;
  let saturation = 0;

  if (difference !== 0) {
    saturation = difference / (1 - Math.abs(2 * lightness - 1));
    switch (maximum) {
      case red:
        hue = ((green - blue) / difference) % 6;
        break;
      case green:
        hue = (blue - red) / difference + 2;
        break;
      default:
        hue = (red - green) / difference + 4;
    }
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return [hue, saturation, lightness];
}

function hslToHex(hue: number, saturation: number, lightness: number): string {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const match = lightness - chroma / 2;
  const [red, green, blue] = hue < 60
    ? [chroma, x, 0]
    : hue < 120
      ? [x, chroma, 0]
      : hue < 180
        ? [0, chroma, x]
        : hue < 240
          ? [0, x, chroma]
          : hue < 300
            ? [x, 0, chroma]
            : [chroma, 0, x];
  return `#${[red, green, blue]
    .map((channel) => Math.round((channel + match) * 255).toString(16).padStart(2, '0'))
    .join('')}`;
}

const paletteSteps = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160] as const;
const [primaryHue, primarySaturation] = hexToHsl('#115ea3');
const ramp = Object.fromEntries(
  paletteSteps.map((step) => [step, hslToHex(primaryHue, primarySaturation, 0.97 - (step / 160) * 0.83)]),
) as BrandVariants;

const fontFamilyBase = '"Inter", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif';
const lightTheme: Theme = {
  ...createLightTheme(ramp),
  fontFamilyBase,
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground2: '#f5f7fa',
  colorNeutralForeground1: '#242424',
  colorNeutralForeground2: '#616161',
  colorNeutralStroke1: '#d1d1d1',
};
const darkTheme: Theme = {
  ...createDarkTheme(ramp),
  fontFamilyBase,
};

export const appThemes = { light: lightTheme, dark: darkTheme };
