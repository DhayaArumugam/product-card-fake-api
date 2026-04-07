function ProductCard({ item, increase, decrease, count, addToCart }) {
  const stockLabel =
    item.stock === 0
      ? "Out of Stock"
      : item.stock <= 3
      ? `Only ${item.stock} left`
      : "In Stock";

  const stockClass =
    item.stock === 0
      ? "text-red-600"
      : item.stock <= 3
      ? "text-orange-600"
      : "text-green-600";

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-xl transform hover:-translate-y-2 transition w-full max-w-sm">
      <img
        src={item.image}
        alt={item.name}
        className="w-40 h-40 object-contain mb-3 hover:scale-110 transition"
      />

      <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
      <p className="text-orange-600 font-bold">₹{item.price}</p>

      <p className={`mt-2 font-semibold ${stockClass}`}>{stockLabel}</p>

      <div className="flex items-center gap-3 my-3">
        <button
          onClick={() => decrease(item.id)}
          className="bg-sky-300 px-3 py-1 rounded hover:bg-sky-400 active:scale-95"
          aria-label={`Decrease quantity for ${item.name}`}
        >
          -
        </button>

        <span className="font-bold">{count}</span>

        <button
          onClick={increase}
          disabled={count >= item.stock || item.stock === 0}
          className={`px-3 py-1 rounded active:scale-95 ${
            item.stock === 0 || count >= item.stock
              ? "bg-slate-300 cursor-not-allowed"
              : "bg-sky-300 hover:bg-sky-400"
          }`}
          aria-label={`Increase quantity for ${item.name}`}
        >
          +
        </button>
      </div>

      <button
        onClick={() => addToCart(item, count)}
        disabled={count === 0 || item.stock === 0}
        className={`w-full py-2 rounded-lg font-bold text-white transition ${
          item.stock === 0 || count === 0
            ? "bg-slate-400 cursor-not-allowed"
            : "bg-red-400 hover:bg-red-500 hover:scale-105"
        }`}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;