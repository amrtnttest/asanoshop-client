import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const formatDateFa = (date) =>
  toPersianDigits(
    new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date)
  );

const formatClockFa = (date) =>
  toPersianDigits(
    new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date)
  );

function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const profileRef = useRef(null);

  const { pathname } = useLocation();
  const { user, setUser, setShowUserLogin, navigate, getCartCount, axios } =
    useAppContext();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        setProfileOpen(false);
        setMobileOpen(false);
        navigate("/");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const cartCount = Number(getCartCount() || 0);
  const isVoiceActive = pathname.startsWith("/voice-order");

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 bg-[#FFFDF7]/92 backdrop-blur-xl border-b border-emerald-950/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* راست: لوگو + تاریخ و ساعت */}
        <div className="flex items-center gap-4 shrink-0">
          <a href="/" className="flex items-center group focus:outline-none">
            <img
              src={assets.logo}
              alt="آسانوشاپ"
              className="w-28 sm:w-36 object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          <div className="hidden xl:flex flex-col justify-center pr-4 border-r border-stone-200/80 leading-tight select-none">
            <span className="text-[11px] font-semibold text-stone-500">
              {formatDateFa(now)}
            </span>
            <span className="text-xs font-black text-emerald-950 tabular-nums mt-0.5">
              ساعت {formatClockFa(now)}
            </span>
          </div>
        </div>

        {/* وسط: لینک‌ها + سفارش با صدا */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-emerald-950/[0.03] p-1.5 rounded-2xl border border-emerald-950/10">
          <a
            href="/"
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              pathname === "/"
                ? "bg-white text-emerald-950 shadow-sm border border-emerald-900/10"
                : "text-stone-600 hover:text-emerald-900 hover:bg-white/60"
            }`}
          >
            خانه
          </a>

          <a
            href="/products"
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              pathname.startsWith("/products")
                ? "bg-white text-emerald-950 shadow-sm border border-emerald-900/10"
                : "text-stone-600 hover:text-emerald-900 hover:bg-white/60"
            }`}
          >
            محصولات
          </a>

          <a
            href="/contact"
            className="px-4 py-2.5 rounded-xl text-sm font-bold text-stone-600 hover:text-emerald-900 hover:bg-white/60 transition-all"
          >
            تماس با ما
          </a>

          <a
            href="/voice-order"
            className={`mr-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm sm:text-[15px] font-black transition-all ${
              isVoiceActive
                ? "bg-emerald-700 text-[#FFFDF7] shadow-md shadow-emerald-900/20"
                : "bg-gradient-to-l from-emerald-800 to-emerald-700 text-[#FFFDF7] border border-amber-300/50 hover:from-emerald-900 hover:to-emerald-800 shadow-sm"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-300" />
            <span>سفارش با صدا</span>
          </a>
        </nav>

        {/* چپ: سبد خرید + حساب کاربری */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="/cart"
            aria-label="سبد خرید"
            className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl
              bg-white border border-stone-200/80 hover:border-emerald-400 hover:bg-emerald-50/40 transition"
          >
            <img src={assets.cart_icon} alt="سبد خرید" className="w-5 h-5" />
            {cartCount > 0 && (
              <span
                className="absolute -top-1.5 -start-1.5 min-w-5 h-5 px-1 rounded-full
                  bg-emerald-600 text-white text-[11px] font-black
                  flex items-center justify-center ring-2 ring-[#FFFDF7]"
              >
                {toPersianDigits(cartCount)}
              </span>
            )}
          </a>

          {!user ? (
            <button
              type="button"
              onClick={() => setShowUserLogin(true)}
              className="h-11 sm:h-12 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800
                text-white text-sm font-extrabold transition cursor-pointer"
            >
              ورود
            </button>
          ) : (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="h-11 sm:h-12 px-4 rounded-2xl bg-white border border-stone-200/90
                  hover:border-emerald-400 text-emerald-950 flex items-center gap-2.5
                  text-sm font-extrabold transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4 text-emerald-700 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
                <span className="whitespace-nowrap">{user.name}</span>
                <svg
                  className={`w-4 h-4 text-stone-400 transition-transform ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-white border border-stone-200/90 shadow-xl p-1.5 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/my-orders");
                    }}
                    className="w-full text-right px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-950 hover:bg-emerald-50 transition cursor-pointer"
                  >
                    سفارش‌های من
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full text-right px-4 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  >
                    خروج از حساب
                  </button>
                </div>
              )}
            </div>
          )}

          {/* دکمه منوی موبایل */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="منو"
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-2xl
              bg-white border border-stone-200/80 text-emerald-950 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* منوی موبایل */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200/70 px-4 py-4 space-y-2.5">
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#FFFDF7] border border-stone-200/70 text-xs">
            <span className="font-bold text-stone-600">
              {formatDateFa(now)}
            </span>
            <span className="font-black text-emerald-950 tabular-nums">
              {formatClockFa(now)}
            </span>
          </div>

          <a
            href="/voice-order"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-2xl bg-gradient-to-l from-emerald-800 to-emerald-700 text-[#FFFDF7] border border-amber-300/50 text-base font-black"
          >
            <span className="w-2 h-2 rounded-full bg-amber-300" />
            <span>سفارش با صدا</span>
          </a>

          <a
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-2xl text-sm font-bold text-emerald-950 hover:bg-emerald-50"
          >
            خانه
          </a>
          <a
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-2xl text-sm font-bold text-emerald-950 hover:bg-emerald-50"
          >
            محصولات
          </a>
          <a
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-2xl text-sm font-bold text-emerald-950 hover:bg-emerald-50"
          >
            تماس با ما
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;