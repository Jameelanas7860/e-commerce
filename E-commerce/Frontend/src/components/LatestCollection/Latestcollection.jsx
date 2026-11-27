import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../../context/ShopContext";
import Productitems from "../Productitems/Productitems";
import Title from "../Title/Title";

const Latestcollection = () => {
  const { products } = useContext(ShopContext);
  const [Latest , SetLatest] = useState([]);

  useEffect(() => {
    SetLatest(products.slice(0,10));
  },[products])


  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTIONS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Fresh styles. New vibes. Upgrade your wardrobe now.
        </p>
      </div>

      {/* Rendering product */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {Latest.map((item , index) => (
          <Productitems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
        ))}
      </div>
    </div>
  );
};

export default Latestcollection;
