import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        <div>
          <img className='mb-5 w-40' src={assets.logo} alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>
            На МОЈ ТЕРМИН, правиме закажување медицински термини едноставно, брзо и сигурно. Нашата платформа ве поврзува со сертифицирани лекари од различни специјалности, од општи лекари и педијатри до дерматолози и невролози.

            Веруваме дека здравствената заштита треба да биде достапна и без стрес. Со само неколку клика, можете да прегледате профили на лекари, да го прочитате нивното искуство и рецензии од пациенти и да закажете термини во време кое најмногу ви одговара. Вашето здравје и време се наши главни приоритети.

            Искусете здравствена грижа без стрес со [Името на вашата веб-страница] – затоа што грижата за вашето здравје треба да биде лесна.
          </p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>КОМПАНИЈА</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Почетна</li>
            <li>За нас</li>
            <li>Достава</li>
            <li>Политика на приватност</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>КОНТАКТ</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+398 071 313 030</li>
            <li>doctorappointments@gmail.com</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2024 @ DoctorAppointments.com - Сите права задржани.</p>
      </div>

    </div>
  )
}

export default Footer
