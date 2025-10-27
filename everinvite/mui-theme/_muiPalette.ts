/* eslint-disable mui-path-imports/mui-path-imports */
//  MUI pallete colors will be listed here

import { PaletteMode, PaletteOptions } from "@mui/material";

export const primaryColors = {
  primary: "#001919",
  primary1: "#004040",
  primary2: "#198C8C",
  primary_600: "#5871D0",
  secondary: "#FF8EB2",
  secondaryBorder: "#F380A5",
  info: "#7CD1D2",
  infoBorder: "#67C1C2",
  disabledBg: "#DBE0E8",
  textDisabled: "#8F98A8",
  color198C8C: "#198C8C",
  errorMain: "#EB4444",
  errorLight: "#FFECF2",
  white: "#fff",
  whiteFade: "rgba(255, 255, 255, 0.7)",
  black: "#000",
  bodyColor: "#F4F6F8",
  mainFontColor: "#848484",
  textPrimaryColor: "#070707",
  borderprimary: "#DBE0E8",
  border_primary: "#DBE0E8",
  warning_color: "#FFEFD7",
  success_color: "#D4FEFF",
  text_success: "#3C8183",
  warning_text: "#6F4F1F",
  deepGreen: "#3c8183",
  lightGreen: "#D4FEFF",
  danger_text: "#9B3858",
  warningMain: "rgba(255, 167, 33, 1)",
  pendingColor: "#FFEFD7",
  pendingTextColor: "#6F4F1F",
  textDanger: "#9B3858",
  dangerColor: "#FFECF2",
  colorE4ECFF: "#E4ECFF",
  // borderprimary:"#DBE0E8",
  chipErrorBg: "#FFECF2",
  color99cccc: "#99cccc",
  color949494: "#949494",
  chipErrorText: "#9B3858",
  cardShadow: "#0707070F",
  tableshadow: "rgba(7, 7, 7, 0.06)",
  secondaryFont: "#4D4E4E",
  tertiaryFont: "#585858",
  color060606: "#060606",
  colorFAFBFB: "#FAFBFB",
  colorEDEFF2: "#EDEFF2",
  colorF6EFF8: "#F6EFF8",
  color012626: "#012626",
  colorEEF3F3: "#EEF3F3",
  colorfdf8ff: "#fdf8ff",
  color8ACFCF: "#8ACFCF",
  color2F3240: "#2F3240",
  colorEFF9F9: "#EFF9F9",
  color292D32: "#292D32",
  colorD3F1F1: "#D3F1F1",
  color002626: "#002626",
  color00ECE6: "#00ECE6",
  colorDFE5EE: "#DFE5EE",
  colorECFBFF: "#ECFBFF",
  color919B9B: "#919B9B",
  colorB6F3F3: "#B6F3F3",
  colorE9E9E9: "#E9E9E9",
  colorB3B3B3: "#B3B3B3",
  colorE5F2F2: "#E5F2F2",
  colorE0A024: "#E0A024",
  color087091: "#087091",
  colorebceba: "#ebceba",
  colorD7D7D7: "#D7D7D7",
  colorFFF9EE: "#FFF9EE",
  colorECFBFB: "#ECFBFB",
  colorEBEBEB: "#EBEBEB",
  colorceebeb: "#ceebeb",
  colorEDEDF3: "#EDEDF3",
  colorAEAEAE: "#AEAEAE",
  colorF4FCFC: "#F4FCFC",
  colorD4D4D4: "#D4D4D4",
  colorF9F9F9: "#F9F9F9",
  colorF8F8F8: "#F8F8F8",
  colorFAFAFA: "#FAFAFA",
  colorE8F4F4 : "#E8F4F4",
  colorF3B2CD : "#F3B2CD",
  colorF2F3F3 : "#F2F3F3",
  color38EF7D : "#38EF7D",
  color8D9299: "#8D9299",
  colorE5E6A0: "#E5E6A0",
  colorDFDFDF: "#DFDFDF",
  colorF2F1F1: "#F2F1F1",
  colorCDD5E0: "#CDD5E0",
  colorF4F4F4: "#F4F4F4"
};

export const pallete = (mode: PaletteMode): PaletteOptions => {
  return {
    mode,
    background: {
      default: mode === "light" ? "#f5f8fa" : "#000",
      paper: mode === "light" ? "#fff" : "#000"
    },
    //global
    primary: {
      main: primaryColors.primary,
      dark: primaryColors.primary_600
    },
    secondary: {
      main: primaryColors.secondary
    },
    info: {
      main: primaryColors.info
    },
    error: {
      main: primaryColors.errorMain
    },
    warning: {
      main: primaryColors.warningMain
    },

    text: {
      primary: primaryColors.disabledBg
    },
    common: {
      black: "#000",
      white: "#fff"
    }
  };
};
