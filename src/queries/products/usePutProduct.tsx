import { putProducts } from "@/services/Product.service";
import { useMutation } from "@tanstack/react-query";

const usePutProduct = () => {
  return useMutation({
    mutationFn: (data: { id: string; title: string }) => {
      return putProducts(data);
    },
  });
};

export default usePutProduct;
