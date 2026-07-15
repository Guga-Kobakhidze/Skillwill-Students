import { API_KEY, BASE_URL } from "../config";

const headers = {
  "Content-Type": "application/json",
  "x-bypass-token": API_KEY,
};

async function fetchProducts() {
  await new Promise((resolve) => setTimeout(() => resolve(), 1000));
  const response = await fetch(`${BASE_URL}/products`, { headers });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  return data;
}

async function fetchProductById(id) {
  await new Promise((resolve) => setTimeout(() => resolve(), 1000));
  const response = await fetch(`${BASE_URL}/products/${id}`, { headers });

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }
  const data = await response.json();
  return data;
}

async function createProduct(body) {
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) throw new Error("Failed to create product");
  return { status: "success" };
}

async function updateProduct(id, body) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) throw new Error("Failed to update product");
  return { status: "success" };
}

async function deleteProduct(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
    headers,
  });

  if (!response.ok) throw new Error("Failed to delete product");
  return { status: "success" };
}

export {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
