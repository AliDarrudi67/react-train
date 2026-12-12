import { useState } from "react";
import { NavLink } from "react-router";
import Navbar from "../../components/shop-project/navbar/Navbar";
import Product from "../../components/shop-project/product/Product";
import productObject from "../../data/productObject";

export default function Shop() {
  const [products, setProducts] = useState(productObject);
  const [cart, setCart] = useState([]);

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

  const favCount = products.filter((item) => item.isFav).length;
  return (
    <>
      <header className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <h1 className="text-2xl font-bold">محصولات</h1>
        <p className="text-neutral-500 text-sm mt-1">فروشگاه انلاین</p>
      </header>

      <main className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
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
