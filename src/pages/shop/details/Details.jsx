import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import productObject from "../../../data/productObject";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productObject.find((item) => item.id === Number(id));

  const [isFav, setIsFav] = useState(product?.isFav ?? false);
  const [count, setCount] = useState(1);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-neutral-800">
          محصول مورد نظر پیدا نشد!
        </h2>
        <p className="text-neutral-500 mt-2">
          ممکن است محصول حذف شده باشد یا آدرس اشتباه باشد.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="mt-6 bg-neutral-900 text-white px-6 py-3 rounded-xl hover:bg-neutral-700 transition"
        >
          بازگشت به فروشگاه
        </button>
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-neutral-400 mb-8">
        <button
          onClick={() => navigate("/shop")}
          className="hover:text-neutral-900"
        >
          فروشگاه
        </button>
        <span>/</span>
        <span className="text-neutral-700 font-medium">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Product Image */}
        <div className="relative">
          <div
            className="aspect-square rounded-3xl flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: `${product.color}15` }}
          >
            <div
              className="w-52 h-52 md:w-64 md:h-64 rounded-full shadow-2xl flex items-center justify-center"
              style={{ backgroundColor: product.color }}
            >
              <span className="text-8xl text-white">✦</span>
            </div>
          </div>

          <button
            onClick={() => setIsFav(!isFav)}
            className="absolute top-5 left-5 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-xl hover:scale-110 transition"
            aria-label="علاقه‌مندی"
          >
            {isFav ? "❤️" : "🤍"}
          </button>
        </div>

        {/* Product Info */}
        <div>
          <span className="inline-block bg-green-50 text-green-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
            موجود در فروشگاه
          </span>

          <h1 className="text-3xl md:text-4xl font-black text-neutral-900 leading-relaxed">
            {product.title}
          </h1>

          <p className="text-neutral-500 leading-8 mt-4">{product.desc}</p>

          <div className="h-px bg-neutral-100 my-7" />

          {/* Color */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-neutral-700">
              رنگ محصول:
            </span>
            <div
              className="w-7 h-7 rounded-full border-4 border-white shadow ring-1 ring-neutral-200"
              style={{ backgroundColor: product.color }}
            />
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <p className="text-sm font-bold text-neutral-700 mb-3">
              تعداد محصول
            </p>

            <div className="inline-flex items-center border border-neutral-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setCount((prev) => prev + 1)}
                className="w-11 h-11 hover:bg-neutral-100 transition text-xl"
              >
                +
              </button>

              <span className="w-12 text-center font-bold">{count}</span>

              <button
                onClick={() => setCount((prev) => Math.max(1, prev - 1))}
                className="w-11 h-11 hover:bg-neutral-100 transition text-xl"
              >
                -
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={() => navigate("/shop")}
              className="flex-1 bg-neutral-900 text-white py-4 rounded-xl font-bold hover:bg-neutral-700 transition"
            >
              بازگشت به فروشگاه
            </button>

            <button
              onClick={() => setIsFav(!isFav)}
              className="px-6 py-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition font-bold"
            >
              {isFav ? "❤️" : "🤍"}
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-neutral-400">
            <span>✓</span>
            خرید آسان و مطمئن
            <span className="mx-2">|</span>
            <span>✓</span>
            پشتیبانی فروشگاه
          </div>
        </div>
      </div>
    </main>
  );
};

export default Details;
