import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import { Link, useParams } from "react-router-dom";
import { assets, resolveImage } from "../assets/assets.js";
import ProductCart from "../components/ProductCart.jsx";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const formatPrice = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return "";
  }
  return toPersianDigits(Number(amount).toLocaleString("en-US"));
};

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [justAdded, setJustAdded] = useState(false);

  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      const productsCopy = products.filter(
        (item) => item.category === product.category && item._id !== product._id
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.images?.[0] ? resolveImage(product.images[0]) : null);
  }, [product]);

  if (!product) return null;

  const hasDiscount =
    product.price &&
    product.offerPrice &&
    Number(product.price) > Number(product.offerPrice);

  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product._id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section dir="rtl" className="mt-8 md:mt-12 px-4 sm:px-6 lg:px-0">
      {/* مسیر راهنما (Breadcrumb) */}
      <nav
        aria-label="مسیر صفحه"
        className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-stone-500 mb-6"
      >
        <Link to="/" className="hover:text-emerald-700 transition-colors">
          خانه
        </Link>
        <span className="text-stone-300">/</span>
        <Link to="/products" className="hover:text-emerald-700 transition-colors">
          محصولات
        </Link>
        <span className="text-stone-300">/</span>
        <Link
          to={`/products/${String(product.category || "all").toLowerCase()}`}
          className="hover:text-emerald-700 transition-colors"
        >
          {product.category}
        </Link>
        <span className="text-stone-300">/</span>
        <span className="font-bold text-emerald-900 line-clamp-1">
          {product.name}
        </span>
      </nav>

      {/* کارت اصلی جزئیات محصول */}
      <div
        className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem]
          bg-gradient-to-br from-white via-white to-emerald-50/40
          border border-stone-200/70 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.08)]
          p-5 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ═══════ گالری تصاویر (۵ ستون) ═══════ */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
            {/* تصاویر کوچک (Thumbnails) */}
            <div className="flex sm:flex-col gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
              {product.images.map((image, index) => {
                const imgSrc = resolveImage(image);
                const isActive = thumbnail === imgSrc;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setThumbnail(imgSrc)}
                    className={`shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden
                      border-2 transition-all duration-200 cursor-pointer bg-[#FFFDF7]
                      ${
                        isActive
                          ? "border-emerald-600 shadow-md shadow-emerald-600/15 scale-[1.02]"
                          : "border-stone-200/70 hover:border-emerald-300 opacity-80 hover:opacity-100"
                      }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`تصویر ${toPersianDigits(index + 1)} ${product.name}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* تصویر اصلی */}
            <div className="relative flex-1 rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFFDF7] to-emerald-50/50 border border-stone-200/60 aspect-square">
              <img
                src={thumbnail || resolveImage(product.images?.[0])}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />

              {hasDiscount && (
                <span className="absolute top-4 right-4 bg-amber-400 text-emerald-950 text-xs sm:text-sm font-black px-3 py-1 rounded-full shadow-md">
                  {toPersianDigits(discountPercent)}٪ تخفیف
                </span>
              )}
            </div>
          </div>

          {/* ═══════ اطلاعات و خرید محصول (۶ ستون) ═══════ */}
          <div className="lg:col-span-6 flex flex-col">
            {/* دسته‌بندی و وضعیت موجودی */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${
                  product.inStock !== false
                    ? "text-emerald-700 bg-white border-emerald-200/60"
                    : "text-rose-700 bg-rose-50 border-rose-200"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.inStock !== false ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                />
                {product.inStock !== false ? "موجود در انبار" : "ناموجود"}
              </span>
            </div>

            {/* نام محصول */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-emerald-950 leading-snug">
              {product.name}
            </h1>

            {/* امتیاز ستاره‌ها */}
            <div className="flex items-center gap-1.5 mt-3">
              <div className="flex items-center gap-0.5">
                {Array(5)
                  .fill("")
                  .map((_, i) => (
                    <img
                      key={i}
                      src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                      alt="ستاره"
                      className="w-4 h-4"
                    />
                  ))}
              </div>
              <span className="text-sm font-bold text-stone-500">
                ({toPersianDigits(4)} از {toPersianDigits(5)})
              </span>
            </div>

            {/* باکس قیمت */}
            <div className="mt-6 rounded-2xl bg-[#FFFDF7] border border-amber-200/60 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  {hasDiscount && (
                    <p className="text-xs sm:text-sm text-stone-400 line-through mb-1">
                      قیمت اصلی: {formatPrice(product.price)} {currency}
                    </p>
                  )}
                  <p className="text-2xl sm:text-3xl font-black text-emerald-950">
                    {formatPrice(product.offerPrice)}{" "}
                    <span className="text-sm sm:text-base font-bold text-emerald-700">
                      {currency}
                    </span>
                  </p>
                </div>
                {hasDiscount && (
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                    سود شما: {formatPrice(product.price - product.offerPrice)}{" "}
                    {currency}
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-2">
                قیمت نهایی (شامل همه مالیات‌ها)
              </p>
            </div>

            {/* توضیحات محصول */}
            <div className="mt-6">
              <h2 className="text-base sm:text-lg font-extrabold text-emerald-950 mb-3">
                درباره این محصول
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-stone-600 leading-7">
                {product.description.map((desc, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{toPersianDigits(desc)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* دکمه‌های خرید */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center mt-8 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-5 rounded-2xl text-sm sm:text-base font-bold
                  transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]
                  ${
                    justAdded
                      ? "bg-emerald-800 text-white shadow-lg shadow-emerald-900/20"
                      : "bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200"
                  }`}
              >
                {justAdded ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    به سبد اضافه شد
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    افزودن به سبد خرید
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="flex-1 py-3.5 px-5 rounded-2xl text-sm sm:text-base font-bold
                  bg-emerald-600 hover:bg-emerald-700 text-white
                  shadow-lg shadow-emerald-600/25 transition-all duration-200
                  cursor-pointer active:scale-[0.98]"
              >
                خرید سریع و تسویه
              </button>
            </div>

            {/* نکات اطمینان‌بخش */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-6 pt-6 border-t border-stone-100 text-center">
              <div className="rounded-xl bg-stone-50/80 p-2.5 sm:p-3">
                <p className="text-base mb-1">🚚</p>
                <p className="text-[11px] sm:text-xs font-bold text-emerald-950">ارسال سریع</p>
              </div>
              <div className="rounded-xl bg-stone-50/80 p-2.5 sm:p-3">
                <p className="text-base mb-1">🛡️</p>
                <p className="text-[11px] sm:text-xs font-bold text-emerald-950">ضمانت اصالت</p>
              </div>
              <div className="rounded-xl bg-stone-50/80 p-2.5 sm:p-3">
                <p className="text-base mb-1">📞</p>
                <p className="text-[11px] sm:text-xs font-bold text-emerald-950">پشتیبانی آسان</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════ محصولات مرتبط ═══════ */}
      {relatedProducts.filter((item) => item.inStock).length > 0 && (
        <div className="flex flex-col items-center mt-16 md:mt-20">
          <div className="flex flex-col items-center text-center mb-8">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full mb-2">
              پیشنهاد برای شما
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-emerald-950">
              محصولات مرتبط
            </h2>
            <div className="w-16 h-1 bg-amber-400 rounded-full mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 w-full">
            {relatedProducts
              .filter((item) => item.inStock)
              .map((item) => (
                <ProductCart key={item._id} product={item} />
              ))}
          </div>

          <button
            type="button"
            onClick={() => {
              navigate("/products");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-12 mb-16 px-10 py-3 rounded-2xl border-2 border-emerald-600
              text-emerald-700 font-bold hover:bg-emerald-600 hover:text-white
              transition-all duration-200 cursor-pointer"
          >
            مشاهده همه محصولات
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductDetails;
