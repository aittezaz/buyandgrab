import React ,{ useState , useEffect} from 'react'
import ReactModal from 'react-modal'
import {FaTimes , FaStar} from 'react-icons/fa'
import {useSelector , useDispatch} from 'react-redux'
import axios from 'axios'
import UserDetailsModal from './UserDetailsModal';
import {  toast } from "react-toastify";
import { addReview } from '../features/productSlice'
import PulseLoader from "react-spinners/PulseLoader";


function AddReview({btnTitle , btnStyle , product}) {
    const productId = product?._id;
    const dispatch = useDispatch()
    const global = useSelector((state) => state.global)
    const auth = useSelector((state) => state.auth)
    const [user_data, setuser_data] = useState({})
    console.log(user_data.firstName)

        const[reviewErr , setReviewErr] = useState()
        const [selectedRating, setSelectedRating] = useState(null)
        const [hoveredRating, setHoveredRating] = useState(null)
        const [inputText , setInputText] = useState('')
    const [openModal, setOpenModal] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [openUserDetailModal, setOpenUserDetailModal] = useState(false)
    const {products } = useSelector((state) => state.products)
    const productt = products[0]
    const ratings = Array(5).fill(0);
    const ratingClrs = {
        orange : "orange",
        gray :   "gray"
    }

const customStyles = {
    content: {
      top: '50%',
      left: '50%',
      right: 'auto',
      bottom: 'auto',
      width : '90%',
      minHeight : '40vh' ,
      overflow : 'hidden',
      maxWidth: '45rem',
      maxHeight : '80vh' ,
      boxShadow : "0px 0px 12px gray",
      zIndex : "4" ,
      marginRight: '-50%',
      transform: 'translate(-50%, -50%)',
    },
  };

const openModalFunc = () =>{
    setOpenModal(true)
}

const closeModalFunc = () =>{
    setOpenModal(false)
}

const handleSubmit = async() =>{
    setIsLoading(true)
    const reviewData = {
        userId : auth.userId,
        reviewText : inputText,
        rating : selectedRating,
        firstName : auth.user.firstName,
        productId : productId
    }
    console.log(user_data.firstName)
    if(!auth.isAuthanticated){
        return window.location = '/login'
      }
        if(inputText !== ''  && selectedRating !== null ){
        // const res =await axios.post(`https://buyandgrab-serverv.onrender.com/api/v1/product/add_review` , reviewData)
        // dispatch(addReview(reviewData))
        if(!user_data.firstName){
            setHoveredRating(null)
            setInputText('')
            toast.warn("Please Provide FirstName and LastName  !");
            setSelectedRating(null)
            setIsLoading(false)
            closeModalFunc()
         return   setOpenUserDetailModal(true)
        }
        // if(productt._id){
        //     setHoveredRating(null)
        //     setInputText('')
        //     toast.success("Review Added !");
        //     setSelectedRating(null)
        //     closeModalFunc()
        // }else{
        //         toast.success("Review Updated  !");
        //     closeModalFunc()
        // }
        dispatch(addReview(reviewData))
        }else{
        setReviewErr('Fill All Field Properly !')
        }



    setIsLoading(false)
}

const onStarClick = (value) => {
    setSelectedRating(value)
}

const onStarHover = value =>{
    setHoveredRating(value)
}

const getUser_data = async() =>{
    const user_data = await axios.get("http://localhost:8000/user/infobytoken" , {headers : {jwt_token : auth.user.token}})
    console.log(user_data)
    setuser_data(user_data.data)
    return user_data

}

useEffect(()=>{
    getUser_data()
},[])


  return (
    <div>
        <div className="flex flex-row">
        <button onClick={openModalFunc} className={btnStyle}>{btnTitle}</button>
        </div>
    <ReactModal
    isOpen={openModal}
    ariaHideApp={false}
    contentLabel="Add Review"
    onRequestClose={closeModalFunc}
    style={customStyles}
    >
    <div className="absolute right-7 top-3 cursor-pointer py-2 px-3 bg-white" onClick={closeModalFunc}><FaTimes size={27}/></div>
    <div className="content py-2  ">
        <div className="flex flex-row justify-center my-6">

        {ratings.map( (_, ind) => (
             <FaStar key={ind}  color={(selectedRating || hoveredRating) > ind ? ratingClrs.orange : ratingClrs.gray} size={32}
             onMouseOver={()=>{onStarHover(ind+1)}}
             onClick={()=> onStarClick(ind+1)}
             onMouseLeave={()=>{setHoveredRating(null)}}
             className="ml-2"/> 

        ))}
          
        </div>

        <div className="textArea">
            <textarea name="reviewText" id="" className='border-2 w-9/12 mx-auto block h-24 mt-5 py-3 px-3 rounded-md outline-none' placeholder='Post Your Review Here !!' onChange={(e)=>{setInputText(e.target.value)}} value={inputText}></textarea>
        </div>
        <div className="flex flex-col justify-center mt-5">
            <button className='themeClrBg rounded-md text-white w-32 mx-auto font-bold py-1 px-4' onClick={handleSubmit}>{isLoading ? ( <PulseLoader
        color={"white"}
        loading={isLoading}
        size={10}
        className={"pt-1"}
        aria-label="Loading Spinner"
        data-testid="loader"
      />) : "Submit"}
          
            </button>
            <p className="text-center text-sm text-red-600 mt-3">{reviewErr}</p>
            
        </div>
    </div>

    </ReactModal>
            {openUserDetailModal ? <UserDetailsModal/> : ""}
    </div>
  )
}

export default AddReview