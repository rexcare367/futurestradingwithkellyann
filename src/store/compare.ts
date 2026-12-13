import { create } from "zustand"
import { persist } from "zustand/middleware"

export const MAX_COMPARE = 4

type CompareState = {
  ids: number[]
  toggle: (id: number) => void
  remove: (id: number) => void
  clear: () => void
}

export const useCompare = create<CompareState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((s) => {
          if (s.ids.includes(id)) return { ids: s.ids.filter((v) => v !== id) }
          return s.ids.length >= MAX_COMPARE ? s : { ids: [...s.ids, id] }
        }),
      remove: (id) => set((s) => ({ ids: s.ids.filter((v) => v !== id) })),
      clear: () => set({ ids: [] }),
    }),
    { name: "ftka-compare", skipHydration: true },
  ),
)
