import { create } from "zustand";

interface Store {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  setState: (data: Partial<Store>) => void;
}

const initialValue: Omit<Store, "setState"> = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "",
};

const useAuthStore = create<Store>((set) => ({
  ...initialValue,
  setState: (data: Partial<Store>) => set(data),
}));

export default useAuthStore;
