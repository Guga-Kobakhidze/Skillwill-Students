import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RootLayout from "./layouts/RootLayout";
import ProductListPage from "./pages/Products/ProductListPage";
import ProductPage from "./pages/Products/ProductPage";
import NewProductPage from "./pages/NewProductPage";

const Router = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RootLayout>
            <Outlet />
          </RootLayout>
        }
      >
        <Route index element={<HomePage />} />

        <Route path="/products">
          <Route index element={<ProductListPage />} />
          <Route path=":productId" element={<ProductPage />} />
        </Route>

        <Route path="/new-product" element={<NewProductPage />} />
        <Route path="/new-product/:productId" element={<NewProductPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default Router;
