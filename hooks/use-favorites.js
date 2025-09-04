"use client"

import { useState, useEffect, useCallback } from "react"

const FAVORITES_KEY = "vape-website-favorites"

export function useFavorites() {
  const [favorites, setFavorites] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(FAVORITES_KEY)
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites))
      }
    } catch (error) {
      console.error("Error loading favorites:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
      } catch (error) {
        console.error("Error saving favorites:", error)
      }
    }
  }, [favorites, isLoaded])

  const addToFavorites = useCallback((product) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.some((fav) => fav.id === product.id)
      if (isAlreadyFavorite) {
        return prev
      }
      return [...prev, product]
    })
  }, [])

  const removeFromFavorites = useCallback((productId) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== productId))
  }, [])

  const toggleFavorite = useCallback((product) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.some((fav) => fav.id === product.id)
      if (isAlreadyFavorite) {
        return prev.filter((fav) => fav.id !== product.id)
      }
      return [...prev, product]
    })
  }, [])

  const isFavorite = useCallback(
    (productId) => {
      return favorites.some((fav) => fav.id === productId)
    },
    [favorites],
  )

  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [])

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoritesCount: favorites.length,
    isLoaded,
  }
}
