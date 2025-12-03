// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper';
import { MdArrowForwardIos } from 'react-icons/md'
import { useDispatch } from 'react-redux/es/exports';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';



import axios from 'axios';
import { useState, useEffect } from 'react';



export default function TopOffers() {
  const dispatch = useDispatch();


  const [products, setProducts] = useState([]);

  // get data from api
  const getProducts = async () => {
    const res = await axios.get(`http://localhost:8000/api/v1`)
    setProducts(res.data);
  }

  //useEffect is a hook that runs a piece of code based on a specific condition.
  useEffect(() => {
    getProducts();
  }, []);


  return (
    <>
      <div className="grid grid-cols-12 mt-5  mx-auto md:w-11/12" id='top_offers'>
        <a href='#top_offers' className="col-span-2 relative hidden md:flex flex justify-center flex-col items-center py-3 themeClrBg rounded-md">
          <p className="text-[1.5rem] text-white font-bold mb-6">Top Offers</p>
          <a href='#top_offers' className="viewAll border-2 border-slate-300 py-1 px-3 themeClrBg text-white font-bold rounded-[2rem] mt-4">View All</a>
          <div className="absolute right-0  text-white  opacity-[0.7] "><MdArrowForwardIos size={40} /></div>
      </a>
      <div className="col-span-12 md:col-span-10">
        <div className="onPhone block md:hidden">
          <p className="wings text-center text-white relative my-4">Top Offers</p>
        </div>
        <Swiper className='w-11/12 hidden md:flex'
          spaceBetween={20}
          slidesPerView={5}
          autoplay={{ delay: 5000, disableOnInteraction: true }}
          modules={[Autoplay]}

        >
          {products && products.map((product) => (
            <SwiperSlide key={product._id} className='top-offer-slide bg-gray-100 pb-2 rounded-md'>
              <Link to={`/product/${product._id}`}>
                <div className="to-img mb-2">
                  <img src={product.image} className='w-full h-40 ' alt="" />
                </div>
                <div className="to-title text-center ml-2 h-12 font-bold">
                  <p className="text-sm ">{product.title.slice(0, 30)}</p>
                </div>
                <div className="to-price ml-4">
                  <span className='text-sm text-gray-700'>From</span>
                  <span className='ml-2 themeClrText'> Rs.{product.price}</span>
                </div></Link>
            </SwiperSlide>
          ))}
        </Swiper>



        {/* show on phone screen only */}
        <Swiper className='w-11/12 flex md:hidden'
          spaceBetween={10}
          slidesPerView={2}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: true }}
          navigation={true}

        >
          {products && products.map((product) => (
            <SwiperSlide key={product._id} className='top-offer-slide bg-gray-100 pb-2 rounded-md'>
              <Link to={`/product/${product._id}`}>
                <div className="to-img mb-2">
                  <img src={product.image} className='card-img-rounded w-full h-40' alt="" />
                </div>
                <div className="mx-1">
                  <p className="text-sm themeClrText">{product.title.slice(0, 30)} </p>
                </div>
                <div className="to-price ml-4">
                  <small>From</small>
                  <span className='ml-2 themeClrText'> Rs.{product.price}</span>
                </div></Link>
              {/* <button onClick={()=>{dispatch(addToCart({qty : 1, product : product}))}} className=' flex flex-row justify-center py-1 w-20  py-2 rounded-md mt-2 text-white font-bold  themeClrBg   mx-auto items-center '><FaCartPlus/></button> */}
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </div >
    
    </>
  )
}
