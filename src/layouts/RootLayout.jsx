import React from "react";
import Header from "./Header";

const RootLayout = ({ children }) => {
  return (
    <div>
      <Header />

      <main>{children}</main>

      <footer>Footer</footer>
    </div>
  );
};

export default RootLayout;
