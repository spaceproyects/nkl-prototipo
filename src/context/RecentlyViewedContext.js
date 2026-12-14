import { createContext, useContext } from "react"

export const RecentlyViewedContext = createContext(null)

export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext)
}
