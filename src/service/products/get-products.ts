import { AxiosError } from "axios";
import $api from "../../api";
import { ENDPOINTS } from "../../config";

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

export default getProducts;
