import { create } from "zustand";

interface Store {
  title: string;
  isEdit: boolean;
  setState: (data: Partial<Store>) => void;
}

const initialValue: Omit<Store, "setState"> = {
  title: "",
  isEdit: false,
};

const useProductStore = create<Store>((set) => ({
  ...initialValue,
  setState: (data: Partial<Store>) => set(data),
}));

export default useProductStore;
