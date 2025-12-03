import mongoose from "mongoose";

const couponSchema = mongoose.Schema({
    code : {type : String , required : true},
    amount  : {type : Number , required : true},
    isValid : Boolean
    
})

const couponModal = mongoose.model("coupon" ,couponSchema)

export default couponModal