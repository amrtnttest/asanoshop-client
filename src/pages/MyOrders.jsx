import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import { resolveImage } from "../assets/assets.js";
import toast from "react-hot-toast";

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const formatPrice = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return "";
  }
  return toPersianDigits(Number(amount).toLocaleString("en-US"));
};

const RANGES = [
  { key: "daily", label: "روزانه", subtitle: "خریدهای امروز" },
  { key: "weekly", label: "هفتگی", subtitle: "از شنبه تا امروز" },
  { key: "monthly", label: "ماهانه", subtitle: "از ابتدای ماه" },
];

// شروع بازه (هماهنگ با بک‌اند؛ هفته از شنبه)
const getRangeStart = (rangeKey) => {
  const now = new Date();
  if (rangeKey === "daily") {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  if (rangeKey === "weekly") {
    const diffFromSaturday = (now.getDay() + 1) % 7;
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - diffFromSaturday
    );
  }
  return new Date(now.getFullYear(), now.getMonth(), 1);
};

// استخراج ایمن تصویر محصول برای شکل‌های مختلف پاسخ API
const extractProductImage = (product) => {
  if (!product || typeof product !== "object") return "";
  const rawList = product.image ?? product.images ?? product.img;
  const first = Array.isArray(rawList) ? rawList[0] : rawList;

  if (!first) return "";
  if (typeof first === "string") {
    return resolveImage(first) || first;
  }
  if (typeof first === "object") {
    const url = first.url || first.secure_url || first.path || "";
    return url ? resolveImage(url) || url : "";
  }
  return "";
};

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState("daily");
  const [settling, setSettling] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const { currency, axios, user, navigate } = useAppContext();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/order/user");
      if (data.success) {
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    setConfirmOpen(false);
  }, [range]);

  const activeRange = RANGES.find((r) => r.key === range) || RANGES[0];
  const startDate = getRangeStart(range);

  const filteredOrders = orders.filter((o) => {
    if (!o.createdAt) return false;
    return new Date(o.createdAt) >= startDate;
  });

  const totalAmount = filteredOrders.reduce(
    (sum, o) => sum + Number(o.amount || 0),
    0
  );
  const unpaidOrders = filteredOrders.filter((o) => !o.isPaid);
  const unpaidAmount = unpaidOrders.reduce(
    (sum, o) => sum + Number(o.amount || 0),
    0
  );
  const paidAmount = Math.max(0, totalAmount - unpaidAmount);
  const allPaid = filteredOrders.length > 0 && unpaidOrders.length === 0;
  const paidRatio =
    totalAmount > 0 ? Math.round((paidAmount / totalAmount) * 100) : 0;

  const executeSettle = async () => {
    if (filteredOrders.length === 0 || allPaid) return;

    setSettling(true);
    try {
      const { data } = await axios.post("/api/order/settle", { range });
      if (data.success) {
        toast.success("فاکتورهای این دوره با موفقیت تسویه شدند");
        setConfirmOpen(false);
        await fetchOrders();
      } else {
        toast.error(data.message || "خطا در تسویه");
      }
    } catch {
      toast.error("خطا در ارتباط با سرور");
    } finally {
      setSettling(false);
    }
  };

  // خلاصه کالاها با کلید امن و تصویر شاخص
  const productSummary = {};
  filteredOrders.forEach((o) => {
    o.items?.forEach((item) => {
      const p = item.product && typeof item.product === "object" ? item.product : {};
      const key = p._id || item.productId || p.name || "unknown";
      const qty = Number(item.quantity || 1);
      const unit = Number(p.offerPrice ?? p.price ?? 0);
      const resolvedImage = extractProductImage(p);

      if (!productSummary[key]) {
        productSummary[key] = {
          name: p.name || "محصول",
          image: resolvedImage,
          qty: 0,
          total: 0,
        };
      } else if (!productSummary[key].image && resolvedImage) {
        productSummary[key].image = resolvedImage;
      }
      productSummary[key].qty += qty;
      productSummary[key].total += unit * qty;
    });
  });

  const summaryRows = Object.entries(productSummary);

  return (
    <section
      dir="rtl"
      className="relative max-w-6xl mx-auto mt-10 md:mt-14 pb-24 px-4 sm:px-6 lg:px-8"
    >
      {/* هاله‌های لطیف هم‌رنگ آسانوشاپ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-1/4 w-80 h-80 rounded-full bg-emerald-300/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 left-10 w-72 h-72 rounded-full bg-amber-300/15 blur-[110px]"
      />

      {/* هدر مدرن + سوییچر بازه */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-extrabold mb-3">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>دفترچه حساب و تسویه</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-emerald-950 tracking-tight leading-tight">
            صورت‌حساب{" "}
            <span className="text-emerald-700">{activeRange.label}</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1.5">
            {activeRange.subtitle} — بدون پیچیدگی و بدون کدهای اضافه
          </p>
        </div>

        <div
          role="tablist"
          aria-label="بازه صورت‌حساب"
          className="grid grid-cols-3 gap-1.5 bg-[#FFFDF7] p-1.5 rounded-[1.35rem] border border-emerald-950/10 shadow-2xs w-full sm:w-auto"
        >
          {RANGES.map((r) => {
            const active = range === r.key;
            return (
              <button
                key={r.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRange(r.key)}
                className={`px-5 sm:px-6 py-2.5 rounded-2xl text-sm font-black transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-l from-emerald-800 to-emerald-700 text-[#FFFDF7] shadow-md shadow-emerald-900/15"
                    : "text-emerald-950/70 hover:bg-emerald-50/80"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 animate-pulse">
          <div className="lg:col-span-7 h-96 rounded-[2.25rem] bg-[#FFFDF7] border border-emerald-950/10" />
          <div className="lg:col-span-5 h-80 rounded-[2.25rem] bg-[#FFFDF7] border border-emerald-950/10" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="relative z-10 max-w-xl mx-auto text-center rounded-[2.5rem] bg-gradient-to-b from-[#FFFDF7] to-white border border-emerald-950/10 p-10 sm:p-14 shadow-[0_24px_60px_-30px_rgba(6,78,59,0.16)]">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 flex items-center justify-center mb-5">
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-emerald-950">
            در دوره {activeRange.label} خریدی ثبت نشده
          </h2>
          <p className="text-sm text-stone-500 mt-2.5 leading-7 max-w-sm mx-auto">
            هر زمان با صدا یا از فروشگاه خرید کنید، فاکتور این بازه به‌صورت خودکار
            اینجا ساخته می‌شود.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/voice-order")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-l from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-[#FFFDF7] border border-amber-300/40 text-sm font-black shadow-lg shadow-emerald-900/15 transition cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-amber-300" />
              <span>سفارش با صدا</span>
            </button>
            <button
              type="button"
              onClick={() => {
                navigate("/products");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-emerald-50/60 text-emerald-950 border border-emerald-950/15 text-sm font-extrabold transition cursor-pointer"
            >
              مشاهده محصولات
            </button>
          </div>
        </div>
      ) : (
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* ═══════ ستون اصلی: رسید کالاها و سوابق ═══════ */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[2.25rem] bg-white border border-emerald-950/10 shadow-[0_20px_50px_-30px_rgba(6,78,59,0.14)] overflow-hidden">
              {/* نوار بالای رسید */}
              <div className="px-6 sm:px-8 py-5 bg-gradient-to-l from-emerald-50/80 via-[#FFFDF7] to-white border-b border-dashed border-emerald-950/15 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-stone-400">
                    اقلام خریداری‌شده
                  </p>
                  <p className="text-lg sm:text-xl font-black text-emerald-950 mt-0.5 tabular-nums">
                    {toPersianDigits(summaryRows.length)} قلم در{" "}
                    {toPersianDigits(filteredOrders.length)} سفارش
                  </p>
                </div>
                <span
                  className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full border ${
                    allPaid
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
                      : "bg-amber-50 text-amber-900 border-amber-200/80"
                  }`}
                >
                  {allPaid ? "تسویه‌شده" : "در انتظار تسویه"}
                </span>
              </div>

              {/* جدول تمیز کالاها */}
              <div className="p-5 sm:p-7 divide-y divide-stone-100">
                {summaryRows.length === 0 ? (
                  <p className="text-stone-500 text-center py-8 text-sm">
                    کالایی در این بازه ثبت نشده است
                  </p>
                ) : (
                  summaryRows.map(([key, row]) => {
                    const showImg = Boolean(row.image) && !brokenImages[key];
                    return (
                      <div
                        key={key}
                        className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 group"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {showImg ? (
                            <img
                              src={row.image}
                              alt={row.name}
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [key]: true,
                                }))
                              }
                              className="w-12 h-12 rounded-2xl object-cover bg-[#FFFDF7] border border-stone-200/70 shrink-0 group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <span className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/70 shrink-0 flex items-center justify-center text-xs font-black text-emerald-800">
                              {row.name.slice(0, 2)}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="font-black text-emerald-950 text-sm sm:text-base truncate">
                              {row.name}
                            </p>
                            <span className="inline-block mt-1 text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full tabular-nums">
                              {toPersianDigits(row.qty)} عدد
                            </span>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base font-black text-emerald-950 tabular-nums shrink-0">
                          {formatPrice(row.total)}{" "}
                          <span className="text-xs font-bold text-stone-400">
                            {currency}
                          </span>
                        </p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* سوابق کوتاه خرید */}
            <div className="rounded-[2rem] bg-[#FFFDF7] border border-emerald-950/10 p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between px-1 mb-1">
                <h2 className="text-sm font-black text-emerald-950">
                  تاریخچه خریدهای این بازه
                </h2>
                <span className="text-xs font-bold text-stone-400 tabular-nums">
                  {toPersianDigits(filteredOrders.length)} مورد
                </span>
              </div>

              {filteredOrders.map((order, idx) => {
                const formattedDate = order.createdAt
                  ? toPersianDigits(
                      new Date(order.createdAt).toLocaleDateString("fa-IR")
                    )
                  : "—";
                const itemsCount =
                  order.items?.reduce((acc, i) => acc + (i.quantity || 1), 0) ||
                  0;

                return (
                  <div
                    key={order._id || idx}
                    className="rounded-2xl bg-white border border-stone-200/75 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 text-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-600/70" />
                      <span className="font-extrabold text-emerald-950 tabular-nums">
                        {formattedDate}
                      </span>
                      <span className="text-xs text-stone-400 tabular-nums">
                        ({toPersianDigits(itemsCount)} قلم)
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          order.isPaid
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
                            : "bg-amber-50 text-amber-900 border-amber-200/80"
                        }`}
                      >
                        {order.isPaid ? "تسویه‌شده" : "تسویه‌نشده"}
                      </span>
                      <span className="text-sm font-black text-emerald-950 tabular-nums">
                        {formatPrice(order.amount)} {currency}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ═══════ ستون تسویه چسبنده (Sticky Summary) ═══════ */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[2.25rem] bg-gradient-to-br from-[#FFFDF7] via-white to-emerald-50/70 border border-emerald-950/10 shadow-[0_24px_65px_-28px_rgba(6,78,59,0.2)] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-amber-800">
                    خلاصه تسویه
                  </p>
                  <h2 className="text-xl font-black text-emerald-950 mt-0.5">
                    صورت‌حساب {activeRange.label}
                  </h2>
                </div>
                <span className="text-xs font-black text-emerald-900 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full tabular-nums">
                  {toPersianDigits(paidRatio)}٪ پرداخت
                </span>
              </div>

              {/* نوار پیشرفت پرداخت */}
              <div className="h-2.5 rounded-full bg-stone-200/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-emerald-700 to-emerald-500 transition-all duration-500"
                  style={{ width: `${paidRatio}%` }}
                />
              </div>

              {/* ارقام کلیدی */}
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-white border border-stone-200/75 px-4 py-3.5 text-sm">
                  <span className="text-stone-500 font-bold">
                    جمع کل خریدهای دوره
                  </span>
                  <span className="font-black text-emerald-950 tabular-nums">
                    {formatPrice(totalAmount)} {currency}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-white border border-stone-200/75 px-4 py-3.5 text-sm">
                  <span className="text-stone-500 font-bold">
                    تسویه‌شده تا این لحظه
                  </span>
                  <span className="font-extrabold text-emerald-700 tabular-nums">
                    {formatPrice(paidAmount)} {currency}
                  </span>
                </div>

                <div className="rounded-2xl bg-emerald-950 text-[#FFFDF7] px-5 py-4 flex items-center justify-between border border-amber-300/30">
                  <div>
                    <p className="text-[11px] font-bold text-emerald-200/80">
                      مبلغ قابل تسویه
                    </p>
                    <p className="text-2xl font-black tabular-nums mt-0.5">
                      {formatPrice(unpaidAmount)}{" "}
                      <span className="text-xs font-bold text-amber-300">
                        {currency}
                      </span>
                    </p>
                  </div>
                  <span className="w-3 h-3 rounded-full bg-amber-300" />
                </div>
              </div>

              {/* اقدام تسویه */}
              {confirmOpen && !allPaid ? (
                <div className="rounded-2xl bg-amber-50 border border-amber-300/80 p-4 space-y-3.5">
                  <p className="text-sm font-extrabold text-emerald-950 leading-6">
                    مبلغ{" "}
                    <span className="tabular-nums text-emerald-800">
                      {formatPrice(unpaidAmount)} {currency}
                    </span>{" "}
                    برای دوره {activeRange.label} تسویه شود؟
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={settling}
                      onClick={executeSettle}
                      className="py-3 rounded-xl bg-emerald-950 hover:bg-emerald-900 disabled:opacity-50 text-[#FFFDF7] text-sm font-black transition cursor-pointer"
                    >
                      {settling ? "در حال ثبت..." : "تایید تسویه"}
                    </button>
                    <button
                      type="button"
                      disabled={settling}
                      onClick={() => setConfirmOpen(false)}
                      className="py-3 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 text-sm font-bold transition cursor-pointer"
                    >
                      انصراف
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={settling || allPaid}
                  onClick={() => setConfirmOpen(true)}
                  className={`w-full py-4 px-6 rounded-2xl text-base font-black transition-all ${
                    allPaid
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200/80 cursor-not-allowed"
                      : "bg-gradient-to-l from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-[#FFFDF7] border border-amber-300/40 shadow-lg shadow-emerald-900/20 active:scale-[0.98] cursor-pointer"
                  }`}
                >
                  {allPaid
                    ? "این صورت‌حساب تسویه شده است"
                    : `تسویه حساب (${formatPrice(unpaidAmount)} ${currency})`}
                </button>
              )}

              <p className="text-[11px] text-stone-400 text-center leading-6">
                تسویه در این بخش به‌صورت نمادین وضعیت فاکتورهای بازه انتخاب‌شده
                را به‌روز می‌کند.
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default MyOrders;
