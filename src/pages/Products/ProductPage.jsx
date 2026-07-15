import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../../api/products.api";
import { useCounter } from "../../context/CounterProvider";

const ProductPage = () => {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { counter, handleIncrement, handleDecrement, handleReset } =
    useCounter();
  const { productId } = useParams();

  useEffect(() => {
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
  }, []);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {product ? <div>{product.data.title}</div> : "No product found"}

      <button onClick={handleDecrement}>Decrement</button>
      <p>{counter}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
};

export default ProductPage;
