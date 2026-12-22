import { assets } from "../assets/assets";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const Footer = () => {
  const yearFa = toPersianDigits(new Date().getFullYear());

  return (
    <footer
      id="footer"
      dir="rtl"
      className="mt-20 border-t border-emerald-950/10 bg-[#FFFDF7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* معرفی کوتاه */}
          <div className="md:col-span-5 space-y-3">
            <img
              src={assets.logo}
              alt="آسانوشاپ"
              className="w-32 sm:w-36 object-contain"
            />
            <p className="text-sm text-stone-500 leading-7 max-w-sm">
              خرید مواد غذایی با صدا، ساده و مطمئن برای سالمندان و خانواده‌ها.
            </p>
          </div>

          {/* لینک‌های اصلی */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-sm font-black text-emerald-950">دسترسی سریع</p>
            <ul className="space-y-2.5 text-sm text-stone-600">
              <li>
                <a href="/" className="hover:text-emerald-700 transition">
                  خانه
                </a>
              </li>
              <li>
                <a href="/products" className="hover:text-emerald-700 transition">
                  محصولات
                </a>
              </li>
              <li>
                <a
                  href="/voice-order"
                  className="font-bold text-emerald-800 hover:text-emerald-950 transition"
                >
                  سفارش با صدا
                </a>
              </li>
              <li>
                <a href="/my-orders" className="hover:text-emerald-700 transition">
                  سفارش‌های من
                </a>
              </li>
            </ul>
          </div>

          {/* تماس ساده */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-sm font-black text-emerald-950">تماس و پشتیبانی</p>
            <div className="space-y-2 text-sm text-stone-600">
              <a
                href="tel:02112345678"
                className="block font-black text-emerald-900 hover:text-emerald-700 tabular-nums transition"
              >
                {toPersianDigits("021-12345678")}
              </a>
              <p className="text-xs text-stone-400">
                همه‌روزه از {toPersianDigits("۸")} تا {toPersianDigits("۲۲")}
              </p>
              <a
                href="mailto:support@asanoshop.ir"
                className="block text-stone-500 hover:text-emerald-700 transition"
              >
                asanoshop.ir
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-400">
          <p>© {yearFa} آسانوشاپ — همه حقوق محفوظ است</p>
          <p>پرداخت در محل</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
