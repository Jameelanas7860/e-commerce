import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

export const Product = () => {
  const { productId } = useParams();
  const { products } = useContext(ShopContext);
  const [productdata, setproductdata] = useState([]);
  const [image, setimage] = useState('');
  const fetchproductdata = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setproductdata(item);
        setimage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchproductdata();
  }, [productId, products]);

  return productdata ? (
    <div className='borer-t pt-10 transition-opacity ease-in-duration-500 opacity-100'>
      {/* product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>



      </div>

    </div>

  ) : <div className='opacity-0'></div>;
};
