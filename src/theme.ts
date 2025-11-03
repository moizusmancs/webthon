import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
    interface Palette {
      gray: {
        light: string;
        main: string;
        dark: string;
      };
      white: {
        main: string;
      };
      black: {
        main: string;
      };
      green: {
        light:string,
        main: string;
        dark: string;
      };
      red: {
        light:string,
        main: string;
        dark:string
      };
      orange: {
        main: string;
      };
    }
  
    interface PaletteOptions {
      gray?: {
        light: string;
        main: string;
        dark: string;
      };
      white?: {
        main: string;
      };
      black?: {
        main: string;
      };
      green?: {
        light:string,
        main: string;
        dark: string
      };
      red?: {
        light:string,
        main: string;
        dark:string
      };
      orange?: {
        main: string;
      };
    }
  }

const theme = createTheme({
  palette: {
    primary: {
      main: "#001D3D",
      contrastText: "#fff",
    },
    gray: {
      light: "#adb5bd",
      main: "#495057",
      dark: "#212529",
    },
    white: { main: "#fff" },
    black: { main: "#000" },
    green: { light: "#5DF9A3", main: "#4FD88D", dark: "#47C37F" },
    red: { light: "#FF4145", main: "#E3383B", dark: "#CD3436" },
    orange: { main: "#ff9100" },
    background: {
      default: "#E9ECEF", // silver
      paper: "#fff", // white
    },
    text: {
      primary: "#000",
      secondary: "#4f4f4f",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    fontSize: 16, //Base font size
    h1: {
      fontSize: "5rem", // 80px / 16 = 5rem
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      "@media (max-width:600px)": {
        fontSize: "3.5rem", // 56px / 16 = 3.5rem
      },
    },
    h2: {
      fontSize: "3.875rem", // 62px / 16 = 3.875rem
      fontWeight: 600,
      lineHeight: 1.2,
      "@media (max-width:600px)": {
        fontSize: "2.5rem", // 48px / 16 = 3rem
      },
    },
    h3: {
      fontSize: "2.75rem", // 44px / 16 = 2.75rem
      fontWeight: 500,
      lineHeight: 1.3,
      "@media (max-width:600px)": {
        fontSize: "2.25rem", // 36px / 16 = 2.25rem
      },
    },
    h4: {
      fontSize: "2rem", // 32px / 16 = 2rem
      fontWeight: 600,
      lineHeight: 1.4,
      "@media (max-width:600px)": {
        fontSize: "1.75rem", // 28px / 16 = 1.75rem
      },
    },
    h5: {
      fontSize: "1.75rem", // 28px / 16 = 1.75rem
      fontWeight: 500,
      lineHeight: 1.5,
      "@media (max-width:600px)": {
        fontSize: "1.5rem", // 24px / 16 = 1.5rem
      },
    },
    h6: {
      fontSize: "1.5rem", // 24px / 16 = 1.5rem
      fontWeight: 500,
      lineHeight: 1.6,
      "@media (max-width:600px)": {
        fontSize: "1.25rem", // 20px / 16 = 1.25rem
      },
    },
    body1: {
      fontSize: "1rem", // 16px / 16 = 1rem
      fontWeight: 400,
      lineHeight: 1.6,
      "@media (max-width:600px)": {
        fontSize: "0.875rem", // 14px / 16 = 0.875rem
      },
    },
    body2: {
      fontSize: "1rem", // 16px / 16 = 1rem
      fontWeight: 500,
      lineHeight: 1.6,
      "@media (max-width:600px)": {
        fontSize: "0.875rem", // 14px / 16 = 0.875rem
      },
    },
    button: {
      fontSize: "1.25rem", // 16px / 16 = 1rem
      fontWeight: 500,
      textTransform: "none",
      lineHeight: 1.4,
    },
  },
});

export default theme;