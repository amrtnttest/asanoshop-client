import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { resolveImage } from "../assets/assets";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const formatPrice = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return "";
  }
  return toPersianDigits(Number(amount).toLocaleString("en-US"));
};

// نگاشت دسته‌بندی انگلیسی به فارسی
const categoryMap = {
  Vegetables: "سبزیجات",
  Fruits: "میوه‌ها",
  Drinks: "نوشیدنی‌ها",
  Instant: "غذای آماده",
  Dairy: "لبنیات",
  Bakery: "نان و شیرینی",
  Grains: "غلات و حبوبات",
};

const formatCategory = (category) => {
  if (!category) return "عمومی";
  return categoryMap[category] || category;
};

const ProductCart = ({ product }) => {
  const { currency, addToCart, navigate } = useAppContext();
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const hasDiscount =
    product.price &&
    product.offerPrice &&
    Number(product.price) > Number(product.offerPrice);

  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;

  const handleOpenProduct = () => {
    const categorySlug = String(product.category || "all").toLowerCase();
    navigate(`/products/${categorySlug}/${product._id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product._id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      dir="rtl"
      className="group relative flex flex-col justify-between bg-white rounded-3xl p-3.5 sm:p-4
        border border-stone-200/70 shadow-[0_4px_20px_-10px_rgba(6,78,59,0.08)]
        hover:border-emerald-300/80 hover:shadow-[0_20px_40px_-15px_rgba(5,150,105,0.16)]
        hover:-translate-y-1 transition-all duration-300"
    >
      {/* بخش تصویر و اطلاعات */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleOpenProduct}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpenProduct();
          }
        }}
        className="cursor-pointer focus:outline-none"
      >
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFDF7] to-emerald-50/60 border border-stone-100 aspect-[4/3]">
          <img
            src={resolveImage(product.images?.[0])}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* بج تخفیف */}
          {hasDiscount && (
            <span className="absolute top-2.5 right-2.5 bg-amber-400 text-emerald-950 text-[11px] font-black px-2.5 py-1 rounded-full shadow-sm">
              {toPersianDigits(discountPercent)}٪ تخفیف
            </span>
          )}

          {/* نشانگر سریع مشاهده */}
          <span
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300
              absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-emerald-900
              text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm border border-emerald-100"
          >
            مشاهده جزئیات
          </span>
        </div>

        <div className="mt-3.5 space-y-1.5 text-right">
          <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-0.5 rounded-full">
            {formatCategory(product.category)}
          </span>

          <h3 className="text-sm sm:text-base font-extrabold text-emerald-950 line-clamp-1 group-hover:text-emerald-700 transition-colors">
            {product.name}
          </h3>
        </div>
      </div>

      {/* قیمت و دکمه افزودن */}
      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
        <div className="flex flex-col leading-tight">
          {hasDiscount && (
            <span className="text-[11px] text-stone-400 line-through">
              {formatPrice(product.price)} {currency}
            </span>
          )}
          <span className="text-base sm:text-lg font-black text-emerald-950">
            {formatPrice(product.offerPrice)}{" "}
            <span className="text-xs font-bold text-emerald-700">{currency}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold
            transition-all duration-200 cursor-pointer flex items-center gap-1.5 active:scale-95
            ${
              justAdded
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-900/20"
                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
            }`}
        >
          {justAdded ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              اضافه شد
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              افزودن
            </>
          )}
        </button>
      </div>
    </article>
  );
};

export default ProductCart;