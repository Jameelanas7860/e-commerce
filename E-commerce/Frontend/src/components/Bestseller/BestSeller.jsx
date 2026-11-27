import { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../../context/ShopContext';
import Productitems from '../Productitems/Productitems';
import Title from '../Title/Title';

const BestSeller = () => {
    const {products} = useContext(ShopContext);
    const [bestseller , setBestseller] = useState([]);

    useEffect(() => {
        const bestproduct = products.filter((item) => (item.bestseller));
        setBestseller(bestproduct.slice(0,5));
    },[products]);
  return (

    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title text1={"BEST"} text2={"SELLER"} />
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
            Customer favorites. Tried, loved, and trending.
            </p>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
           {
            bestseller.map((item , index) => (
                <Productitems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            ))
           } 

        </div>
      
    </div>
  )
}

export default BestSeller
