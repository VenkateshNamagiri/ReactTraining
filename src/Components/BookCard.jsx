function BookCard({ book, addToCart }) {

  return (

    <div className="book-card">

      <img
        src={book.image}
        alt={book.title}
      />

      <h3>{book.title}</h3>

      <p className="price">
        ₹{book.price}
      </p>

      <button
        onClick={() => addToCart(book)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default BookCard;