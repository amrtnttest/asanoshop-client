import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import { assets, resolveImage } from "../assets/assets.js";
import toast from "react-hot-toast";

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

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    setCartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
    axios,
    user,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const placeOrder = async () => {
    try {
      if (!selectedAddress) {
        return toast.error("لطفاً یک آدرس انتخاب کنید");
      }
      setIsSubmitting(true);
      const { data } = await axios.post("/api/order/cod", {
        userId: user?._id,
        items: cartArray.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
      });
      if (data.success) {
        toast.success(data.message);
        setCartItems({});
        navigate("/my-orders");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCart = () => {
    const tempArray = [];
    for (const key in cartItems) {
      const product = products.find((item) => item._id === key);
      if (product && cartItems[key] > 0) {
        tempArray.push({ ...product, quantity: cartItems[key] });
      }
    }
    setCartArray(tempArray);
  };

  const getUserAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddresses(data.addresses || []);
        if (data.addresses?.length > 0) {
          setSelectedAddress(data.addresses[0]);
        } else {
          toast.error("هیچ آدرسی ثبت نشده است");
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  useEffect(() => {
    if (user) {
      getUserAddress();
    }
  }, [user]);

  if (!products.length || !cartItems) return null;

  const subtotal = Number(getCartAmount() || 0);
  const tax = Math.floor(subtotal * 2) / 100;
  const total = subtotal + tax;

  if (cartArray.length === 0) {
    return (
      <section dir="rtl" className="mt-14 mb-20 px-4 sm:px-6 lg:px-0">
        <div className="max-w-xl mx-auto text-center rounded-[2.5rem] bg-[#FFFDF7] border border-emerald-900/10 p-10 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-3xl mb-4">
            🛒
          </div>
          <h1 className="text-2xl font-black text-emerald-950">
            سبد خرید شما خالی است
          </h1>
          <p className="text-stone-500 mt-2 leading-7">
            محصولات مورد نظرتون رو انتخاب کنید تا با چند کلیک ساده سفارش بدید.
          </p>
          <button
            type="button"
            onClick={() => {
              navigate("/products");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-6 px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-600/20 transition cursor-pointer"
          >
            مشاهده محصولات
          </button>
        </div>
      </section>
    );
  }

  return (
    <section dir="rtl" className="mt-10 md:mt-14 mb-20 px-4 sm:px-6 lg:px-0">
      {/* هدر صفحه */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-black text-emerald-950">
            سبد خرید
          </h1>
          <span className="text-xs sm:text-sm font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-3.5 py-1 rounded-full">
            {toPersianDigits(getCartCount())} قلم
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            navigate("/products");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition cursor-pointer"
        >
          <img
            src={assets.arrow_right_icon_colored}
            className="w-4 h-4 group-hover:translate-x-1 transition rotate-180"
            alt="فلش"
          />
          ادامه خرید
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* لیست کالاها */}
        <div className="lg:col-span-8 space-y-4">
          {cartArray.map((product) => {
            const qty = cartItems[product._id] || product.quantity;
            const lineTotal = Number(product.offerPrice || 0) * Number(qty || 0);

            return (
              <article
                key={product._id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4
                  bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/70
                  shadow-[0_4px_20px_-12px_rgba(6,78,59,0.08)]
                  hover:border-emerald-300/70 transition-all duration-200"
              >
                {/* تصویر و مشخصات */}
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    onClick={() => {
                      navigate(
                        `/products/${String(product.category || "all").toLowerCase()}/${product._id}`
                      );
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="shrink-0 cursor-pointer w-20 h-20 sm:w-24 sm:h-24 rounded-2xl
                      bg-[#FFFDF7] border border-stone-200/60 overflow-hidden"
                  >
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      src={resolveImage(product.images?.[0])}
                      alt={product.name}
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-0.5 rounded-full mb-1">
                      {formatCategory(product.category)}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-emerald-950 truncate">
                      {product.name}
                    </h2>

                    {/* کنترل تعداد */}
                    <div className="flex items-center gap-2 mt-2.5">
                      <span className="text-xs text-stone-500">تعداد:</span>
                      <div className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50/70 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => {
                            if (qty > 1) {
                              updateCartItem(product._id, qty - 1);
                            } else {
                              removeFromCart(product._id);
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center text-emerald-950 font-bold hover:bg-emerald-100/70 transition cursor-pointer"
                          aria-label="کاهش تعداد"
                        >
                          −
                        </button>

                        <select
                          aria-label="تعداد محصول"
                          onChange={(e) =>
                            updateCartItem(product._id, Number(e.target.value))
                          }
                          value={qty}
                          className="bg-transparent text-xs sm:text-sm font-extrabold text-emerald-950 px-2 py-1 outline-none cursor-pointer"
                        >
                          {Array.from(
                            { length: Math.max(qty, 9) },
                            (_, idx) => idx + 1
                          ).map((num) => (
                            <option key={num} value={num}>
                              {toPersianDigits(num)}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => updateCartItem(product._id, qty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-emerald-950 font-bold hover:bg-emerald-100/70 transition cursor-pointer"
                          aria-label="افزایش تعداد"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* جمع جزء و حذف */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                  <div className="text-right sm:text-left">
                    <p className="text-[11px] text-stone-400">جمع جزء</p>
                    <p className="text-base sm:text-lg font-black text-emerald-950">
                      {formatPrice(lineTotal)}{" "}
                      <span className="text-xs font-bold text-emerald-700">
                        {currency}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product._id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50/70 hover:bg-rose-100/80 px-3 py-1.5 rounded-xl transition cursor-pointer"
                  >
                    <img
                      src={assets.remove_icon}
                      alt="حذف"
                      className="w-4 h-4"
                    />
                    حذف
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* خلاصه سفارش */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[2rem] bg-gradient-to-br from-[#FFFDF7] via-white to-emerald-50/50 border border-stone-200/80 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.12)] p-6">
          <h2 className="text-xl font-black text-emerald-950">خلاصه سفارش</h2>
          <div className="w-12 h-1 bg-amber-400 rounded-full mt-2 mb-5" />

          {/* آدرس تحویل */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-extrabold text-emerald-900">
                آدرس تحویل
              </p>
              <button
                type="button"
                onClick={() => setShowAddress((prev) => !prev)}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                {showAddress ? "بستن" : "تغییر"}
              </button>
            </div>

            <div className="relative">
              <div className="rounded-2xl bg-white border border-stone-200/80 p-3.5 text-xs sm:text-sm text-stone-600 leading-6">
                {selectedAddress
                  ? `${selectedAddress.street}، ${selectedAddress.city}، ${selectedAddress.state}، ${selectedAddress.country}`
                  : "آدرسی یافت نشد"}
              </div>

              {showAddress && (
                <div className="mt-2 rounded-2xl bg-white border border-emerald-200 shadow-lg overflow-hidden z-20">
                  {addresses.map((address, index) => {
                    const isSelected = selectedAddress?._id === address._id;
                    return (
                      <button
                        key={address._id || index}
                        type="button"
                        onClick={() => {
                          setSelectedAddress(address);
                          setShowAddress(false);
                        }}
                        className={`w-full text-right text-xs sm:text-sm p-3 border-b border-stone-100 transition cursor-pointer ${
                          isSelected
                            ? "bg-emerald-50 text-emerald-950 font-bold"
                            : "text-stone-600 hover:bg-stone-50"
                        }`}
                      >
                        {address.street}، {address.city}، {address.state}،{" "}
                        {address.country}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => navigate("/add-address")}
                    className="w-full text-center text-xs sm:text-sm font-extrabold text-emerald-700 hover:bg-emerald-50 p-3 transition cursor-pointer"
                  >
                    + افزودن آدرس جدید
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* روش پرداخت */}
          <div className="mb-6">
            <label
              htmlFor="payment-method"
              className="block text-xs font-extrabold text-emerald-900 mb-2"
            >
              روش پرداخت
            </label>
            <select
              id="payment-method"
              value={paymentOption}
              onChange={(e) => setPaymentOption(e.target.value)}
              className="w-full rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm font-bold text-emerald-950 outline-none focus:border-emerald-500 transition cursor-pointer"
            >
              <option value="COD">پرداخت در محل</option>
            </select>
          </div>

          {/* محاسبات مالی */}
          <div className="border-t border-stone-200/70 pt-4 space-y-2.5 text-sm text-stone-600">
            <div className="flex items-center justify-between">
              <span>مبلغ کالاها</span>
              <span className="font-bold text-emerald-950">
                {formatPrice(subtotal)} {currency}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>هزینه ارسال</span>
              <span className="font-extrabold text-emerald-600">رایگان</span>
            </div>
            <div className="flex items-center justify-between">
              <span>مالیات ({toPersianDigits(2)}٪)</span>
              <span className="font-bold text-emerald-950">
                {formatPrice(tax)} {currency}
              </span>
            </div>
            <div className="flex items-center justify-between text-base sm:text-lg font-black text-emerald-950 pt-3 border-t border-stone-200/70">
              <span>مبلغ نهایی</span>
              <span>
                {formatPrice(total)}{" "}
                <span className="text-xs font-bold text-emerald-700">
                  {currency}
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={placeOrder}
            className="w-full py-3.5 mt-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-600/25 transition active:scale-[0.98] cursor-pointer"
          >
            {isSubmitting ? "در حال ثبت سفارش..." : "ثبت نهایی سفارش"}
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Cart;