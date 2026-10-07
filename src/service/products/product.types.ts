export interface IProductData {
  id?: number;
  name: string;
  brand: string;
  price: number | string;
  inStock: boolean;
  category: string;
  currency: string;
  isPopular: boolean;
}

export interface IProduct {
  createdAt: string;
  data: Omit<IProductData, "id">;
  id: string;
  resource: string;
  updatedAt: string;
}
