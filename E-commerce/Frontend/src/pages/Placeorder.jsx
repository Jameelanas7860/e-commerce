import axios from 'axios'
import { useContext, useState } from 'react'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import CartTotal from '../components/Carttotal/CartTotal'
import Title from '../components/Title/Title'
import { ShopContext } from '../context/ShopContext'

const Placeorder = () => {
 
     const [method , setmethod] = useState('COD');
     const {navigate , backendUrl , token , cartitems , setcartitems, getcartamount , deliveryFee , products} = useContext(ShopContext);
     const [formData ,  setformData] = useState({
      firstname : "",
      lastname : "",
      email : "",
      street : "",
      city : "",
      state : "",
      zipcode : "",
      country : "",
      phone : ""
     });

     const onChangeHandler = (e) => {
      const name = e.target.name;
      const value = e.target.value;
      
      setformData(data => ({...data , [name] : value}));
     }

    const onSubmitHandler = async(e) => {
      e.preventDefault();

      try {

        let orderItems = []
        for (const items in cartitems) {
          for(const item in cartitems[items]){
            if(cartitems[items][item] > 0){
              const iteminfo = structuredClone(products.find(product => product._id === items));
              if(iteminfo){
                iteminfo.size = items;
                iteminfo.quantity = cartitems[items][item];
                orderItems.push(iteminfo);
              }
            }
        }
      }
      
      let orderData ={
        address : formData,
        items : orderItems,
        amount : getcartamount() + deliveryFee,
      }
            switch (method) {
        // api call for cod
        case 'COD': {
          const response = await axios.post(
            backendUrl + '/api/order/place',
            orderData,
            { headers: { token } }
          );

          if (response.data.success) {
            setcartitems({});
            navigate('/order');
          } else {
            toast.error(response.data.message);
          }

          break;
        }

        default:
          break;
      }

      } catch (error) {
        console.log(error);
        toast.error("Something went wrong while placing the order");
      }
    }



  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]  border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-120'>
        
        <div className='text-xl sm:text-2xl my-3'> 
         <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name="firstname" value ={formData.firstname} type="text" placeholder='First Name' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input required onChange={onChangeHandler} name="lastname" value ={formData.lastname} type="text" placeholder='Last Name' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <input required onChange={onChangeHandler} name="email" value ={formData.email} type="email" placeholder='Enter your E-mail' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        <input required onChange={onChangeHandler} name="street" value ={formData.street} type="text" placeholder='Street' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name="city" value ={formData.city} type="text" placeholder='City' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input required onChange={onChangeHandler} name="state" value ={formData.state} type="text" placeholder='State' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name="zipcode" value ={formData.zipcode} type="number" placeholder='Zipcode' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input required onChange={onChangeHandler} name="country" value ={formData.country} type="text" placeholder='Country' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <input required onChange={onChangeHandler} name="phone" value ={formData.phone} type="number" placeholder='Phone Number' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
      </div>
      {/* right side */}
        <div className='mt-8'> 
         <div className='mt-8 min-w-80'>
         <CartTotal/> 
         </div>

         <div className='mt-12'>
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* payment methods */}
          <div className='flex gap-3 flex-col lg:flex-row'>

            <div onClick={() => setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'stripe'? 'bg-green-400' : ''}`}></p>
                 <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={() => setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'razorpay'? 'bg-green-400' : ''}`}></p>
                 <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div> 
            <div onClick={() => setmethod('COD')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'COD'? 'bg-green-400' : ''}`}></p>
                 <p className='text-gray-700 text-sm font-medium mx-4'> CASH ON DELIVERY</p>
            </div>
         </div>
         <div className='w-full text-end mt-8'>
            <button type="submit" className='bg-black text-white text-xs px-10 py-4 cursor-pointer'  >PLACE ORDER</button>
         </div>
         </div>
        </div>
    </form>
  )
}

export default Placeorder
