import express from 'express'
import { checkIsAdmin } from '../middlewares/auth.js'
import categoryModal from '../modals/CatgoryModal.js'
import couponModal from '../modals/CoupensModal.js'
const  adminRouter = express.Router()

adminRouter.get('/'  , checkIsAdmin ,(req ,res) =>{
    res.send("admin")
})

adminRouter.post('/add_coupon' , async (req ,res) =>{
   const {code , amount , isValid} = req.body
   const reqBody = new couponModal({
    code,
    amount,
    isValid
   })
const saved_reqBody = await reqBody.save()
   res.status(201).send({success : true , coupon : saved_reqBody} )
})



adminRouter.post('/add_category' , async (req ,res) =>{
   const {name  , subCategories } = req.body
   const reqBody = new categoryModal({
    name , subCategories
   })
const saved_reqBody = await reqBody.save()
   res.status(201).send({success : true , category : saved_reqBody} )
})

export default adminRouter