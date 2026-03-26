import { postProduct } from "@/services/Product.service";
import { useMutation } from "@tanstack/react-query";

const usePostProduct = () => {
  return useMutation({
    mutationFn: (data: { title: string }) => {
      return postProduct(data);
    },
  });
};

export default usePostProduct;
