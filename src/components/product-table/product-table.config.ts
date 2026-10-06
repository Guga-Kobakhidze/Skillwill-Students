function createProduct(
  id: string,
  data: {
    name: string;
    category: string;
    currency: string;
    brand: string;
    inStock: boolean;
    isPopular: boolean;
    price: number;
  },
) {
  return { id, ...data };
}

type Column = {
  label: string;
  align: "left" | "right" | "center" | "inherit" | "justify" | undefined;
};

const columns: Column[] = [
  { label: "Name", align: "left" },
  { label: "Category", align: "center" },
  { label: "Brand", align: "center" },
  { label: "In Stock", align: "center" },
  { label: "Is Popular", align: "center" },
  { label: "Price", align: "center" },
];

export { createProduct, columns };
