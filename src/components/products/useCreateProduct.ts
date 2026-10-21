import { AxiosError } from "axios";
import $api from "../../api";
import { ENDPOINTS, QUERY_KEYS } from "../../config";
import type { IProductData } from "../../service/products/product.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const createProduct = async (data: Pick<IProductData, "name" | "price">) => {
  try {
    const response = await $api.post(ENDPOINTS.PRODUCTS, { data: [data] });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error("Backend error:", error.message);
    return [];
  }
};

const useCreateProduct = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      console.log("Product created successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return { createProduct: mutate, isCreatingProduct: isPending };
};

export default useCreateProduct;
