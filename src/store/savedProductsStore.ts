//src/store/savedProductsStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types/product';

interface SavedProductsState {
  savedItems: Product[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  isSaved: (id: string) => boolean;
  clearSaved: () => void;
}

export const useSavedProductsStore = create<SavedProductsState>()(
  persist(
    (set, get) => ({
      savedItems: [],
      addItem: (product: Product) =>
        set((state) => {
          if (state.savedItems.some(item => item.id === product.id)) {
            return state; // Already saved
          }
          return { savedItems: [...state.savedItems, product] };
        }),
      removeItem: (id: string) =>
        set((state) => ({
          savedItems: state.savedItems.filter((item) => item.id !== id),
        })),
      isSaved: (id: string) => {
        return get().savedItems.some(item => item.id === id);
      },
      clearSaved: () => set({ savedItems: [] }),
    }),
    {
      name: 'saved-products-storage',
    }
  )
);