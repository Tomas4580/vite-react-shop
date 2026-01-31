import { useReducer, createContext } from 'react'
import { cartReducer, cartInitialState } from '../reducer/cart'

export const CartContext = createContext()

function useCartReducer () {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState)

  const addToCart = product => dispatch({
    type: 'ADD_TO_CART',
    payload: product
  })

  const removeFromCart = product => dispatch({
    type: 'REMOVE_FROM_CART',
    payload: product
  })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const removeItem = product => dispatch({
    type: 'REMOVE_ITEM',
    payload: product
  })


  return { state, addToCart, removeFromCart, clearCart, removeItem }
}

export function CartProvider ({ children }) {
  const { state, addToCart, removeFromCart, clearCart, removeItem } = useCartReducer()

  return (
    <CartContext.Provider value={{
      cart: state,
      addToCart,
      removeFromCart,
      clearCart,
      removeItem
    }}
    >
      {children}
    </CartContext.Provider>
  )
}