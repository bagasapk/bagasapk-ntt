import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProductItem } from "@/types/Product.types";

export interface Product {
  id: number;
  name: string;
  price: string;
  sales: number;
  status: string;
  revenue: string;
  description?: string;
  category?: string;
  lastUpdated?: string;
  monthlyGrowth?: string;
}

interface ProductDetailModalProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{product.title}</DialogTitle>
          <DialogDescription>
            Product details and performance metrics
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Badge */}
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Status
            </label>
            <div className="mt-2">
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                  product.availabilityStatus === "In Stock"
                    ? "bg-green-500/10 text-green-700 dark:text-green-400"
                    : "bg-gray-500/10 text-gray-700 dark:text-gray-400"
                }`}
              >
                {product.availabilityStatus}
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Price
              </label>
              <p className="mt-2 text-xl font-bold text-foreground">
                {product.price}
              </p>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Description
              </label>
              <p className="mt-2 text-sm text-foreground">
                {product.description}
              </p>
            </div>
          )}

          {/* Category and Last Updated */}
          <div className="grid grid-cols-2 gap-4">
            {product.category && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Category
                </label>
                <p className="mt-2 text-sm text-foreground">
                  {product.category}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Close
            </Button>
            <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              Edit Product
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
