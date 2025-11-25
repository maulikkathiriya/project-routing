import React from "react";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

 function Shop() {
  const [products] = useState([
    { id: 1, name: "Classic Sneakers", price: 59.99, image: "https://picsum.photos/300/200?1" },
    { id: 2, name: "Leather Jacket", price: 89.99, image: "https://picsum.photos/300/200?2" },
    { id: 3, name: "Smart Watch", price: 129.99, image: "https://picsum.photos/300/200?3" },
    { id: 4, name: "Sunglasses", price: 39.99, image: "https://picsum.photos/300/200?4" },
    { id: 5, name: "Hand Bag", price: 49.99, image: "https://picsum.photos/300/200?5" },
    { id: 6, name: "T-Shirt", price: 19.99, image: "https://picsum.photos/300/200?6" },
  ]);

  const [cartMessage, setCartMessage] = useState("");

  const handleAddToCart = (product) => {
    setCartMessage(`${product.name} added to cart 🛒`);
    setTimeout(() => setCartMessage(""), 2000); // hide after 2s
  };

  return (
    <div className="bg-orange-50 min-h-screen flex flex-col items-center justify-start p-6 md:p-12">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center mb-4 text-orange-600"
      >
        🛍️ Our Shop
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-gray-600 max-w-2xl mx-auto mb-10"
      >
        Discover trending fashion, accessories, and gadgets at the best prices. Hover over the products to see the magic!
      </motion.p>

      {/* ✅ Cart Message Animation */}
      <AnimatePresence>
        {cartMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 bg-green-500 text-white px-6 py-3 rounded shadow-lg z-50"
          >
            {cartMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🧺 Product Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition"
          >
            {/* Product Image */}
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />

            {/* Product Details */}
            <div className="p-5">
              <h2 className="font-semibold text-xl mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">${product.price.toFixed(2)}</p>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleAddToCart(product)}
                className="w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition"
              >
                Add to Cart 🛒
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Section */}
      <footer className="mt-16 text-gray-600 text-center text-sm">
        © {new Date().getFullYear()} Trendy Shop — All Rights Reserved.
      </footer>
    </div>
  );
}


 export default Shop;