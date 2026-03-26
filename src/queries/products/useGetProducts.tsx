import { ENDPOINTS } from "@/constants/endpoints";
import { getProducts } from "@/services/Product.service";
import { useQuery } from "@tanstack/react-query";

const useGetProducts = (params: Record<string, unknown>) => {
  return useQuery({
    queryKey: [ENDPOINTS.PRODUCTS, params],
    queryFn: () => {
      return getProducts(params);
    },
  });
};

export default useGetProducts;
