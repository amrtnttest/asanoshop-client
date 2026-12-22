import React from 'react'
import { assets, features } from '../assets/assets.js'

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

function BottomBanner() {
  const starCount = 5

  return (
    <section className='mt-24 md:mt-32 px-4 sm:px-6 lg:px-0' dir='rtl'>
      <div className='relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem]
        bg-gradient-to-br from-[#FFFDF7] via-white to-emerald-50/70
        border border-emerald-900/5 shadow-[0_20px_60px_-15px_rgba(6,78,59,0.08)]'>

        {/* المان‌های نوری نرم پس‌زمینه */}
        <div className='pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-amber-200/35 blur-[80px]' />
        <div className='pointer-events-none absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-emerald-200/40 blur-[80px]' />

        {/* الگوی نقطه‌ای بسیار لطیف در گوشه */}
        <div
          className='pointer-events-none absolute top-0 right-0 w-64 h-64 opacity-[0.15]'
          style={{
            backgroundImage: 'radial-gradient(#059669 1.5px, transparent 1.5px)',
            backgroundSize: '20px 20px'
          }}
        />

        <div className='relative grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10 p-6 sm:p-10 md:p-14 lg:p-16'>

          {/* ═══════ بخش ویژگی‌ها (سمت راست - ۷ ستون) ═══════ */}
          <div className='lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-right'>

            {/* بج بالای تیتر */}
            <div className='inline-flex items-center gap-2 text-emerald-800 text-xs sm:text-sm font-bold
              bg-emerald-50/90 border border-emerald-200/70 px-4 py-1.5 rounded-full mb-5 shadow-sm'>
              <span className='relative flex h-2.5 w-2.5'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
                <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600' />
              </span>
              همراه مطمئن خانواده‌ها
            </div>

            {/* تیتر اصلی */}
            <h2 className='text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-emerald-950 leading-[1.35] tracking-tight'>
              چرا خانواده‌ها{' '}
              <span className='relative inline-block text-emerald-600 whitespace-nowrap'>
                آسانوشاپ
                <svg
                  className='absolute -bottom-2 right-0 w-full h-3 text-amber-400/80 -z-10'
                  viewBox='0 0 200 12'
                  fill='none'
                  preserveAspectRatio='none'
                >
                  <path
                    d='M2 9.5C50 2.5 150 2.5 198 9.5'
                    stroke='currentColor'
                    strokeWidth='5'
                    strokeLinecap='round'
                  />
                </svg>
              </span>{' '}
              رو انتخاب می‌کنن؟
            </h2>

            <p className='text-stone-600 text-base sm:text-lg leading-8 mt-4 mb-9 max-w-xl'>
              خرید آنلاین نباید پیچیده باشه؛ ما همه‌چیز رو طوری طراحی کردیم که برای بزرگ‌ترها ساده، صمیمی و بدون دغدغه باشه.
            </p>

            {/* لیست ویژگی‌ها */}
            <div className='w-full space-y-3.5'>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className='group relative flex items-center gap-4 sm:gap-5 bg-white/90 backdrop-blur-sm
                    rounded-2xl p-4 sm:p-5 border border-stone-200/60
                    shadow-[0_2px_10px_rgba(0,0,0,0.02)]
                    hover:bg-white hover:border-emerald-300/80
                    hover:shadow-[0_12px_30px_-10px_rgba(5,150,105,0.12)]
                    hover:-translate-y-0.5 transition-all duration-300 text-right'
                >
                  {/* آیکون */}
                  <div className='relative shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl
                    bg-gradient-to-br from-emerald-50 to-teal-50/80 border border-emerald-100
                    flex items-center justify-center
                    group-hover:from-emerald-600 group-hover:to-teal-600
                    group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-emerald-600/25
                    transition-all duration-300'>
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className='w-7 h-7 sm:w-8 sm:h-8 transition-all duration-300
                        group-hover:scale-110 group-hover:[filter:brightness(0)_invert(1)]'
                    />
                  </div>

                  {/* متن ویژگی */}
                  <div className='flex-1 min-w-0'>
                    <div className='flex items-center gap-2'>
                      <span className='text-[11px] font-black text-amber-600 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md'>
                        {toPersianDigits(index + 1)}
                      </span>
                      <h3 className='text-base sm:text-lg font-extrabold text-emerald-950 group-hover:text-emerald-700 transition-colors'>
                        {feature.title}
                      </h3>
                    </div>
                    <p className='text-sm sm:text-[15px] text-stone-500 mt-1.5 leading-6'>
                      {toPersianDigits(feature.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ═══════ بخش تصویر (سمت چپ - ۵ ستون) ═══════ */}
          <div className='lg:col-span-5 order-1 lg:order-2 relative flex justify-center items-center py-6 lg:py-0'>
            <div className='relative w-full max-w-[400px] lg:max-w-none'>

              {/* هاله نوری پشت فریم عکس */}
              <div className='absolute inset-4 rounded-[2.5rem] bg-gradient-to-tr from-emerald-400/25 via-teal-300/20 to-amber-300/30 blur-2xl' />

              {/* فریم اصلی عکس (سالمند با گوشی کنار فرزندش) */}
              <div className='relative rounded-[2.5rem] p-2.5 bg-white/80 backdrop-blur-md
                border border-white shadow-[0_25px_50px_-12px_rgba(6,78,59,0.18)]'>
                <div className='overflow-hidden rounded-[2rem] aspect-[4/5] sm:aspect-[4/4.6] lg:aspect-[4/5] relative group'>
                  <img
                    src={assets.bottom_banner_image}
                    alt='سالمند با گوشی کنار فرزندش'
                    className='w-full h-full object-cover object-center
                      group-hover:scale-105 transition-transform duration-700 ease-out'
                  />
                  {/* گرادینت خیلی لطیف پایین عکس برای خوانایی بهتر عناصر شناور */}
                  <div className='absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-emerald-950/35 via-transparent to-transparent' />
                </div>
              </div>

              {/* بج اعتماد شناور (بالا چپ) */}
              <div className='absolute -top-3 -left-2 sm:-left-5 bg-white/95 backdrop-blur-md
                rounded-2xl px-4 py-2.5 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)]
                border border-emerald-100/80 flex items-center gap-2.5'>
                <div className='w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm'>
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='3' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12.75l6 6 9-13.5' />
                  </svg>
                </div>
                <div className='text-right leading-tight'>
                  <p className='text-xs font-black text-emerald-950'>مورد اعتماد</p>
                  <p className='text-[11px] font-medium text-stone-500'>هزاران خانواده</p>
                </div>
              </div>

              {/* کارت نقل‌قول شیشه‌ای (پایین راست) */}
              <div className='absolute -bottom-5 -right-2 sm:-right-6 max-w-[270px] sm:max-w-[290px]
                bg-white/95 backdrop-blur-md rounded-2xl p-4
                shadow-[0_20px_40px_-10px_rgba(6,78,59,0.2)]
                border border-white'>
                {/* ۵ ستاره طلایی */}
                <div className='flex items-center gap-1 mb-1.5' aria-label={`${toPersianDigits(starCount)} از ${toPersianDigits(5)} ستاره`}>
                  {[...Array(starCount)].map((_, i) => (
                    <svg key={i} className='w-3.5 h-3.5 text-amber-400 fill-current' viewBox='0 0 20 20'>
                      <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                    </svg>
                  ))}
                  <span className='text-[11px] font-bold text-stone-400 mr-1'>نظر واقعی</span>
                </div>
                <p className='text-xs sm:text-[13px] font-bold text-emerald-950 leading-6'>
                  «دیگه نگران مامان بزرگ نیستم، خودش با گوشی خیلی راحت خریدشو انجام می‌ده!»
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default BottomBanner
