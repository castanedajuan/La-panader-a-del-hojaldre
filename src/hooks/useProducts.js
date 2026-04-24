import { useState, useEffect, useCallback } from 'react'
import { fetchByCategory, searchMeals } from '../services/api'

export function useProducts(initialCategory = 'hojaldre') {
  const [products,  setProducts]  = useState([])
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState(null)
  const [category,  setCategory]  = useState(initialCategory)
  const [query,     setQuery]     = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = query.trim()
        ? await searchMeals(query)
        : await fetchByCategory(category)
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [category, query])

  useEffect(() => {
    const timer = setTimeout(load, query ? 400 : 0)
    return () => clearTimeout(timer)
  }, [load, query])

  return { products, loading, error, category, setCategory, query, setQuery }
}
