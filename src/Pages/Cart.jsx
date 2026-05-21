function Cart({ cartItems }) {

  return (

    <div className="page">

      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (

        <p>No items added yet.</p>

      ) : (

        <div className="books-container">

          {cartItems.map((item, index) => (

            <div
              className="book-card"
              key={index}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <h3>{item.title}</h3>

              <p>₹{item.price}</p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Cart;