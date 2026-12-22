import React from 'react'
import { assets } from '../assets/assets.js'
import { Link } from 'react-router-dom'

function MainBanner() {
  return (
    <div className='mt-6 md:mt-10'>
      <div className='relative overflow-hidden rounded-[2.5rem]
        bg-[#FFFDF7] border border-amber-100/60
        shadow-[0_20px_60px_-15px_rgba(6,95,70,0.15)]'>

        {/* ─── بافت نرم پس‌زمینه ─── */}
        <div className='absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-100/50 blur-3xl' />
        <div className='absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-amber-100/60 blur-3xl' />

        <div className='relative grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-0'>

          {/* ═══════ متن ═══════ */}
          <div className='relative z-10 px-7 py-12 md:px-14 md:py-16'>

            {/* بج */}
            <div className='inline-flex items-center gap-2.5 bg-emerald-700 text-white
              text-sm md:text-base font-bold px-5 py-2.5 rounded-full
              shadow-lg shadow-emerald-700/25 mb-7'>
              <span className='relative flex h-2.5 w-2.5'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75'></span>
                <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300'></span>
              </span>
              فروشگاه صوتی برای سالمندان عزیز
            </div>

            {/* تیتر بزرگ */}
            <h1 className='text-4xl md:text-5xl lg:text-[3.4rem] font-black
              text-emerald-950 leading-[1.35]'>
              کافیه فقط
              <span className='relative inline-block mx-2'>
                <span className='text-emerald-600'>بگی</span>
                <svg className='absolute -bottom-2 right-0 w-full' height='12' viewBox='0 0 100 12' preserveAspectRatio='none'>
                  <path d='M2 9 Q 50 1 98 9' stroke='#F59E0B' strokeWidth='5' fill='none' strokeLinecap='round'/>
                </svg>
              </span>
              ،<br />
              خریدت میاد دم در! 🛵
            </h1>

            {/* توضیح کوتاه و گویا */}
            <p className='text-lg md:text-xl text-stone-500 leading-9 mt-6 max-w-lg'>
              میوه، سبزی، لبنیات، نون تازه و هرچی لازم داری —
              <span className='font-bold text-stone-700'> بدون تایپ، بدون پیچیدگی.</span>
              فقط صداتو بگو، ما همه‌چیو میاریم.
            </p>

            {/* ─── دکمه بزرگ صدا (قهرمان طراحی) ─── */}
            <div className='flex flex-wrap items-center gap-5 mt-9'>
              <Link
                to="/voice-order"
                className='group relative flex items-center gap-4 bg-emerald-600
                  hover:bg-emerald-700 text-white rounded-full pl-8 pr-3 py-3
                  shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50
                  hover:scale-[1.03] active:scale-95 transition-all duration-300'
              >
                {/* حلقه‌های موج دور میکروفون */}
                <span className='relative flex items-center justify-center w-14 h-14'>
                  <span className='absolute inset-0 rounded-full bg-white/25 animate-ping [animation-duration:2s]'></span>
                  <span className='absolute inset-0 rounded-full bg-white/20 animate-pulse'></span>
                  <span className='relative w-14 h-14 rounded-full bg-white flex items-center justify-center'>
                    <svg className='w-7 h-7 text-emerald-600' fill='currentColor' viewBox='0 0 24 24'>
                      <path d='M12 15a4 4 0 0 0 4-4V6a4 4 0 1 0-8 0v5a4 4 0 0 0 4 4zm6-4a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.94V22h2v-3.06A8 8 0 0 0 20 11h-2z'/>
                    </svg>
                  </span>
                </span>
                <span className='text-right'>
                  <span className='block text-xl md:text-2xl font-black'>صدامو بشنو</span>
                  <span className='block text-xs md:text-sm text-emerald-100 font-medium mt-0.5'>فشار بده و بگو</span>
                </span>
              </Link>

              {/* موج صدا */}
              <div className='hidden sm:flex items-end gap-1 h-10' dir='ltr'>
                {[0,1,2,3,4,5,6].map(i => (
                  <span key={i}
                    className='w-1.5 rounded-full bg-emerald-400 animate-pulse'
                    style={{ height: `${14 + Math.abs(3.5 - i) * -3 + 16}px`, animationDelay: `${i * 0.12}s`, animationDuration: '1.1s' }}>
                  </span>
                ))}
              </div>
            </div>

            {/* لینک ثانویه */}
            <Link
              to="/products"
              className='inline-flex items-center gap-2 mt-7 text-emerald-700 font-bold
                text-lg border-b-2 border-amber-400 pb-0.5 hover:gap-3.5 transition-all'
            >
              یا خودت دستی بگرد
              <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2.5' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' d='M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18' />
              </svg>
            </Link>

            {/* اعتماد */}
            <div className='flex items-center gap-3 mt-9'>
              <div className='flex -space-x-3' dir='ltr'>
                {['👵', '👴', '🧓', '👨‍🦳'].map((e, i) => (
                  <span key={i} className='w-11 h-11 rounded-full bg-amber-50 border-2 border-white shadow flex items-center justify-center text-xl'>{e}</span>
                ))}
              </div>
              <div>
                <p className='text-base font-black text-emerald-950'>۴.۹ ⭐ از ۱۲هزار سالمند خوشحال</p>
                <p className='text-sm text-stone-400'>تحویل سریع · پرداخت در محل</p>
              </div>
            </div>
          </div>

          {/* ═══════ تصویر ═══════ */}
          <div className='relative h-72 sm:h-96 lg:h-[560px]'>
            <img
              src={assets.main_banner_bg}
              alt="سبد خرید تازه"
              className='absolute inset-0 w-full h-full object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#FFFDF7]'></div>

            {/* کارت شناور سفارش صوتی نمونه */}
            <div className='absolute bottom-8 right-8 left-8 sm:left-auto sm:w-80
              bg-white/95 backdrop-blur rounded-3xl p-5
              shadow-2xl shadow-emerald-950/20 border border-white'>
              <div className='flex items-center gap-3'>
                <span className='w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl shrink-0'>🎤</span>
                <div className='min-w-0'>
                  <p className='text-xs text-stone-400 mb-0.5'>گفته شد:</p>
                  <p className='text-base font-black text-emerald-950 truncate'>
                    «دو کیلو پرتقال و یک نون سنگک»
                  </p>
                </div>
              </div>
              <div className='flex items-center gap-2 mt-4 pt-3.5 border-t border-stone-100'>
                <span className='w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse'></span>
                <p className='text-sm font-bold text-emerald-600'>شنیدم! دارم اضافه می‌کنم به سبدت... ✓</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default MainBanner