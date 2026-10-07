import { createContext, useContext } from "react";
import type { IProductData } from "../service/products/product.types";

interface ProductContextProps {
  products: IProductData[];
  getProductList: () => Promise<void>;
  createProductService: (
    data: Pick<IProductData, "name" | "price">,
    onSuccess: () => void,
  ) => Promise<void>;
}

export const ProductContext = createContext<ProductContextProps | undefined>(
  undefined,
);

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context)
    throw new Error("useProduct must be used within a ProductContextProvider");
  return context;
};
