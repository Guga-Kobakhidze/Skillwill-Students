import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import getProducts from "../service/products/get-products";
import { createProduct } from "../components/product-table/product-table.config";
import type { IProduct, IProductData } from "../service/products/product.types";
import { ProductContext } from "./ProductContext.config";
import createProductData from "../service/products/create-product";
import { AxiosError } from "axios";

const ProductContextProvider = ({ children }: PropsWithChildren) => {
  const [products, setProducts] = useState<IProductData[]>([]);

  const getProductList = useCallback(
    async () =>
      getProducts().then((p) => {
        const products = p?.map((pr: IProduct) => {
          return createProduct(pr.id, {
            ...pr.data,
            price: Number(pr.data.price),
          });
        });
        setProducts(products || []);
      }),
    [],
  );

  const createProductService = useCallback(
    async (
      data: Pick<IProductData, "name" | "price">,
      onSuccess: () => void,
    ) => {
      try {
        const response = await createProductData(data);
        if (response) onSuccess();
      } catch (error) {
        if (error instanceof AxiosError) console.error(error.response?.data);
      }
    },
    [],
  );

  useEffect(() => {
    getProductList();
  }, [getProductList]);

  const value = useMemo(
    () => ({ products, createProductService, getProductList }),
    [products, createProductService, getProductList],
  );

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export default ProductContextProvider;
