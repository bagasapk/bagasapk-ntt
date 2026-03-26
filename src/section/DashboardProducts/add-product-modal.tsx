import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import useProductStore from "@/stores/Product.store";
import { X } from "lucide-react";

export type NewProduct = {
  name: string;
  price: string;
  description: string;
  category: string;
  status: "Active" | "Inactive";
};

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, callback: () => void) => void;
  isLoading: boolean;
}

export function AddProductModal({
  isOpen,
  onClose,
  onAdd,
  isLoading,
}: AddProductModalProps) {
  const title = useProductStore((state) => state.title);
  const isEdit = useProductStore((state) => state.isEdit);
  const setTitle = useProductStore((state) => state.setState);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { value } = e.target;
    setTitle({ title: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title) {
      onAdd(title, () => {
        setTitle({ title: "" });
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-md">
        <div className="relative p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {isEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Product Name *
              </label>
              <Input
                type="text"
                name="title"
                value={title}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isEdit
                  ? isLoading
                    ? "Editing..."
                    : "Edit Product"
                  : isLoading
                    ? "Adding..."
                    : "Add Product"}
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}
