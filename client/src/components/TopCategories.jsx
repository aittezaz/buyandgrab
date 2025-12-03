import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa";



function TopCategories() {
  const [showSubCat, setShowSubCat] = useState({});
  const [categories, setCategories] = useState([]);
  const getAllCat = async () => {
    const res = await axios.get("https://buyandgrab-serverv.onrender.com/category/");
    setCategories(res.data);
  };

  useEffect(() => {
    getAllCat();
  }, []);

  return (
    <>
      <div className="my-12">
        <div className="top-categories-main-container">
          <div className="top-categories-container   mx-4 flex-wrap justify-center flex flex-row">
            {categories && categories.length > 0  ? categories.slice(0 , 6).map((category ) => ( <div
              className="flex relative cursor-pointer"
              key={category._id}
              onClick={(e) => {
                setShowSubCat({id : category._id , show : !showSubCat.show});
              }}
            >
              <div className="top-category-card flex justify-center items-center  w-[9rem] md:w-[10rem]">
                {category.name}
                <span className="top-category-card-icon">
                 <FaAngleDown/>
                </span>{" "}
               
              {showSubCat.id == category._id && showSubCat.show ?  (
                <div className="absolute  bg-gray-100 shadow-md rounded-md  w-[9rem] md:w-[10rem] z-[100] top-[2.6rem] py-2 left-[.8rem] md:left-[1rem] lg:left-[.65rem]">
                  <ul className="flex flex-col justify-center items-start pl-5">
                  {category.subCategories.map(item => ( <li key={item}  className="mt-2 font-normal cursor-pointer  hover:text-blue-400 "><Link to={`/category/${category.name}/${item}`}>{item}</Link></li>) )}
                   
                  </ul>
                </div>
              )  : (
                ""
                )}
                </div>
            </div>)) : ""}           

          </div>
        </div>
      </div>

     
    </>
  );
}

export default TopCategories;
