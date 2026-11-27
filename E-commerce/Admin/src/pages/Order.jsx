
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { backendUrl, currency } from "../App";
import { assets } from "../assets/assets";

const Order = ({token}) => {
  
  const [orders , setOrders] = useState([]);

  const fetchOrder = async () => {
    if(!token){
      return null;
    }
    try {
      const response = await axios.post(backendUrl + '/api/order/list', {},{headers:{token}});
      if(response.data.success){
        setOrders(response.data.orders);
      }else{
        toast.error("Error fetching order");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }
  
  const statusHandler = async (event , orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/status' , {orderId ,  status:event.target.value} , {headers:{token}})
      if(response.data.success){
        await fetchOrder()
        console.log(response)
      }
      
    } catch (error) {
     console.log(error);
    toast.error(error.message); 
    }
  }



  useEffect(() => {
    fetchOrder();
  },[token]);
  
  return (
    <div>
      <h3>Orders Page :</h3>
      <div>
        {
          orders.map((order , index) => (
            <div key={index} className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700">
              <img className="w-12" src={assets.parcel_icon} alt="" />
              <div>
              <div>
                {
                  order.items.map((item , index) => {
                    if(index === order.items.length - 1){
                      return (
                        <p className="py-0.5" key={index}>
                          {item.name} x {item.quantity} <span>{item.sizes}</span>
                        </p>
                      )
                    }else{
                      return (
                        <p className="py-0.5" key={index}>
                          {item.name} x {item.quantity} <span>{item.sizes}</span> ,
                        </p>
                      )
                    }
                  })
                }
              </div>
            <p className="mt-3 mb-2 font-medium">{order.address.firstname + " " + order.address.lastname}</p>
            <div>
              <p>{order.address.street + ","}</p>
              <p>{order.address.city + ", " + order.address.state + ", " + order.address.zipcode}</p>
            </div>
            <p>{order.address.phone}</p>
            </div>
            <div>
              <p className="text-sm sm:text-[15px]">Items : {order.items.length}</p>
              <p className="mt-3">Method : {order.paymentmethod}</p>
              <p>Payment : {order.payment ? "Done ": "pending"}</p>
              <p>Date : {new Date(order.date).toLocaleString()}</p>
            </div>
            <p  className="text-sm sm:text-[15px]">{currency}{order.amount}</p>
            <select onChange={(event)=>statusHandler(event , order._id)} className="p-2 font-semibold" value={order.status}>
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out of Delivery">Out of Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Order
