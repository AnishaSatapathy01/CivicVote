import { createTheme } from '@mui/material/styles';

declare module "@mui/material/styles" {

  interface TypographyPropsVariantOverrides {
    h7: true;
  }
  interface TypeText {
    themeLight: string;
    lightBlue: string;
    themeDark: string;
    bob: string;
    contact: string;
  }

  interface TypeBackground {
    feat: string;
    official:string;
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    heroTitle: true;
  }
}

export const theme = createTheme({
  typography: {
    allVariants: {
      fontFamily: "Inter, sans-serif",
      fontWeight: 400,
      fontSize: "14px",
      color: "#1A1A1A",
    },
    h4: {
      fontweight: 700,
      fontStyle: "bold",
      fontSize: "24px"
    },
    h5: {
      fontweight: 800,
      fontStyle: "bold",
      fontSize: "18px",

    },
    h1: {
      fontWeight: 800,
      fontStyle: "bold",
      fontSize: "36px",
      lineHeight: "40px",
      fontFamily: "Inter, sans-serif",
    },
    h2: {
      fontWeight: 500,
      fontSize: "14px",
    },
    h6: {
      fontWeight: 700,
      fontStyle: "bold",
      fontSize: "20px",
      lineHeight: "28px",
    },
    h3: {
      fontWeight: 600,
      fontStyle: "semi-bold",
      fontSize: "16px",
      lineHeight: "24px"
    },
    subtitle1: {
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "20px"
    },
    subtitle2: {
      fontWeight: 400,
      fontSize: "18px",
      lineHeight: "28px",
    }
  },
  palette: {
    primary: {
      main: "#1447E6",
      light: "#ffffff",
    },
    secondary: {
      main: '#1E40AF',

    },
    text: {
      primary: '#1A1A1A',
      secondary: '#99A1AF',
      lightBlue: "#DBEAFE",
      themeLight: '#1447E6',
      themeDark: '#FFFFFF',
      bob: "#6A7282",
      contact: "#1C398E",
     
    },
    warning: {
      main: '#FFDF20',
    },
    grey: {
      300: '#D0D0D0',
    },
    background: {
      default: '#FFDF20',
      paper: '#FFFAF7',
      feat: '#FFFFFF',
      official:"#EFF6FF",
    },
  },

  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        text: {
          backgroundColor: "#ffff",
          color: "black",
          textTransform: "none",
          borderRadius: "8px",
          alignContent: "center",
          padding: "4px 10px",

          "&:hover": {
            backgroundColor: "#155dfc",
            color: "white",

            size: "16px",
            scale: "1.05",
          }

        },

      }
    }
  },
});

export const gradients = {
  primary: "linear-gradient(135deg, #1447E6 0%, #1C398E 100%)",
}




