import { useCart } from "../hooks/useCart"
import { useId } from "react"
import { AddIcon, MinusIcon, IconTrash } from "./Icons"
import "./Cart.css"

function CartItem ({
  thumbnail,
  price,
  title,
  quantity,
  addToCart,
  removeFromCart,
  removeItem
}) {
  return (
    <li className="cart-item">
      
      {/* Imagen */}
      <img
        className="cart-item-image"
        src={thumbnail}
        alt={title}
      />

    {/* Contenido */}
    <div className="cart-item-content">

        {/* Header */}
        <header className="cart-item-header">
          <strong className="cart-item-title">{title}</strong>
          <button 
            className="cart-item-remove"
            onClick={removeItem}
            >
              <IconTrash/>
          </button>
        </header>

      {/* Footer */}
      <footer>
        <div className="cart-item-div">
          <button onClick={removeFromCart}>
            <MinusIcon />
          </button>

          <div className="cart-item-qty-box">
            <span>{quantity}</span>
          </div>

          <button onClick={addToCart}>
            <AddIcon />
          </button>
        </div>
        <strong className="cart-item-price">${ price * quantity }</strong>
      </footer>
    </div>
    </li>
  )
}

export function Cart () {
  const cartCheckBox = useId()
  const { cart, clearCart, addToCart, removeFromCart, removeItem } = useCart()
  const total = cart.reduce(
  (acc, product) => acc + product.price * product.quantity,
  0
  )

  return(
    <>
        <label className="cart-button" htmlFor={cartCheckBox}>🛒</label>
        <input id={cartCheckBox} type="checkbox" hidden />
        <aside className="cart">
            <ul>
                {cart.map(product => (
                    <CartItem 
                        key = {product.id}
                        addToCart={()=> addToCart(product)}{...product} 
                        removeFromCart={() => removeFromCart(product)}
                        removeItem={() => removeItem(product)}
                    />
                ))}
            </ul>

              <div className="cart-total">
                <strong>Total:</strong>
                <span>${total}</span>
              </div>

            <button className="purchase-cart-button">Comprar Ahora-(unfinished)</button>
            <button 
              onClick={clearCart}
              className="clear-cart-button"
              >Vaciar Carrito</button>
        </aside>
    </>
  )
}