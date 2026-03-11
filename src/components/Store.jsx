import { useState } from "react"
import products from "../data/products"
import ProductList from "../components/ProductList"
import Cart from "../components/Cart"

const Store = () => {

  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart(prev => [...prev, product])
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div>

      <h1>Tienda</h1>

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
      />

    </div>
  )
}

export default Store