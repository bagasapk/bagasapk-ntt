import { create } from "zustand";

interface Store {
  isSidebarOpen: boolean;
  setState: (data: Partial<Store>) => void;
}

const initialValue: Omit<Store, "setState"> = {
  isSidebarOpen: false,
};

const useDashboardStore = create<Store>((set) => ({
  ...initialValue,
  setState: (data: Partial<Store>) => set(data),
}));

export default useDashboardStore;
