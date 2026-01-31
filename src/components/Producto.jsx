import { useCart } from "../hooks/useCart";
import "./Producto.css"; 

export function Products({ products }) {
  const { addToCart, cart } = useCart()

  const checkProductInCart = product => {
    return cart.some(item => item.id == product.id)
  }
  return (
    <section className='products'>
      <h2 className="products-title">Productos:</h2>
      <ul>
        {products.map(product => {
          const isProductInCart = checkProductInCart(product) //coming soon

          return (
            <li key={product.id}>
            <div className="image-wrapper">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div>
              <strong>{product.title}</strong> - ${product.price}
            </div>
            <div>
              <button onClick = {() => addToCart(product)}>
                añadir al carrito
              </button>
            </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
