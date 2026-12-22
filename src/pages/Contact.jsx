import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const DESIGNER = {
  name: "Paniz Arab",
  email: "Paniz7502@gmail.com",
  studentId: "40212126021",
  role: "طراح و توسعه‌دهنده سامانه آسانوشاپ",
};

const Contact = () => {
  const { navigate } = useAppContext();
  const [copiedField, setCopiedField] = useState("");
  const copyTimerRef = useRef(null);
  const yearFa = toPersianDigits(new Date().getFullYear());

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (text, key, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      toast.success(`${label} کپی شد`);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedField(""), 1800);
    } catch {
      toast.error("امکان کپی کردن وجود نداشت");
    }
  };

  return (
    <section
      dir="rtl"
      className="relative my-16 md:my-24 px-4 sm:px-6 lg:px-10"
    >
      {/* هاله‌های نوری بسیار محو در پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/4 w-72 h-72 rounded-full bg-emerald-500/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/4 w-72 h-72 rounded-full bg-amber-400/[0.07] blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto">
        {/* تیتر بالا: خلوت، مدرن و مجله‌ای */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-emerald-950/15">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1.5px] w-6 rounded-full bg-amber-600/70" />
              <p className="text-xs font-extrabold tracking-[0.18em] text-amber-800">
                ارتباط و معرفی
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-emerald-950 tracking-tight leading-none">
              تماس با ما
            </h1>
          </div>

          <p className="text-sm text-stone-500 max-w-xs leading-7">
            مشخصات طراح و توسعه‌دهنده سامانه هوشمند خرید صوتی آسانوشاپ
          </p>
        </div>

        {/* بدنه اصلی: چیدمان ادیتوریال بدون شلوغی */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 py-12 border-b border-emerald-950/10 items-start">
          {/* ستون راست: امضای طراح */}
          <div className="md:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-[#FFFDF7] flex items-center justify-center text-lg font-black tracking-widest ring-4 ring-amber-500/15 shadow-sm">
                PA
              </div>
              <div>
                <h2
                  dir="ltr"
                  className="text-2xl font-black text-emerald-950 tracking-tight text-right"
                >
                  {DESIGNER.name}
                </h2>
                <p className="text-xs font-bold text-stone-500 mt-1">
                  {DESIGNER.role}
                </p>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-8">
              آسانوشاپ با هدف ساده‌سازی خرید روزانه برای سالمندان و خانواده‌ها
              طراحی شده است؛ تا با یک لمس و گفت‌وگوی ساده، خرید با آرامش انجام
              شود.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-emerald-900 bg-emerald-950/[0.04] border border-emerald-950/10 px-3.5 py-1 rounded-full">
                طراحی رابط کاربری
              </span>
              <span className="text-[11px] font-bold text-amber-900 bg-amber-500/[0.08] border border-amber-600/20 px-3.5 py-1 rounded-full">
                سفارش صوتی فارسی
              </span>
            </div>
          </div>

          {/* ستون چپ: جدول خطوط ظریف اطلاعات */}
          <div className="md:col-span-7 divide-y divide-emerald-950/10 border-t border-b border-emerald-950/10">
            {/* ردیف ایمیل */}
            <div className="py-5 px-3 -mx-3 rounded-2xl hover:bg-emerald-950/[0.025] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-stone-400 mb-1">
                  پست الکترونیک
                </p>
                <a
                  href={`mailto:${DESIGNER.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-black text-emerald-950 group-hover:text-emerald-700 transition tracking-tight"
                >
                  <span className="truncate">{DESIGNER.email}</span>
                  <span
                    aria-hidden="true"
                    className="text-xs text-amber-700 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                  >
                    ↗
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(DESIGNER.email, "email", "ایمیل")}
                className={`self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-extrabold px-4 py-2 rounded-full border transition-all cursor-pointer shrink-0 ${
                  copiedField === "email"
                    ? "bg-emerald-950 text-[#FFFDF7] border-emerald-950"
                    : "text-emerald-950 border-emerald-950/15 hover:border-emerald-950/45 hover:bg-white/80"
                }`}
              >
                <span>{copiedField === "email" ? "کپی شد ✓" : "کپی ایمیل"}</span>
              </button>
            </div>

            {/* ردیف شماره دانشجویی */}
            <div className="py-5 px-3 -mx-3 rounded-2xl hover:bg-emerald-950/[0.025] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
              <div>
                <p className="text-[11px] font-bold text-stone-400 mb-1">
                  شماره دانشجویی
                </p>
                <p className="text-lg sm:text-xl font-black text-emerald-950 tabular-nums tracking-[0.06em]">
                  {toPersianDigits(DESIGNER.studentId)}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    DESIGNER.studentId,
                    "studentId",
                    "شماره دانشجویی"
                  )
                }
                className={`self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-extrabold px-4 py-2 rounded-full border transition-all cursor-pointer shrink-0 ${
                  copiedField === "studentId"
                    ? "bg-emerald-950 text-[#FFFDF7] border-emerald-950"
                    : "text-emerald-950 border-emerald-950/15 hover:border-emerald-950/45 hover:bg-white/80"
                }`}
              >
                <span>
                  {copiedField === "studentId" ? "کپی شد ✓" : "کپی شماره"}
                </span>
              </button>
            </div>

            {/* ردیف پروژه */}
            <div className="py-5 px-3 -mx-3 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold text-stone-400 mb-1">
                  پروژه
                </p>
                <p className="text-base sm:text-lg font-extrabold text-emerald-950">
                  آسانوشاپ — فروشگاه هوشمند مواد غذایی
                </p>
              </div>
              <span className="self-start sm:self-center text-xs font-extrabold text-amber-900 bg-amber-500/10 border border-amber-600/20 px-3 py-1 rounded-full shrink-0">
                نسخه {toPersianDigits("۱۴۰۵")}
              </span>
            </div>
          </div>
        </div>

        {/* نوار پایانی با دکمه‌های ظریف */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <button
              type="button"
              onClick={() => navigate("/voice-order")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-emerald-950 hover:bg-emerald-900 text-[#FFFDF7] text-sm font-extrabold shadow-sm transition active:scale-[0.98] cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-amber-300" />
              <span>تجربه سفارش با صدا</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-7 py-3.5 rounded-full border border-emerald-950/15 hover:border-emerald-950/40 hover:bg-emerald-950/[0.03] text-emerald-950 text-sm font-extrabold transition cursor-pointer"
            >
              بازگشت به خانه
            </button>
          </div>

          <p className="text-xs text-stone-400 font-medium">
            © {yearFa} آسانوشاپ
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
