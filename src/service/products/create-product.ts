import { AxiosError } from "axios";
import $api from "../../api";
import { ENDPOINTS } from "../../config";
import type { IProductData } from "./product.types";

const createProductData = async (
  product: Pick<IProductData, "name" | "price">,
) => {
  try {
    const response = await $api.post(ENDPOINTS.PRODUCTS, { data: [product] });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error("Backend error:", error.message);
    return;
  }
};

export default createProductData;
