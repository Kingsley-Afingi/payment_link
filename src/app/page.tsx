import Hero from '@/component/Hero'
import Navbar from '@/component/Navbar'
import Payment from '@/component/Payment'
import Services from '@/component/Services'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Services/>
      <Payment/>
    </div>
  )
}

export default page