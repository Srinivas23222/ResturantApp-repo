import {createContext, useState} from 'react'

export const CartContext = createContext()

export const CartProvider = ({children}) => {
  const [cartItems, setCartItems] = useState({})

  const addItem = id => {
    setCartItems(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const removeItem = id => {
    setCartItems(prev => {
      const current = prev[id] || 0
      if (current === 0) return prev

      return {
        ...prev,
        [id]: current - 1,
      }
    })
  }

  const cartCount = Object.values(cartItems).reduce(
    (sum, val) => sum + val,
    0,
  )

  return (
    <CartContext.Provider
      value={{cartItems, addItem, removeItem, cartCount}}
    >
      {children}
    </CartContext.Provider>
  )
}