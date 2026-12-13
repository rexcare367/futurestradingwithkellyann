import { create } from "zustand"
import { EMPTY_FILTERS, type Filters } from "@/lib/props"

type ListKey = "tiers" | "accountTypes" | "drawdowns" | "platforms" | "rules"

type FinderState = {
  filters: Filters
  /** Account whose full rules are open in the side sheet. */
  openId: number | null
  set: (patch: Partial<Filters>) => void
  toggle: (key: ListKey, value: string) => void
  reset: () => void
  open: (id: number | null) => void
}

/** Shared by the hero finder and the prop table, so a choice in one shows in both. */
export const useFinder = create<FinderState>((set) => ({
  filters: EMPTY_FILTERS,
  openId: null,
  set: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
  toggle: (key, value) =>
    set((s) => {
      const list = s.filters[key] as string[]
      const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
      return { filters: { ...s.filters, [key]: next } }
    }),
  reset: () => set({ filters: EMPTY_FILTERS }),
  open: (openId) => set({ openId }),
}))
