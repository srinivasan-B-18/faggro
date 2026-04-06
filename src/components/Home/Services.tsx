'use client'
import Image from 'next/image'
import React from 'react'
import img1 from '@/assets/service-inr-icon1.svg'
import img2 from '@/assets/service-inr-icon2.svg'
import img3 from '@/assets/service-inr-icon3.svg'
import img4 from '@/assets/service-inr-icon4.svg'
import img5 from '@/assets/service-inr-icon5.svg'
import img6 from '@/assets/service6-icon1.svg'
import img7 from '@/assets/service6-icon2.svg'
import img8 from '@/assets/service6-icon3.svg'
import peanut from '@/assets/one_peanut_seed.png'
import { motion } from 'framer-motion'

const Services = () => {

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.5,
                delayChildren: 0.5
            }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: .3 } }
    }

    const services = [
        {
            id:1,
            img:img1,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:2,
            img:img2,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:3,
            img:img3,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:4,
            img:img4,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:5,
            img:img5,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:6,
            img:img6,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:7,
            img:img7,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:8,
            img:img8,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
    ]

  return (
    <div className='p-10 relative overflow-hidden'>
        <motion.img animate={{rotate:[0,180,0],y:[0,300,0]}} transition={{duration:13,repeat:Infinity,repeatType:'reverse'}} src={peanut.src} alt='peanut' width={100} height={100} className='absolute bottom-10 right-0 -z-10 rotate-180 hidden md:block'/>
        <div className='flex justify-center items-center gap-2 mb-10'>
            <Image src={'/rice-plant-2.png'} alt='services' width={50} height={50} className=''/>
            <h1 className='text-xl md:text-3xl text-yellow-600'>Our Services</h1>
        </div>
        <motion.div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:p-10 relative z-10' variants={container} initial="hidden" whileInView="show">
            {services.map((service,i) => (
                <motion.div key={service.id} className='p-4 rounded-xl shadow-lg relative' variants={item}>
                    <div className='flex justify-between items-center'>
                        <h1 className='text-lg md:text-2xl tracking-wider text-green-900'>{service.title}</h1>
                        <div className='p-3 border-2 border-green-700 rounded-full'>
                            <Image src={service.img} alt='service' width={50} height={50} className='object-cover w-full h-full'/>
                        </div>
                    </div>
                    <p className='text-green-700 mt-3 text-sm md:text-base'>{service.description}</p>
                    <div className='flex flex-col items-end'>
                        <p className='text-green-700 text-xl md:text-2xl'>0{i+1}</p>
                        <div className='w-[14px] h-[14px] bg-green-800 absolute -bottom-2 right-3 rounded-full'></div>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    </div>
  )
}

export default Services