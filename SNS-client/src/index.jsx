import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MenuContainer from "./MenuContainer";
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
    typography: {
        fontFamily: '"Noto Sans KR", serif'
    }
})


const container = document.querySelector("#container");
const root = createRoot(container);
root.render(<ThemeProvider theme={theme}><MenuContainer /></ThemeProvider>);
