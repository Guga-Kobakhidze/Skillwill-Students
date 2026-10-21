import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Router from "./Routes";
import QueryClientProvider from "./context/QueryClientProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
  return (
    <QueryClientProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
