  import { BrowserRouter, Routes, Route } from "react-router-dom";
  import { useState } from "react";
  import Navbar from "./components/Navbar";
  import Home from "./pages/Home";
  import Cart from "./pages/Cart";
  import AddProduct from "./pages/AddProduct";
  import { products as initialProducts } from "./data/products";
  import Footer from "./components/Footer";
  import "./index.css";
  function App() {
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState(initialProducts);

    const addToCart = (product, quantity) => {
      if (quantity === 0) return;

      const currentProduct = products.find((item) => item.id === product.id);
      if (!currentProduct || currentProduct.stock <= 0) return;

      const addQuantity = Math.min(quantity, currentProduct.stock);
      if (addQuantity === 0) return;

      setProducts((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, stock: item.stock - addQuantity }
            : item
        )
      );

      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + addQuantity }
              : item
          );
        }
        return [...prev, { ...product, quantity: addQuantity }];
      });
    };

    const removeFromCart = (id) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
          <Route
            path="/add-product"
            element={<AddProduct setProducts={setProducts} />}
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    );
  }

  export default App;