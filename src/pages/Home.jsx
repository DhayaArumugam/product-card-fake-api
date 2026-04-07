import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Home({ products, addToCart }) {
  const [counts, setCounts] = useState({});

  const increase = (id, stock) => {
    setCounts((prev) => {
      const current = prev[id] || 0;
      return {
        ...prev,
        [id]: current < stock ? current + 1 : current,
      };
    });
  };

  const decrease = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  const handleAddToCart = (item, count) => {
    addToCart(item, count);
    setCounts((prev) => ({ ...prev, [item.id]: 0 }));
  };

  return (
    <div className="grid gap-6 p-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 place-items-center">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          increase={() => increase(item.id, item.stock)}
          decrease={decrease}
          count={counts[item.id] || 0}
          addToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}

export default Home;