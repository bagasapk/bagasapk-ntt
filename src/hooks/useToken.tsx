import { STRINGS } from "@/constants/strings";
import { api } from "@/lib/apis";
import { useEffect } from "react";

const useToken = () => {
  useEffect(() => {
    const req = api.interceptors.request.use((config) => {
      if (!config.headers.Authorization) {
        const token = localStorage.getItem(STRINGS.accessToken);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    });

    return () => {
      api.interceptors.request.eject(req);
    };
  }, []);
};

export default useToken;
