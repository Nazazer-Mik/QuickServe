import createSelectors from "@/services/zustand/propsCreator";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface HistoryState {
  previous: string;
  current: string;
}

interface HistoryActions {
  setPath: (newPath: string) => void;
}

// This store is created purely for tracking page transitions
// Animation would be playing conditionally, depending on what was
// the previous page
const useHistoryStoreBase = create<HistoryState & HistoryActions>()(
  devtools((set) => ({
    previous: "",
    current: "",
    setPath: (newPath) => {
      set((state) => ({
        previous: state.current,
        current: newPath,
      }));
    },
  })),
);

const useHistoryStore = createSelectors(useHistoryStoreBase);

export default useHistoryStore;
