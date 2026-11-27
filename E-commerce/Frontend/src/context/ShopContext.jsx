
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = '$';
    const deliveryFee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [search, setSearch] = useState('');
    const [showsearch, setShowsearch] = useState(false);
    const [cartitems, setcartitems] = useState({});
    const [products, setProducts] = useState([]);
    const [token , setToken] =useState('');

    const navigate = useNavigate();

    const addtocart = async (itemid, size) => {
        if (!size) {
            toast.error('Please select a size');
            return;
        }
        let cartdata = structuredClone(cartitems);
        if (cartdata[itemid]) {
            if (cartdata[itemid][size]) {
                cartdata[itemid][size] += 1;
            }
            else {
                cartdata[itemid][size] = 1;
            }
        }
        else {
            cartdata[itemid] = {};
            cartdata[itemid][size] = 1;
        }

        setcartitems(cartdata);

        if(token){
            try {
              await axios.post(backendUrl + '/api/cart/add', { itemId: itemid, size }, { headers: { token } });  
            } catch (error) {
               console.log(error); 
               toast.error(error.message);
            }
        }
    };

    const getcartcount = () => {
        let totalcount = 0;

        for (const items in cartitems) {
            for (const item in cartitems[items]) {
                try {
                    if (cartitems[items][item] > 0) {
                        totalcount += cartitems[items][item];
                    }
                }
                catch (error) {
                    console.log(error);
                }
            }
        }

        return totalcount;
    };

    const updatequantity = async (itemid, size, quantity) => {
        let cartdata = structuredClone(cartitems);
        cartdata[itemid][size] = quantity;
        setcartitems(cartdata);

        if(token){
            try {
              await axios.post(backendUrl + '/api/cart/update', { itemId: itemid, size, quantity }, { headers: { token } });  
            } catch (error) {
               console.log(error); 
               toast.error(error.message);
            }
        }   
    };

    const getcartamount = () => {
        let totatamount = 0;

        for (const items in cartitems) {
            let iteminfo = products.find((item) => item._id === items);

            for (const item in cartitems[items]) {
                try {
                    if (cartitems[items][item] > 0 && iteminfo) {
                        totatamount += iteminfo.price * cartitems[items][item];
                    }
                }
                catch (error) {
                    console.log(error);
                }
            }
        }

        return totatamount;
    };

   
        const getProductsData = async () => {
            try {
                const response = await axios.get(backendUrl + '/api/product/list');
                if(response.data.success){
                    setProducts(response.data.products);
                }else{
                    toast.error(response.data.message);
                }

                }
            catch (error) {
                console.log(error);
                toast.error(error.data.message);
            }
        };

    const getusercart = async (token) => {
        try {

            const response = await axios.post(backendUrl + '/api/cart/get', {}, { headers: { token } });
            if (response.data.success) {
                setcartitems(response.data.cartData);
            } else {
                toast.error(response.data.message);
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.data.message);
            
        }

   }    

    useEffect(() => {
        getProductsData();
    }, []);

    useEffect(() => {
        if (!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'));
            getusercart(localStorage.getItem('token'));
            
        }
    }, []);

    const value = {
        products,
        currency,
        deliveryFee,
        search,
        setSearch,
        showsearch,
        setShowsearch,
        cartitems,
        setcartitems,
        addtocart,
        getcartcount,
        updatequantity,
        getcartamount,
        navigate,
        backendUrl,
        token,
        setToken
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
