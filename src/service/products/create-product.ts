import { AxiosError } from "axios";
import $api from "../../api";

const createProduct = async (product: any) => {
  try {
    const response = await $api.post("/products", { data: [product] });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error("Backend error:", error.message);
    return;
  }
};

export default createProduct;
