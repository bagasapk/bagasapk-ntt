import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useProducts from "@/hooks/useProducts";
import { debounce } from "@/lib/utils";
import { Edit2, Loader2, Search, Trash2 } from "lucide-react";
import { AddProductModal } from "./add-product-modal";
import { ProductDetailModal } from "./product-detail-modal";
import { DeleteProductModal } from "./delete-product-modal";

export function DashboardProducts() {
  const {
    data,
    isLoading,
    setSearch,
    handleCloseModal,
    handleProductClick,
    isModalOpen,
    selectedProduct,
    isAddModalOpen,
    setIsAddModalOpen,
    handleAddProduct,
    handleEditProduct,
    handleDeleteClick,
    isDeleteModalOpen,
    deletingProduct,
    handleConfirmDelete,
    setIsDeleteModalOpen,
    isAddLoading,
    isEditLoading,
    isDeleteLoading,
  } = useProducts();

  return (
    <div className="p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            onChange={debounce((e) => setSearch(e.target.value), 500)}
            placeholder="Search products..."
            className="pl-10"
          />
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
        >
          Add Product
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex p-4 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Product Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Sales
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Revenue
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data?.map((product) => (
                  <tr
                    onClick={() => handleProductClick(product)}
                    key={product.id}
                    className="hover:bg-secondary/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {product.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {product.price}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {product.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {product.stock.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          product.availabilityStatus === "In Stock"
                            ? "bg-green-500/10 text-green-700 dark:text-green-400"
                            : "bg-gray-500/10 text-gray-700 dark:text-gray-400"
                        }`}
                      >
                        {product.availabilityStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => handleEditProduct(product, e)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={(e) => handleDeleteClick(product, e)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {data?.length || 0} products</span>
      </div>
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProduct}
        isLoading={isAddLoading || isEditLoading}
      />
      <DeleteProductModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        product={deletingProduct}
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
