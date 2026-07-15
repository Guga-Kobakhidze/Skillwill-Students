import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const ProductCard = ({ product, handleDelete }) => {
  const {
    data: { title },
    id,
  } = product;
  const navigate = useNavigate();

  return (
    <StyledProductCard>
      {/* <img src={thumbnail} alt={title} /> */}
      <h1>{title}</h1>
      {/* <p>{description}</p> */}

      {/* <span className="badge">{rating}</span> */}

      <button onClick={() => navigate(`/new-product/${id}`)}>EDIT</button>
      <button onClick={() => navigate(`/products/${id}`)}>Details</button>
      <button onClick={() => handleDelete(id)}>Delete</button>
    </StyledProductCard>
  );
};

export default ProductCard;

const StyledProductCard = styled("div")({
  position: "relative",
  border: "1px solid #e0e0e0",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)",
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  justifyContent: "center",
  gap: "10px",
  textAlign: "start",

  h1: {
    fontSize: "24px",
    fontWeight: "bold",
  },

  ".badge": {
    position: "absolute",
    top: "10px",
    right: "10px",
    backgroundColor: "red",
    color: "white",
    padding: "2px 6px",
    borderRadius: "5px",
    fontSize: "12px",
  },

  button: {
    backgroundColor: "blue",
    color: "white",
    padding: "5px 10px",
    borderRadius: "5px",
    fontSize: "12px",
    outline: "none",
    border: "none",
    cursor: "pointer",
  },
});
