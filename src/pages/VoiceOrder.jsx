import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import VoiceButton from "../components/VoiceButton";
import { resolveImage } from "../assets/assets";
import toast from "react-hot-toast";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const formatPrice = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return "۰";
  }
  return toPersianDigits(Number(amount).toLocaleString("en-US"));
};

export default function VoiceOrder() {
  const {
    user,
    addToCart,
    getCartCount,
    getCartAmount,
    currency,
    navigate,
    setShowUserLogin,
  } = useAppContext();

  const [lastResult, setLastResult] = useState(null);

  if (!user) {
    return (
      <section dir="rtl" className="min-h-[65vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center rounded-[2.5rem] bg-[#FFFDF7] border border-emerald-950/10 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.14)] p-8 sm:p-10">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-5">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-black text-emerald-950 mb-2">
            ورود به حساب کاربری
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-7 mb-7">
            برای ثبت سفارش با صدا، ابتدا وارد حساب خود شوید تا محصولات مستقیم به سبدتان اضافه شوند.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setShowUserLogin?.(true)}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-extrabold shadow-md shadow-emerald-900/15 transition cursor-pointer"
            >
              ورود به حساب
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 py-3.5 px-5 rounded-2xl bg-white hover:bg-stone-50 text-emerald-950 border border-stone-200 text-sm sm:text-base font-bold transition cursor-pointer"
            >
              صفحه اصلی
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleVoiceResult = (data) => {
    setLastResult(data);

    const matched = Array.isArray(data?.matchedItems) ? data.matchedItems : [];
    if (matched.length > 0) {
      matched.forEach((item) => {
        const count = Math.max(1, Math.round(Number(item.quantity) || 1));
        addToCart(item.productId, count, true); // silent = true
      });
      toast.success(`${toPersianDigits(matched.length)} محصول به سبد اضافه شد`);
    }

    const unmatched = Array.isArray(data?.unmatchedSegments)
      ? data.unmatchedSegments
      : [];
    if (unmatched.length > 0) {
      toast.error(`این موارد شناسایی نشد: ${unmatched.join("، ")}`);
    }
  };

  const cartCount = Number(getCartCount() || 0);
  const cartAmount = Number(getCartAmount() || 0);
  const matchedItems = Array.isArray(lastResult?.matchedItems)
    ? lastResult.matchedItems
    : [];

  return (
    <section dir="rtl" className="min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-10">
      <div className="max-w-4xl mx-auto">
        {/* هدر صفحه */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200/80 mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            خرید ساده برای خانواده‌ها
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-emerald-950 tracking-tight">
            سفارش با صدا
          </h1>

          <p className="mt-3 text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-8">
            دکمه را لمس کنید و نام کالاها و تعدادشان را ساده بگویید؛ مثلاً:
            <span className="font-extrabold text-emerald-900">
              {" "}«دو تا نان سنگک و یک شیر»
            </span>
          </p>

          {/* مثال‌های سریع */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            {[
              "سه عدد ماست و دو نان",
              "یک بسته برنج و پنج تخم‌مرغ",
              "دو شیر کم‌چرب",
            ].map((sample) => (
              <span
                key={sample}
                className="text-xs font-bold text-stone-600 bg-[#FFFDF7] border border-stone-200/80 px-3.5 py-1.5 rounded-full"
              >
                «{sample}»
              </span>
            ))}
          </div>
        </div>

        {/* دکمه اصلی سفارش صوتی */}
        <div className="my-8">
          <VoiceButton onResult={handleVoiceResult} />
        </div>

        {/* محصولات شناسایی‌شده در آخرین دستور */}
        {matchedItems.length > 0 && (
          <div className="rounded-[2rem] bg-gradient-to-br from-emerald-50/80 via-[#FFFDF7] to-white border border-emerald-200/80 shadow-[0_14px_35px_-18px_rgba(6,78,59,0.16)] p-5 sm:p-7 mt-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </span>
                <h2 className="text-lg sm:text-xl font-black text-emerald-950">
                  محصولات شناسایی‌شده
                </h2>
              </div>
              <span className="text-xs font-extrabold text-emerald-800 bg-white border border-emerald-200 px-3 py-1 rounded-full">
                {toPersianDigits(matchedItems.length)} مورد اضافه شد
              </span>
            </div>

            <div className="space-y-3">
              {matchedItems.map((item, idx) => {
                const qty = item.quantity || 1;
                const lineTotal = Number(item.offerPrice || 0) * Number(qty);

                return (
                  <div
                    key={item.productId || idx}
                    className="flex items-center justify-between gap-4 bg-white rounded-2xl p-3.5 sm:p-4 border border-stone-200/70"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#FFFDF7] border border-stone-200/60 overflow-hidden shrink-0">
                        <img
                          src={resolveImage(item.image)}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-base font-extrabold text-emerald-950 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                          تعداد:{" "}
                          <strong className="text-emerald-900">
                            {toPersianDigits(qty)}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base font-black text-emerald-800 shrink-0">
                      {formatPrice(lineTotal)}{" "}
                      <span className="text-xs font-bold text-stone-500">
                        {currency}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* کارت خلاصه سبد خرید */}
        <div className="rounded-[2rem] bg-white border border-stone-200/80 shadow-[0_14px_35px_-18px_rgba(6,78,59,0.12)] p-5 sm:p-7 mt-8">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-stone-100">
            <h2 className="text-lg sm:text-xl font-black text-emerald-950">
              سبد خرید شما
            </h2>
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200/70 px-3.5 py-1 rounded-full text-xs sm:text-sm font-extrabold">
              {toPersianDigits(cartCount)} قلم
            </span>
          </div>

          {cartCount === 0 ? (
            <p className="text-stone-500 text-center py-6 text-sm sm:text-base">
              سبد خرید شما در حال حاضر خالی است.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-right">
                <p className="text-xs text-stone-400">مبلغ کل سبد خرید</p>
                <p className="text-xl sm:text-2xl font-black text-emerald-950 mt-0.5">
                  {formatPrice(cartAmount)}{" "}
                  <span className="text-sm font-bold text-emerald-700">
                    {currency}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-l from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-[#FFFDF7] border border-amber-300/40 text-sm sm:text-base font-black shadow-md shadow-emerald-900/15 transition cursor-pointer"
              >
                مشاهده سبد و ثبت سفارش
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}