// src/stores/productStore.ts
import { create } from "zustand";
import { fetchProductsByCategory } from "../components/ProteinCard/loader";
import { Product } from "../routes/AllProductPage/types";

interface ProductStore {
  products: Product[];
  count: number;
  isLoading: boolean;
  error: string | null;
  fetchProducts: (
    mainCategoryId: string,
    subCategoryId?: string
  ) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  count: 0,
  isLoading: false,
  error: null,
  fetchProducts: async (mainCategoryId, subCategoryId) => {
    set({ isLoading: true, error: null });

    try {
      const data = await fetchProductsByCategory(mainCategoryId, subCategoryId);
      console.log(data);
      set({ products: data.results, count: data.count, isLoading: false });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },
}));
