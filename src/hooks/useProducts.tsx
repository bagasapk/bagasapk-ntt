import { ENDPOINTS } from "@/constants/endpoints";
import useDeleteProduct from "@/queries/products/useDeleteProduct";
import useGetProducts from "@/queries/products/useGetProducts";
import usePostProduct from "@/queries/products/usePostProduct";
import usePutProduct from "@/queries/products/usePutProduct";
import useProductStore from "@/stores/Product.store";
import type { ProductItem } from "@/types/Product.types";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const useProducts = () => {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useGetProducts({ q: search });

  const postProduct = usePostProduct();
  const putProduct = usePutProduct();
  const deleteProduct = useDeleteProduct();
  const queryClient = useQueryClient();

  const setState = useProductStore((state) => state.setState);
  const isEdit = useProductStore((state) => state.isEdit);
  const title = useProductStore((state) => state.title);

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState<ProductItem | null>(
    null,
  );

  const handleProductClick = (product: ProductItem) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
    setState({ title: "", isEdit: false });
  };

  const handleEditProductAction = (product: ProductItem | null) => {
    if (!product) return;
    putProduct
      .mutateAsync({
        id: product.id.toString(),
        title,
      })
      .then(() => {
        setIsAddModalOpen(false);
        setState({ title: "", isEdit: false });
      });
  };

  const handleAddProduct = async (title: string) => {
    if (isEdit) return handleEditProductAction(selectedProduct);
    postProduct.mutateAsync({ title }).then(() => {
      setIsAddModalOpen(false);
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.PRODUCTS] });
    });
  };

  const handleEditProduct = (product: ProductItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setState({ title: product.title, isEdit: true });
    setSelectedProduct(product);
    setIsAddModalOpen(true);
  };

  const handleDeleteClick = (product: ProductItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct.mutateAsync(deletingProduct.id.toString()).then(() => {
        setIsDeleteModalOpen(false);
        setDeletingProduct(null);
      });
    }
  };

  return {
    search,
    setSearch,
    data,
    isLoading,
    handleCloseModal,
    handleProductClick,
    isModalOpen,
    selectedProduct,
    isAddModalOpen,
    setIsAddModalOpen,
    handleAddProduct,
    handleEditProduct,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    deletingProduct,
    setDeletingProduct,
    handleDeleteClick,
    handleConfirmDelete,
    isAddLoading: postProduct.isPending,
    isEditLoading: putProduct.isPending,
    isDeleteLoading: deleteProduct.isPending,
  };
};

export default useProducts;
