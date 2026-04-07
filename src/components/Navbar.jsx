import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-gray-600 text-white flex flex-col md:flex-row justify-between items-center px-6 py-4">
      <h1 className="text-2xl font-bold">Tech Store</h1>

      <div className="flex gap-4 mt-3 md:mt-0">
        <Link to="/" className="hover:underline ">Home</Link>
        <Link to="/add-product" className="hover:underline">Add Product</Link>
        <Link to="/cart" className="hover:underline">Cart</Link>
      </div>
    </div>
  );
}

export default Navbar;