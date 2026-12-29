import { BrowserRouter, Route, Routes } from "react-router-dom";
import { css, Global } from "@emotion/react";
import ReactDOM from "react-dom/client";

import { App } from "./App";
import { ThreeJsApp } from "./ThreeJsApp";

ReactDOM.createRoot(document.getElementById("root") as Element).render(
  <>
    <Global
      styles={css`
        :root {
          font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
          font-size: 14px;
          line-height: 16px;
          font-weight: 400;
        }

        body {
          margin: 0;
        }
      `}
    />
    <BrowserRouter>
      <Routes>
        <Route path="/threejs" element={<ThreeJsApp />} />
        <Route path="/" element={<App />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </>
);
