import { create } from "zustand";
import { BestSellerProduct } from "../components/BestSeller/type";

interface BestSellerStore {
  bestSellerData: BestSellerProduct[];
  setBestSellerData: (data: BestSellerProduct[]) => void;
}

export const useBestSellerStore = create<BestSellerStore>((set) => ({
  bestSellerData: [],
  setBestSellerData: (data: BestSellerProduct[]) =>
    set({ bestSellerData: data }),
}));
