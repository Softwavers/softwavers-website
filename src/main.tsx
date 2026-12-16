import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import "@fontsource-variable/piazzolla/index.css";
import "@fontsource-variable/piazzolla/wght-italic.css";

import "./global.css";
import { system } from "./theme";
import { ColorModeProvider } from "./providers/ColorModeProvider";
import { LanguageProvider } from "./providers/LanguageProvider";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ColorModeProvider>
    </ChakraProvider>
  </StrictMode>,
);
