import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.product.id)
      if (existing) {
        return state.map(i =>
          i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...state, { ...action.product, qty: 1 }]
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.id)
    case 'INCREMENT':
      return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i)
    case 'DECREMENT':
      return state
        .map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

const STORAGE_KEY = 'panaderia_cart'

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [] }
      catch { return [] }
    }
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const add       = product  => dispatch({ type: 'ADD', product })
  const remove    = id       => dispatch({ type: 'REMOVE', id })
  const increment = id       => dispatch({ type: 'INCREMENT', id })
  const decrement = id       => dispatch({ type: 'DECREMENT', id })
  const clear     = ()       => dispatch({ type: 'CLEAR' })

  return (
    <CartContext.Provider value={{ items, totalItems, totalPrice, add, remove, increment, decrement, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
