import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import BookCard from "./Components/BookCard";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Books from "./Pages/Books";
import Cart from "./Pages/Cart";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blog";
import "./App.css";

function App() {
 const [cartItems, setCartItems] = useState([]);

  // Add To Cart Function
  const addToCart = (book) => {

    setCartItems([...cartItems, book]);

    alert(`${book.title} added to cart`);
  };

  return (
    <BrowserRouter>

     <div className="app-container">

       <Navbar cartCount={cartItems.length} />
<main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/books"
          element={
            <Books addToCart={addToCart} />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart cartItems={cartItems} />
          }
        />
        <Route path="/books" element={<Books />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
</main>
      <Footer />
</div>
    </BrowserRouter>
  );
}

export default App;