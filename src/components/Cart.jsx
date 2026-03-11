const Cart = ({ cart, removeFromCart }) => {

  const total = cart.reduce((acc, item) => acc + item.price, 0)

  return (
    <div>
      <h2>Carrito</h2>

      {cart.map(item => (
        <div key={item.id}>
          {item.title} - ${item.price}

          <button onClick={() => removeFromCart(item.id)}>
            eliminar
          </button>
        </div>
      ))}

      <h3>Total: ${total}</h3>

    </div>
  )
}

export default Cart