import { Box } from "@mui/material";
import { ProductTable } from "./components";
import "./App.css";
import ResponsiveDialog from "./components/create-product-modal/create-product-modal";
import { useState } from "react";

function App() {
  const [isCreated, setIsCreated] = useState(false);

  return (
    <Box>
      <ResponsiveDialog setIsCreated={setIsCreated} />
      <ProductTable isCreated={isCreated} setIsCreated={setIsCreated} />
    </Box>
  );
}

export default App;
