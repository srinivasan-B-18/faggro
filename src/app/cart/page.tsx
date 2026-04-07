import React from 'react'
import CartItem from '@/components/cart/CartItem'
import CartTotal from '@/components/cart/CartTotal'

const page = () => {
  return (
    <div className='p-10'>
        <h1 className='text-2xl font-bold text-green-800'>My Cart</h1>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-10'>
            <div className='col-span-2'>
                <CartItem/>
            </div>
            <div className='col-span-1'>
                <CartTotal/>
            </div>
        </div>
    </div>
  )
}

export default page