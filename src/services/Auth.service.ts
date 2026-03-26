import { ENDPOINTS } from "@/constants/endpoints";
import { api } from "@/lib/apis";
import type { PostLogin, PostLoginResponse } from "@/types/Auth.types";

export const getLogin = async (data: PostLogin) => {
  const response = await api.post<PostLoginResponse>(ENDPOINTS.LOGIN, data);
  return response.data;
};

export const getMe = async () => {
  const response = await api.get(ENDPOINTS.ME);
  return response.data;
};
