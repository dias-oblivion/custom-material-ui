import { createTheme, ThemeOptions } from '@mui/material/styles'
import { tokens } from './tokens'

const themeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: tokens.colors.primary.main,
      light: tokens.colors.primary.light,
      dark: tokens.colors.primary.dark,
      contrastText: tokens.colors.primary.contrastText,
    },
    secondary: {
      main: tokens.colors.secondary.main,
      light: tokens.colors.secondary.light,
      dark: tokens.colors.secondary.dark,
    },
    success: tokens.colors.success,
    error: tokens.colors.error,
    warning: tokens.colors.warning,
    info: tokens.colors.info,
    grey: tokens.colors.grey,
    background: tokens.colors.background,
    text: tokens.colors.text,
  },
  typography: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: 16,
    fontWeightLight: tokens.typography.fontWeight.light,
    fontWeightRegular: tokens.typography.fontWeight.regular,
    fontWeightMedium: tokens.typography.fontWeight.medium,
    fontWeightBold: tokens.typography.fontWeight.bold,
    h1: {
      fontSize: tokens.typography.fontSize['5xl'],
      fontWeight: tokens.typography.fontWeight.bold,
    },
    h2: {
      fontSize: tokens.typography.fontSize['4xl'],
      fontWeight: tokens.typography.fontWeight.bold,
    },
    h3: {
      fontSize: tokens.typography.fontSize['3xl'],
      fontWeight: tokens.typography.fontWeight.bold,
    },
    h4: {
      fontSize: tokens.typography.fontSize['2xl'],
      fontWeight: tokens.typography.fontWeight.bold,
    },
    h5: {
      fontSize: tokens.typography.fontSize.xl,
      fontWeight: tokens.typography.fontWeight.medium,
    },
    h6: {
      fontSize: tokens.typography.fontSize.lg,
      fontWeight: tokens.typography.fontWeight.medium,
    },
  },
  spacing: tokens.spacing.unit,
  shape: {
    borderRadius: parseInt(tokens.borderRadius.md),
  },
  breakpoints: {
    values: tokens.breakpoints,
  },
}

export const theme = createTheme(themeOptions)
export type CustomTheme = typeof theme
