import { useEffect, useState } from "react";
import { NavLink, useNavigate, useSearchParams } from "react-router";
import Navbar from "../../components/shop-project/navbar/Navbar";
import Product from "../../components/shop-project/product/Product";
import productObject from "../../data/productObject";
import useDebounce from "../../hooks/useDebounce";

export default function Shop() {
  const [products, setProducts] = useState(productObject);
  const [cart, setCart] = useState([]);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(productObject);
  const debounceQuery = useDebounce(keyword, 500);

  function addToCart(product) {
    const index = cart.findIndex((item) => item.id === product.id);
    if (index >= 0) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item,
        ),
      );
    } else {
      const object = {
        ...product,
        count: 1,
      };
      setCart((prev) => {
        const newCart = [...prev, object];
        return newCart;
      });
    }
  }

  function deleteProductFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function addToFav(product) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === product.id ? { ...item, isFav: !item.isFav } : item,
      ),
    );
  }

  function search(keyword) {
    setKeyword(keyword);
    navigate("/shop?q=" + keyword);
  }

  const favCount = products.filter((item) => item.isFav).length;

  useEffect(() => {
    setKeyword(searchParams.get("q") || "");
    if (debounceQuery) {
      setFilteredProducts(
        products.filter((item) =>
          item.title.toLowerCase().includes(debounceQuery.toLowerCase()),
        ),
      );
    } else {
      setFilteredProducts(products);
    }
  }, [debounceQuery, products]);
  return (
    <>
      <div className="relative w-full max-w-md group mx-auto mt-8">
        <div className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm transition-all duration-300 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:shadow-lg">
          <svg
            className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
          </svg>

          <input
            type="text"
            placeholder="جستجو کنید..."
            value={keyword}
            onChange={(e) => search(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
          />
        </div>
      </div>

      <header className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <h1 className="text-2xl font-bold">محصولات</h1>
        <p className="text-neutral-500 text-sm mt-1">فروشگاه انلاین</p>
      </header>

      <main className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <NavLink to={"/shop/details/" + product.id} key={product.id}>
              <Product
                product={product}
                addToCart={() => {
                  addToCart(product);
                }}
                addToFav={() => {
                  addToFav(product);
                }}
              />
            </NavLink>
          ))}
        </div>
      </main>

      <Navbar
        cart={cart}
        deleteProductFromCart={deleteProductFromCart}
        addToFavorite={addToFav}
        products={products}
        favCount={favCount}
      />
    </>
  );
}
