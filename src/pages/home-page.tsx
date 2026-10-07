import { ProductTable } from "../components";
import ResponsiveDialog from "../components/create-product-modal/create-product-modal";
import ProductContextProvider from "../context/ProductContext";

const HomePage = () => {
  return (
    <ProductContextProvider>
      <ResponsiveDialog />
      <ProductTable />
    </ProductContextProvider>
  );
};

export default HomePage;
