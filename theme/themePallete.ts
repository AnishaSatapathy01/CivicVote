'use client';

import { createTheme } from '@mui/material/styles';

export const themePallete = createTheme({
  palette: {
    primary: {
      main: '#155DFC',  
    },
    secondary: {
      main: '#1E40AF',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#c03792',
    },
    warning: {
      main: '#FFDF20',
    },
    grey: {
      300: '#D0D0D0',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFAF7',
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        outlined: {
          '&:hover': {
            backgroundColor: '#FFFFFF',
            borderColor: '#FFFFFF',
            color: '#1447E6',
          },
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(126, 20, 22, 0.04)',
          },
        },
      },
    },
  },
});

export const gradients = {
  primary: "linear-gradient(135deg, #155DFC 0%, #1447E6 100%)",
  hero: "linear-gradient(135deg, #155DFC 0%, #1447E6 50%, #1C398E 100%)",
  warning: "linear-gradient(90deg, #FFDF20 0%, #F0B100 100%)",
};

