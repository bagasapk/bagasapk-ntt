export const API_URL = "https://dummyjson.com";

export const ENDPOINTS = {
  LOGIN: "/auth/login",
  ME: "auth/me",
  PRODUCTS: "/products/search",
  ADD_PRODUCTS: "/products/add",
  EDIT_PRODUCTS: (id: string) => `/products/${id}`,
  PRODUCT_BY_ID: (id: string) => `/products/${id}`,
};
