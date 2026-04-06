'use client'
import Image from 'next/image'
import React from 'react'
import windmill from '@/assets/demo1.jpg'
import leaf from "@/assets/two.png"
import notice from "@/assets/notice.png"
import { motion } from 'framer-motion'

const WhyUs = () => {
  return (
    <div className='p-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center overflow-hidden'>
        <motion.div className='flex flex-col gap-5 relative' initial={{opacity:0,x:-300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
            <div className='flex items-center gap-2'>
                <Image src={'/rice-plant-2.png'} alt='services' width={50} height={50}/>
                <h1 className='text-xl text-yellow-600'>Explore Faggro Trade App</h1>
            </div>
            <p className='text-justify text-gray-600 text-sm md:text-base'>
                Welcome to Faggro® the cornerstone of Faggro&apos;s B2B Classifieds. As a dynamic digital aggregator, Faggro Trade revolutionizes the Agri supply chain, uniting every stakeholder through our ingenious algorithm and advanced technology framework. Seamlessly integrating listing, bidding, booking, ordering, and logistics, our platform offers a one-stop solution for all your agricultural trading needs.
            </p>
            <ul className='flex flex-col gap-2 text-sm md:text-base'>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Consultation and assistance in choosing</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Delivery and installation of wind turbines</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Connection to power supply networks</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Technical support and warranty service</li>
            </ul>
        </motion.div>
        <motion.div className='flex items-center justify-center relative' initial={{opacity:0,x:300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
            <motion.div animate={{opacity:1,y:[0,10,0]}} transition={{duration:3,repeat:Infinity}} className='absolute -top-10 md:left-10 right-[-20px] w-[80px] h-[100px] md:w-[100px] md:h-[150px] bg-white'>
                <Image src={notice} alt='services' className='w-full h-full' />
            </motion.div>
            <Image src={windmill} alt='services' className='rounded-3xl w-[400px] h-[400px] object-cover' />
        </motion.div>
    </div>
  )
}

export default WhyUs