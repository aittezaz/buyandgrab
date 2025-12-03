import mongoose  from "mongoose";

const orderSchema = mongoose.Schema({
    products : [
        {
            productId : {type : mongoose.Schema.Types.ObjectId , ref : "product"},
            qty : Number,
        }
    ],
    coupon : {
        type : String , default : ""
    },
    totalAmount : Number,
    couponApplied : Boolean,
    paid : {type : Boolean , default : false},
    status : {type : String , default : "pending"},
    user : {type: mongoose.Schema.Types.ObjectId , ref : 'user'},
    createdAt : { type : Date , default : Date.now()}
})



const orderModel = mongoose.model("order" ,orderSchema)

export default orderModel