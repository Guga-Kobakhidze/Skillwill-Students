import { AxiosError } from "axios";
import $api from "../../api";
import { ENDPOINTS, QUERY_KEYS } from "../../config";
import { useQuery } from "@tanstack/react-query";
import type { IProduct } from "../../service/products/product.types";
import { createProduct } from "./product-table/product-table.config";

const getProducts = async () => {
  try {
    const response = await $api.get(ENDPOINTS.PRODUCTS);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error("Backend error:", error.message);
    return [];
  }
};

const useProductList = () => {
  const { data, isLoading, error, refetch } = useQuery<IProduct[], AxiosError>({
    queryKey: [QUERY_KEYS.PRODUCTS],
    queryFn: getProducts,
  });

  const products = data?.map((product) => {
    return createProduct(product?.id, product?.data as IProduct["data"]);
  });

  return { products, isProductsLoading: isLoading, error, refetch };
};

export default useProductList;
