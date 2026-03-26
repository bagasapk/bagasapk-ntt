import { ENDPOINTS } from "@/constants/endpoints";
import { getLogin } from "@/services/Auth.service";
import type { PostLogin } from "@/types/Auth.types";
import { useMutation } from "@tanstack/react-query";

const useGetLogin = () =>
  useMutation({
    mutationKey: [ENDPOINTS.LOGIN],
    mutationFn: (data: PostLogin) => getLogin(data),
  });

export default useGetLogin;
