import { deleteProduct } from "@/services/Product.service";
import { useMutation } from "@tanstack/react-query";

const useDeleteProduct = () => {
  return useMutation({
    mutationFn: (id: string) => {
      return deleteProduct(id);
    },
  });
};

export default useDeleteProduct;
