"use client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { Overpass } from "next/font/google";

const overpass = Overpass({ subsets: ["latin"], weight: ["400", "700"] });

const theme = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#121417", paper: "#252d37" },
    primary: { main: "#fb7413" },
    text: { primary: "#fff", secondary: "#969fad" },
  },
  typography: {
    fontFamily: overpass.style.fontFamily,
  },
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={overpass.className}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
