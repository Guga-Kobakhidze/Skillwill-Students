import { AxiosError } from "axios";
import $api from "../../api";
import { ENDPOINTS, QUERY_KEYS } from "../../config";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const deleteProduct = async (id: string) => {
  try {
    const response = await $api.delete(ENDPOINTS.PRODUCT_ID(id));
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error("Backend error:", error.message);
    return null;
  }
};

const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      console.log("Product delete successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return { deleteProduct: mutate, isDeletingProduct: isPending };
};

export default useDeleteProduct;
