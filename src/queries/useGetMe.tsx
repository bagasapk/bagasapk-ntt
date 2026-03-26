import { ENDPOINTS } from "@/constants/endpoints";
import { STRINGS } from "@/constants/strings";
import { getMe } from "@/services/Auth.service";
import useAuthStore from "@/stores/Auth.store";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

const useGetMe = () => {
  const query = useQuery({
    queryKey: [ENDPOINTS.ME],
    queryFn: () => getMe(),
  });
  const setAuth = useAuthStore((s) => s.setState);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.isLoading) return;
    if (query.data) {
      setAuth({
        firstName: query.data.firstName,
        lastName: query.data.lastName,
      });
    }
    if (query.isError) {
      setTimeout(() => {
        navigate({ to: "/login" });
        localStorage.removeItem(STRINGS.accessToken);
        localStorage.removeItem(STRINGS.refreshToken);
      }, 2000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data, query.isLoading, query.isError]);

  return query;
};

export default useGetMe;
