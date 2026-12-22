import React from 'react'
import { categories } from '../assets/assets.js'
import { useAppContext } from '../context/AppContext.jsx'

function Categories() {
  const { navigate } = useAppContext()

  return (
    <div className='mt-20 md:mt-24'>

      {/* ─── هدر ─── */}
      <div className='flex items-end justify-between mb-8'>
        <div>
          <span className='inline-block text-emerald-600 text-sm font-bold
            bg-emerald-50 px-4 py-1.5 rounded-full mb-3'>
            🧺 خرید بر اساس دسته
          </span>
          <p className='text-3xl md:text-4xl font-black text-emerald-950 leading-snug'>
            دسته‌بندی‌ها
            <span className='block w-24 h-1.5 bg-amber-400 rounded-full mt-2'></span>
          </p>
        </div>
        <button
          onClick={() => { navigate('/products'); scrollTo(0, 0) }}
          className='hidden sm:inline-flex items-center gap-2 text-emerald-700 font-bold
            border-b-2 border-amber-400 pb-0.5 hover:gap-3.5 transition-all text-lg'
        >
          دیدن همه
          <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2.5' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18' />
          </svg>
        </button>
      </div>

      {/* ─── گرید دسته‌ها ─── */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4 md:gap-5'>

        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`)
              scrollTo(0, 0)
            }}
            className='group relative cursor-pointer bg-white rounded-3xl p-5 pt-6
              border border-stone-100
              hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/8
              hover:-translate-y-2 transition-all duration-300
              flex flex-col items-center text-center'
          >
            {/* رنگ پس‌زمینه محو دور عکس */}
            <div
              className='w-24 h-24 md:w-28 md:h-28 rounded-full mb-4
                flex items-center justify-center overflow-hidden
                group-hover:scale-105 transition-transform duration-300'
              style={{ backgroundColor: category.bgColor }}
            >
              <img
                src={category.image}
                alt={category.text}
                className='max-w-20 md:max-w-24 object-contain
                  group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300'
              />
            </div>

            <p className='text-sm md:text-base font-bold text-stone-700 group-hover:text-emerald-700 transition-colors'>
              {category.text}
            </p>

            {/* فلش کوچک که با هاور ظاهر می‌شه */}
            <span className='absolute top-3 left-3 w-7 h-7 rounded-full bg-emerald-600
              text-white flex items-center justify-center text-xs
              opacity-0 group-hover:opacity-100 group-hover:rotate-0 -rotate-45
              transition-all duration-300 shadow-md'>
              <svg className='w-3.5 h-3.5' fill='none' stroke='currentColor' strokeWidth='3' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' d='M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18' />
              </svg>
            </span>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Categories