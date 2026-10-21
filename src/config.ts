const ENDPOINTS = {
  PRODUCTS: "/resource/products",
  PRODUCT_ID: (id: string) => `/resource/products/${id}`,

  LOGIN: "/auth/login",
  REFRESH: "/auth/refresh",
  LOGOUT: "/auth/logout",
  ME: "/auth/me",
};

const QUERY_KEYS = {
  PRODUCTS: "products",
};

const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
};

const LOCALSTORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  LANGUAGE: "language",
};

export { ENDPOINTS, ROUTES, LOCALSTORAGE_KEYS, QUERY_KEYS };
