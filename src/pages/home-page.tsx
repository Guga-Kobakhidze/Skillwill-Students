import React from "react";
import { ProductTable } from "../components";
import ResponsiveDialog from "../components/products/create-product-modal/create-product-modal";

const HomePage = () => {
  return (
    <React.Fragment>
      <ResponsiveDialog />
      <ProductTable />
    </React.Fragment>
  );
};

export default HomePage;
