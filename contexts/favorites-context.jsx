"use client"

import { createContext, useContext } from "react"
import { useFavorites } from "@/hooks/use-favorites"

const FavoritesContext = createContext(undefined)

export function FavoritesProvider({ children }) {
  const favoritesData = useFavorites()

  return <FavoritesContext.Provider value={favoritesData}>{children}</FavoritesContext.Provider>
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavoritesContext must be used within a FavoritesProvider")
  }
  return context
}
