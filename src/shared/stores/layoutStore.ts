import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface LayoutState {
  headerHeight: number;
  setHeaderHeight: (height: number) => void;
}

/**
 * Layout state store used by screens/components that need measured heights.
 * Persisting height avoids header flicker across cold starts.
 */
const ESTIMATED_HEADER_HEIGHT = 56;

export const useLayoutStore = create<LayoutState>()(
  persist(
    set => ({
      headerHeight: ESTIMATED_HEADER_HEIGHT,
      setHeaderHeight: (height: number) => set({ headerHeight: height }),
    }),
    {
      name: "layout-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        headerHeight: state.headerHeight,
      }),
    },
  ),
);
