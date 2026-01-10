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
  }))
);

const useHistoryStore = createSelectors(useHistoryStoreBase);

export default useHistoryStore;
