import React from 'react'
import BestSeller from '../components/Bestseller/BestSeller'
import Hero from '../components/Hero/Hero'
import Latestcollection from '../components/LatestCollection/Latestcollection'
import Newsletter from '../components/Newsletter/Newsletter'
import OurPolicy from '../components/Ourpolicy/OurPolicy'
const Home = () => {
  return (
    <div>
      <Hero/>
      <Latestcollection/>
      <BestSeller/>
      <OurPolicy/>
      <Newsletter/>
    </div>
  )
}

export default Home
