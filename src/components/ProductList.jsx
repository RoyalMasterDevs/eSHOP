import ProductCard from "./ProductCard"

const ProductList = ({ products, addToCart }) => {

  return (
    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(4,1fr)",
      gap:"20px"
    }}>

      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}

    </div>
  )
}

export default ProductList