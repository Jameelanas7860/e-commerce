import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Relatedproducts from '../components/Relatedproducts/Relatedproducts';
import { ShopContext } from '../context/ShopContext';

const Product = () => {
  const {productId} = useParams();
  const {products , currency ,addtocart} = useContext(ShopContext);
  const[productdata , setproductdata] = useState(false);
  const  [image , setimage] = useState('');
  const [size , setsize] = useState('');
  const fetchproductdata = async () => {
    products.map((item) => {
      if(item._id === productId){
        setproductdata(item);
       setimage(item.image[0])
       
        return null;
      }
    })
  }

  useEffect(() => {
    fetchproductdata();
  },[productId , products])

  return productdata ? (
    <div className='border-t pt-10 transition-opacity ease-in-duration-500 opacity-100'>
      {/* product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
         
         {/* product image  */}
         <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
         
         <div className='flex sm:flex-col overflox-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productdata.image.map((item , index) => (
                <img onClick={() => setimage(item)} key={index} src={item} alt="" className='w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer' />
              ))
            }
         </div >
         <div className='w-full sm:w-[81%]'>

        <img src={image} alt="" className='w-full h-auto' />
         </div>
        </div>

       {/*product info */}
       <div className='flex-1'> 
        <h1 className='font-medium text-2xl mt-2'>{productdata.name}</h1>
        <div className='flex items-center gap-2 mt-2'>
          <img className='w-3.5' src={assets.star_icon} alt="" />
          <img className='w-3.5' src={assets.star_icon} alt="" />
          <img className='w-3.5' src={assets.star_icon} alt="" />
          <img className='w-3.5' src={assets.star_icon} alt="" />
          <img className='w-3.5' src={assets.star_dull_icon} alt="" />
          <p className='pl-2'>{122}</p>

        </div>
        <p className='mt-5 text-3xl font-medium'>{currency}{productdata.price}</p>
        <p className='mt-5 text-gray-500 md:w-4/5'>{productdata.description}</p>
        <div className='flex flex-col gap-4 my-8'>
           <p>Select Size</p>
           <div className='flex gap-2'>
            {
              productdata.sizes.map((item , index) => (
                <button onClick={() => setsize(item)} key={index} className={`border py-2 px-4 bg-gray-100 cursor-pointer ${size === item ? 'border-orange-500' : ''}`} >{item} </button>
              ))
            }

           </div>
        </div>
        <button onClick={() => addtocart( productdata._id, size)} className='bg-black text-white text-sm px-8 py-3 active:bg-gray-700 cursor-pointer'>ADD TO CART</button>
       <hr className='mt-8 sm:w-4/5'/>
       <div className='text-sm text-gray-500 mt-5 flex flex-col gap-2'>
        <p>100% Original Products.</p>
        <p>Cash on delivery is available.</p>
        <p> Easy returns and exchange policy within 7 days.</p>
       </div>
       </div>
      </div>
      {/* description and reviews section */}
      <div className='mt-20'>
        <div className='flex gap-1'> 
       <b className='border px-5 py-3 text-sm'>Description</b>
       <p className='border px-5 py-3 text-sm'>Reviews(122)</p>
        </div>
      <div className='flex flex-col gap-5 border border-gray-400 px-6 py-6 text-sm text-gray-600'>
        <p>Loved it! Comfortable and stylish. I would definitely recommend this to others.</p>
        <p>Premium quality product with a stylish design and long-lasting durability.Perfect for everyday use.</p>
      </div>
      </div>
      {/* display related products */}
      <Relatedproducts category={productdata.category} subcategory={productdata.subcategory}/>
      </div>

  ) : <div className='opacity-0'></div>
}

export default Product
