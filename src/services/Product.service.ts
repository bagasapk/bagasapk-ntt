import { ENDPOINTS } from "@/constants/endpoints";
import { api } from "@/lib/apis";
import type { ProductItem, Products } from "@/types/Product.types";

export const getProducts = async (params: Record<string, unknown>) => {
  const res = await api.get<Products>(ENDPOINTS.PRODUCTS, { params });
  return res.data.products;
};

export const postProduct = async (data: { title: string }) => {
  const res = await api.post<ProductItem>(ENDPOINTS.ADD_PRODUCTS, data);
  return res.data;
};

export const putProducts = async (data: { id: string; title: string }) => {
  const res = await api.put<ProductItem>(ENDPOINTS.EDIT_PRODUCTS(data.id), {
    title: data.title,
  });
  return res.data;
};

export const deleteProduct = async (id: string) => {
  const res = await api.delete<ProductItem>(ENDPOINTS.PRODUCT_BY_ID(id));
  return res.data;
};
