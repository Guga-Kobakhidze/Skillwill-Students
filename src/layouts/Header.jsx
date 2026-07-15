import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useLanguage } from "../context/LanguageProvider";
import { useCounter } from "../context/CounterProvider";

const StyledHeader = styled("header")(({ $isdark = true }) => ({
  backgroundColor: $isdark ? "#1a1a1a" : "#f0f0f0",
  borderBottom: "1px solid #e0e0e0",

  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
  },

  ul: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
    padding: "1rem",
  },
}));

const Header = () => {
  const { language, handleLanguageChange } = useLanguage();
  const { counter } = useCounter();

  return (
    <StyledHeader>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="products">Products</Link>
          </li>
          <li>
            <Link to="new-product">New Product</Link>
          </li>
          <li>
            <Link to="cart">Cart</Link>
          </li>
        </ul>
        <div style={{ display: "flex", gap: "1rem" }}>
          <span>Counter: {counter}</span>
          <button onClick={handleLanguageChange}>
            {language === "en" ? "KA" : "EN"}
          </button>
        </div>
      </nav>
    </StyledHeader>
  );
};

export default Header;
