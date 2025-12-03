import express from "express";
const userRouter = express.Router()
import userModel from "../modals/Usermodel.js";
import productModule from "../modals/ProductModel.js";
import { checkIsAdmin, isAuthToken } from "../middlewares/auth.js";


userRouter.get("/info/:id" , async(req ,res) =>{
    const{ id } = req.params
    try {
        const user = await userModel.findById(id)
    // console.log(user)
    res.json(user)
    } catch (error) {
        res.json({error})
    }

})
userRouter.get("/infobytoken" ,  isAuthToken, async(req ,res) =>{
  console.log(req.user)
  res.json(req.user)
})


userRouter.get("/admin" ,  checkIsAdmin, async(req ,res) =>{
  res.json(req.user)
})



userRouter.get("/:id/showOrders" , async(req ,res) =>{
    const{ id } = req.params
    const user = await userModel.findById(id).populate({path : "orders" , populate : {path : "products.productId"}})
    console.log(user)
    res.json(user)

})



userRouter.post("/update" , async(req ,res) =>{
    
    console.log(req.body)
    const{ _id  , firstName  ,lastName , phone , city , zipCode , profilePic , address } = req.body
    const user = await userModel.findById(_id)
    user.firstName =  firstName;
    user.phone = phone;
    user.city = city;
    user.zipCode = zipCode;
    user.profilePic = profilePic
    user.address = address;
    user.lastName = lastName
    await user.save()
    res.json(user)

})

userRouter.get("/delete/:id" , async(req ,res) =>{
    const {id} = req.paramsc
  await userModel.findByIdAndDelete(id)
    res.status(201).send('user deleted !')

})

export default userRouter