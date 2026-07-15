import React, { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import { useNavigate, useParams } from "react-router-dom";
import {
  createProduct,
  fetchProductById,
  updateProduct,
} from "../api/products.api";

const NewProductPage = () => {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!productId) return;
    setIsLoading(true);
    async function fetchData() {
      try {
        const data = await fetchProductById(productId);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [productId]);

  if (isLoading) return <div>Loading...</div>;

  const handleSubmit = async (data) => {
    const body = { data: productId ? data : [data] };

    if (productId) {
      const response = await updateProduct(productId, body);
      if (response.status === "success") navigate("/products");
    } else {
      const response = await createProduct(body);
      if (response.status === "success") navigate("/products");
    }
  };

  return (
    <div>
      <ProductForm onSubmit={handleSubmit} prefill={product?.data ?? null} />
    </div>
  );
};

export default NewProductPage;
