import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Productitems from "../components/Productitems/Productitems";
import Title from "../components/Title/Title";
import { ShopContext } from "../context/ShopContext";
const Collection = () => {
  const { products, search , showsearch } = useContext(ShopContext);
  const [showfilter, setShowfilter] = useState(false);
  const [filterproducts, setfilterproducts] = useState([]);
   const[Categories, setCategories] = useState([]);
   const[SubCategories, setSubCategories] = useState([]);
   const [sortType, setSortType] = useState("relavent");



   const toggleCategories = (e) =>{
    if(Categories.includes(e.target.value)){
        setCategories(prev =>prev.filter((item) => item !== e.target.value));
      }
      else{
        setCategories(prev =>[...prev , e.target.value]);
    }
   }
  
   const toggleSubCategories = (e) =>{
    if(SubCategories.includes(e.target.value)){
        setSubCategories(prev =>prev.filter((item) => item !== e.target.value));
      }
      else{
        setSubCategories(prev =>[...prev , e.target.value]);
    }
   }
  
   const applyfilter=() =>{
    let productcopy=products.slice();
   
    if(showsearch && search){
      productcopy = productcopy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
    }

   if(Categories.length > 0){
    productcopy = productcopy.filter((item) => Categories.includes(item.category));
   }

   if(SubCategories.length > 0){
    productcopy = productcopy.filter((item) => SubCategories.includes(item.subCategory));
   }
   
   setfilterproducts(productcopy);
  }

  
   
  useEffect(() => {
    applyfilter();
  }, [Categories, SubCategories , search , showsearch , products]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

 const sortProducts = () => {
   let productcopy = filterproducts.slice();
    switch (sortType) {
      case "low-high":
     setfilterproducts(productcopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setfilterproducts(productcopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyfilter();
        break;
    }
    }
   

  


  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter Options */}
      <div className="min-w-60">
        <p onClick={() => setShowfilter(!showfilter)}  className="my-2 text-xl flex items-center cursor-pointer gap-2">
          Filters
          <img className={`h-3 sm:hidden ${showfilter ? "rotate-90" : ""}`} src={assets.dropdown_icon} alt="" />
        </p >
        {/*Categories filter  */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showfilter ? "block" : "hidden"} sm:block`}>
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Men"} onChange={toggleCategories} /> Men
            </p>
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Women"} onChange={toggleCategories} /> Women
            </p>
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Kids"} onChange={toggleCategories} /> Kids
            </p>
          </div>
        </div>
        {/* Sub-Category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showfilter ? "block" : "hidden"} sm:block`}>
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Topwear"} onChange={toggleSubCategories}/> Topwear
            </p>
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Bottomwear"} onChange={toggleSubCategories} /> Bottomwear
            </p>
            <p className="flex gap-2">
              <input type="checkbox" className="w-3" value={"Winterwear"} onChange={toggleSubCategories} /> Winterwear
            </p>
          </div>
        </div>
      </div>
      {/* Right side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1="ALL" text2="COLLECTIONS" />
          {/* PRODUCT SORT */}
          <select onChange={(e) => setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
       {/* Map the products */}
        <div className="grid gird-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
        {
          filterproducts.map((item , index) => (
            <Productitems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
          ))
        }
        </div>
      </div>
    </div>
  );
};

export default Collection;
