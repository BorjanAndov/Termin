import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>КОНТАКТ <span className='text-gray-700 font-semibold'>СО НАС</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className=' font-semibold text-lg text-gray-600'>НАШИОТ ОФИС</p>
          <p className=' text-gray-500'>54709 Willms Station <br /> Suite 350, Вашингтон, САД</p>
          <p className=' text-gray-500'>Тел: (+389) 071 333 131<br /> Е-пошта: andov.borjan@gmail.com</p>
          <p className=' font-semibold text-lg text-gray-600'>КАРИЕРИ ВО МОЈТЕРМИН</p>
          <p className=' text-gray-500'>Дознајте повеќе за нашите тимови и отворени работни позиции.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Истражи работни позиции</button>
        </div>
      </div>

    </div>
  )
}

export default Contact
