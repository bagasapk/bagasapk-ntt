import { Button } from "@/components/ui/button";
import type { ProductItem } from "@/types/Product.types";
import { AlertCircle } from "lucide-react";

interface DeleteProductModalProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function DeleteProductModal({
  product,
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteProductModalProps) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-background p-6 shadow-lg">
        <div className="mb-4 flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">
              Delete Product
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">
                {product.title}
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mb-6 rounded-lg bg-secondary/50 p-3">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Product:</span>{" "}
            {product.title} ({product.price})
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Price:</span>{" "}
            {product.price}
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}
