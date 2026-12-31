import type { Typography, Variants } from '../../fluent/types/Typography.types';
import { fontAliasTokens } from '../../fluent/defaults/fluentTokens.generated.office';
import {
  fontSize100,
  fontSize200,
  fontSize300,
  fontSize400,
  fontSize500,
  fontSize700,
  fontSize900,
} from '../../tokens/generated/global.subset.desktop';
import { fontWeightRegular, fontWeightSemibold } from '../../tokens/global.generated';

export function fluentTypographyFromOffice(aliases: Partial<Variants> = fontAliasTokens): Typography {
  return {
    sizes: {
      caption: fontSize100,
      secondary: fontSize200,
      body: fontSize300,
      subheader: fontSize400,
      header: fontSize500,
      hero: fontSize700,
      heroLarge: fontSize900,
    },
    weights: { regular: fontWeightRegular, semiBold: fontWeightSemibold },
    // hard coded until we support new fontFamily format
    families: {
      primary: 'Segoe UI',
      secondary: 'Segoe UI Semibold',
      cursive: 'System',
      monospace: 'Consolas',
      sansSerif: 'System',
      serif: 'System',
      numeric: 'Bahnschrift',
    },
    variants: {
      ...aliases,
      captionStandard: { face: 'primary', size: 'caption', weight: 'regular' },
      secondaryStandard: { face: 'primary', size: 'secondary', weight: 'regular' },
      secondarySemibold: { face: 'primary', size: 'secondary', weight: 'semiBold' },
      bodyStandard: { face: 'primary', size: 'body', weight: 'regular' },
      bodySemibold: { face: 'primary', size: 'body', weight: 'semiBold' },
      subheaderStandard: { face: 'primary', size: 'subheader', weight: 'regular' },
      subheaderSemibold: { face: 'primary', size: 'subheader', weight: 'semiBold' },
      headerStandard: { face: 'primary', size: 'header', weight: 'regular' },
      headerSemibold: { face: 'primary', size: 'header', weight: 'semiBold' },
      heroStandard: { face: 'primary', size: 'hero', weight: 'regular' },
      heroSemibold: { face: 'primary', size: 'hero', weight: 'semiBold' },
      heroLargeStandard: { face: 'primary', size: 'heroLarge', weight: 'regular' },
      heroLargeSemibold: { face: 'primary', size: 'heroLarge', weight: 'semiBold' },
    },
  };
}
