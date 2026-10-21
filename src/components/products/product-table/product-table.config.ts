import type { IProduct } from "../../../service/products/product.types";

function createProduct(id?: string, data?: IProduct["data"]) {
  return { id, ...data };
}

type Column = {
  label: string;
  align: "left" | "right" | "center" | "inherit" | "justify" | undefined;
};

const columns: Column[] = [
  { label: "name", align: "left" },
  { label: "category", align: "center" },
  { label: "brand", align: "center" },
  { label: "inStock", align: "center" },
  { label: "isPopular", align: "center" },
  { label: "price", align: "center" },
  { label: "actions", align: "center" },
];

export { createProduct, columns };
