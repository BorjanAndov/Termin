import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>ЗА <span className='text-gray-700 font-semibold'>НАС</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Добредојдовте на МојТермин, вашиот доверлив партнер за лесно и ефикасно управување со вашите здравствени потреби. Во МојТермин, разбираме колку е предизвикувачко за корисниците да закажуваат термини и да ги управуваат своите здравствени записи.</p>
          <p>МојТермин е посветен на извонредност во здравствената технологија. Континуирано се стремиме да ја подобриме нашата платформа, интегрирајќи ги најновите достигнувања за подобро корисничко искуство и квалитетна услуга. Без разлика дали за првпат закажувате термин или управувате со тековна грижа, МојТермин е тука да ве поддржи на секој чекор.</p>
          <b className='text-gray-800'>Нашата Визија</b>
          <p>Нашата визија во МојТермин е да создадеме беспрекорно здравствено искуство за секој корисник. Целта ни е да ги зближиме пациентите и здравствените професионалци, олеснувајќи ви пристап до потребната грижа, кога ви е најпотребна.</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>ЗОШТО  <span className='text-gray-700 font-semibold'>ДА НЕ ИЗБЕРЕТЕ</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>ЕФИКАСНОСТ:</b>
          <p>Повеќе организирано закажување на термини кое се вклопува во вашиот динамичен животен стил.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>УДОБНОСТ: </b>
          <p>Пристап до мрежа на доверливи здравствени професионалци во вашата околина.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>ПЕРСОНАЛИЗАЦИЈА:</b>
          <p>Прилагодени препораки и потсетници за да го следите вашето здравје на најдобар начин.</p>
        </div>
      </div>

    </div>
  )
}

export default About
