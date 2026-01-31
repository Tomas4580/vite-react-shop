import { products as initialProducts} from './mocks/products.json'
import { Products } from './components/Producto.jsx'
import { Header } from './components/Header.jsx'
import { Footer } from "./components/Footer.jsx"
import { useFilters } from './hooks/useFilters.js'
import { Cart } from './components/Cart.jsx'
import { CartProvider } from './context/cart.jsx'
import { Banner } from './components/Banner.jsx'

function App() {

  const { filterProducts } = useFilters()

  const filteredProducts = filterProducts(initialProducts)

  return (
      <CartProvider>
        <Header/>
        <Cart/>
        <Banner/>
        <Products products={filteredProducts} />
        <Footer></Footer>
      </CartProvider>
    )
}

export default App
