import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Router from "./routes";
import { LanguageProvider } from "./context/LanguageProvider";
import { CounterProvider } from "./context/CounterProvider";

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <CounterProvider>
          <Router />
        </CounterProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
