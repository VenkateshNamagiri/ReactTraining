import React, { useState } from "react";


function App() {
  // Product Data
  const products = [
    {
      id: 1,
      name: "AllenSolly",
      category: "Shirts",
      price: 2000,
      rating: 4.0,
    },
    {
      id: 2,
      name: "PeterEngland",
      category: "Shirts",
      price: 2500,
      rating: 4.1,
    },
    {
      id: 3,
      name: "Levis",
      category: "Jean Pants",
      price: 3000,
      rating: 4.1,
    },
    {
      id: 4,
      name: "Killer",
      category: "Jean Pants",
      price: 3500,
      rating: 4.4,
    },
    {
      id: 5,
      name: "Mufti",
      category: "Trousers",
      price: 3900,
      rating: 4.6,
    },
    {
      id: 6,
      name: "Loius Philippe",
      category: "Trousers",
      price: 3800,
      rating: 4.8,
    },
    {
      id: 7,
      name: "Adidas",
      category: "T-Shirts",
      price: 4000,
      rating: 4.5,
    },
    {
      id: 8,
      name: "Puma",
      category: "T-Shirts",
      price: 5000,
      rating: 4.3,
    },
  ];

  // States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h1>Available Products</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="dropdown"
      >
        <option value="All">All</option>
        <option value="Shirts">Shirts</option>
        <option value="Jean Pants">Jean Pants</option>
        <option value="T-Shirts">T-Shirts</option>
        <option value="Trousers">Trousers</option>
        

      </select>

      {/* Product Display */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="card" key={product.id}>
              <h2>{product.name}</h2>
              <p>
                <strong>Category:</strong> {product.category}
              </p>
              <p>
                <strong>Price:</strong> ₹{product.price}
              </p>
              <p>
                <strong>Rating:</strong> ⭐ {product.rating}
              </p>
            </div>
          ))
        ) : (
          <h2 className="no-product">No Products Found</h2>
        )}
      </div>
    </div>
  );
}

export default App;