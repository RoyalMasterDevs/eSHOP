const ProductCard = ({ product, addToCart }) => {
  return (
    <div style={{border:"1px solid #ddd", padding:"10px"}}>
      <img src={product.image} width="100%" />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <button onClick={() => addToCart(product)}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ProductCard