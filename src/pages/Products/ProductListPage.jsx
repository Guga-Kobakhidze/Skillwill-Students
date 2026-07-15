import React, { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import styled from "styled-components";
import { deleteProduct, fetchProducts } from "../../api/products.api";

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const products = await fetchProducts();
        setProducts(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const response = await deleteProduct(id);
    if (response.status === "success")
      setProducts(products.filter((product) => product.id !== id));
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <StyledProductListPage>
      {products && products.length > 0
        ? products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              handleDelete={handleDelete}
            />
          ))
        : "No Products Found"}
    </StyledProductListPage>
  );
};

export default ProductListPage;

const StyledProductListPage = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "20px",
});
