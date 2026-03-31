export { theme } from './theme';
import "@mui/material/Typography";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    navLink: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    navLink?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    navLink: true;
  }
}
