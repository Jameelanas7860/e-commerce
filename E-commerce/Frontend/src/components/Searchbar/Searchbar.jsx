import React, { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { ShopContext } from '../../context/ShopContext';


const Searchbar = () => {
    const {search , setSearch , showsearch , setShowsearch} = useContext(ShopContext);
    const [visible , setVisible] = useState(false);
    const location = useLocation();

    useEffect(() => {
       if(location.pathname.includes('collection')){
         setVisible(true);
       }
       else{
         setVisible(false);
       }
    }, [location]);

  return showsearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className='inline-flex  items-center justify-center border border-gray-400 px-5 py-2 mx-3 rounded-full w-3/4 sm:w-1/2'>
         <input type="text" placeholder='Search' className='outline-none flex-1 bg-inherit text-sm' value={search} onChange={(e) => setSearch(e.target.value)} />
         <img src={assets.search_icon} alt="" className='w-5 ' onClick={() => setShowsearch(false)} />
      </div>
      <img onClick={() => setShowsearch(false)} src={assets.cross_icon} alt="" className='inline w-3 cursor-pointer' />
    </div>
  ) : null
}

export default Searchbar
