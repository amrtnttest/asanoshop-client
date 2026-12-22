import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

const STEPS = [
  {
    id: "01",
    faNum: "۰۱",
    tag: "شروع سریع",
    title: "دکمه «سفارش با صدا» را بزنید",
    shortDesc: "بدون تایپ و جستجو، میکروفون را روشن کنید.",
    previewTitle: "آماده شنیدن صدای شما",
    previewText: "فقط یک لمس ساده کافی است تا سیستم فعال شود.",
    badge: "لمس تک‌مرحله‌ای",
  },
  {
    id: "02",
    faNum: "۰۲",
    tag: "گفت‌وگوی ساده",
    title: "نام کالاها را ساده بگویید",
    shortDesc: "مثل حرف زدن با یک فروشنده آشنا و صبور.",
    previewTitle: "«دو تا شیر و یک نان»",
    previewText: "مقادیر و مترادف‌ها به‌صورت خودکار تشخیص داده می‌شوند.",
    badge: "درک زبان فارسی",
  },
  {
    id: "03",
    faNum: "۰۳",
    tag: "تحویل مطمئن",
    title: "تایید کنید و درب منزل بگیرید",
    shortDesc: "سفارش را ببینید، تایید کنید و در محل بپردازید.",
    previewTitle: "سبد آماده ارسال است",
    previewText: "ارسال سریع همراه با پشتیبانی تلفنی در صورت نیاز.",
    badge: "پرداخت در محل",
  },
];

const WAVE_BARS = [28, 52, 76, 44, 92, 64, 38, 84, 58, 72, 42, 60];
const STEP_DURATION_MS = 3500;

const VoiceOrderGuide = () => {
  const { navigate } = useAppContext();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [pauseUntil, setPauseUntil] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntil) return;
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [autoPlay, pauseUntil]);

  const handleSelectStep = (idx) => {
    setActiveIndex(idx);
    // پس از کلیک دستی، ۷ ثانیه مکث تا کاربر فرصت خواندن داشته باشد
    setPauseUntil(Date.now() + 7000);
  };

  const activeStep = STEPS[activeIndex];

  return (
    <section dir="rtl" className="my-16 md:my-24 px-4 sm:px-6 lg:px-0">
      <div
        className="relative overflow-hidden rounded-[2.25rem] md:rounded-[3rem]
          bg-gradient-to-br from-[#FFFDF7] via-white to-emerald-50/70
          border border-emerald-900/10
          shadow-[0_24px_60px_-24px_rgba(6,78,59,0.14)]
          p-6 sm:p-10 lg:p-14"
      >
        {/* نورپردازی بسیار لطیف و هم‌رنگ سایت */}
        <div className="pointer-events-none absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-emerald-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 left-10 w-80 h-80 rounded-full bg-amber-200/30 blur-[100px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ═══════ ستون راست: عنوان + ۳ قدم در چرخش خودکار ═══════ */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-extrabold">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>تجربه خرید بدون پیچیدگی</span>
                </div>

                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200/80 hover:border-emerald-300 text-stone-600 hover:text-emerald-900 text-xs font-bold transition cursor-pointer"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      autoPlay ? "bg-emerald-500 animate-ping" : "bg-stone-400"
                    }`}
                  />
                  <span>{autoPlay ? "نمایش خودکار" : "مکث شده (ادامه)"}</span>
                </button>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-black text-emerald-950 leading-[1.3] tracking-tight">
                سفارش صوتی در{" "}
                <span className="text-emerald-700">۳ قدمِ کاملاً ساده</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-stone-600 max-w-xl leading-7">
                مراحل به‌صورت خودکار مرور می‌شوند؛ در صورت نیاز می‌توانید روی هر
                مرحله هم بزنید.
              </p>
            </div>

            <div className="space-y-3">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`w-full text-right rounded-3xl p-4 sm:p-5 transition-all duration-500 cursor-pointer flex items-start sm:items-center gap-4 border ${
                      isActive
                        ? "bg-white text-emerald-950 border-emerald-400 shadow-[0_14px_35px_-16px_rgba(5,150,105,0.22)] scale-[1.01]"
                        : "bg-white/60 hover:bg-white text-emerald-950 border-stone-200/70"
                    }`}
                  >
                    <span
                      className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-base font-black transition-all duration-500 ${
                        isActive
                          ? "bg-emerald-700 text-[#FFFDF7] shadow-sm shadow-emerald-700/25"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
                      }`}
                    >
                      {step.faNum}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-amber-100 text-amber-900 border border-amber-200/80"
                              : "bg-stone-100 text-stone-600"
                          }`}
                        >
                          {step.tag}
                        </span>
                        {isActive && autoPlay && (
                          <span className="text-[11px] font-bold text-emerald-700">
                            در حال نمایش
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-black leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-6">
                        {step.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ═══════ ستون چپ: ویجت روشن پیش‌نمایش زنده + CTA ═══════ */}
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] bg-white border border-emerald-900/10 p-6 sm:p-8 flex flex-col justify-between min-h-[360px] shadow-[0_18px_45px_-20px_rgba(6,78,59,0.12)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-amber-900 bg-amber-50 border border-amber-200/80 px-3 py-1 rounded-full">
                  {activeStep.badge}
                </span>
                <span className="text-xs font-black text-emerald-800/70">
                  مرحله {activeStep.faNum} از ۰۳
                </span>
              </div>

              {/* موج صوتی همگام با مرحله فعال */}
              <div className="my-8 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-[#FFFDF7] border border-emerald-200/60 p-5 text-center">
                <div className="h-14 flex items-center justify-center gap-1.5 mb-4">
                  {WAVE_BARS.map((height, i) => {
                    const computedHeight =
                      activeIndex === 1
                        ? height
                        : Math.max(
                            22,
                            ((height + activeIndex * 23 + i * 7) % 85) + 15
                          );

                    return (
                      <span
                        key={i}
                        className={`w-1.5 rounded-full bg-gradient-to-t from-emerald-600 to-amber-400 transition-all duration-500 ${
                          autoPlay && activeIndex === 1 ? "animate-pulse" : ""
                        }`}
                        style={{ height: `${computedHeight}%` }}
                      />
                    );
                  })}
                </div>

                <p className="text-lg sm:text-xl font-black text-emerald-950 transition-all duration-300">
                  {activeStep.previewTitle}
                </p>
                <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-6">
                  {activeStep.previewText}
                </p>
              </div>

              {/* نوار پیشرفت ۳ قسمتی + دکمه */}
              <div className="space-y-5">
                <div className="grid grid-cols-3 gap-2">
                  {STEPS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`مرحله ${s.faNum}`}
                      onClick={() => handleSelectStep(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? "bg-emerald-600"
                          : idx < activeIndex
                          ? "bg-emerald-300"
                          : "bg-stone-200 hover:bg-emerald-200"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigate("/voice-order");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-l from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-[#FFFDF7] border border-amber-300/40 text-sm sm:text-base font-black shadow-lg shadow-emerald-900/15 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>شروع سفارش با صدا</span>
                  <span aria-hidden="true">←</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceOrderGuide;
