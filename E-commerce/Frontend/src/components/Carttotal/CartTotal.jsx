import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import Title from '../Title/Title';

const CartTotal = () => {
 
    const {currency , deliveryFee, getcartamount} = useContext(ShopContext);

  return (
    <div className='w-full'>
        <div className='text-2xl'>
            <Title text1={"CART"} text2={"TOTALS"} />
        </div>
       <div className='flex flex-col gap-2 mt-2 text-sm'>
            <div className='flex justify-between'>
                <p>Subtotal</p>
                <p>{currency}{getcartamount()}.00</p>
            </div> 
            <hr />
            <div className='flex justify-between'>
                <p>Delivery fee</p>
                <p>{currency}{deliveryFee}.00</p>
            </div>
            <hr />
            <div className='flex justify-between'>
                <b>Total</b>
                <p>{currency}{getcartamount()=== 0 ? 0 : getcartamount() + deliveryFee}.00</p>
            </div>
       </div>
      
    </div>
  )
}

export default CartTotal
