import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
    font-family: ${({ theme }) => theme.fonts.base};
    line-height: 1.6;
    background-color: ${({ theme }) => theme.colors.lavender};
    color: ${({ theme }) => theme.colors.text};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6, p, button {
    font-family: inherit;
  }

  .App {
    text-align: center;
    max-width: 650px;
    margin: auto;
    padding: 20px;
  }

  .componentContainer {
    padding: 30px;
    background-color: ${({ theme }) => theme.colors.lavender};
    border-radius: 5px;
  }

  .form-margin {
    margin-top: 30px;
    margin-bottom: 30px;
  }

  .footer {
    text-align: center;
    padding: 10px;
    font-size: 12px;
    color: lightgrey;
    position: relative;
    bottom: 0;
    width: 100%;
  }

  input#duration {
    width: 20%;
    margin: auto;
  }
`;
