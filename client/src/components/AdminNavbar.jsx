import {useState} from 'react'
import AdminSidebar from './AdminSidebar'
import {CgMenuLeft} from 'react-icons/cg'
import {FiLogOut} from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { loggedOut } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'


export default function AdminNavbar({setViewSidebar}) {

  const dispatch = useDispatch()
const navigate = useNavigate()
  
function handleLogOut (){
  dispatch(loggedOut())
  navigate("/")
}
  return (
    <>
    <div className=" flex flex-row justify-between py-4 bg-white shadow-lg shadow-blue-200  px-5">
        <div className="flex sm:hidden"  onClick={()=>{setViewSidebar(true)}}><CgMenuLeft size={28}/></div>
        <div className="text-cyan-800 font-bold">BuyAndGrab</div>
        <button onClick={(e)=>{handleLogOut()}} className=" " > <FiLogOut size={27} color={'red'} /></button>
    </div>
    </>
  )
}
