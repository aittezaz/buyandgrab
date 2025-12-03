import mongoose from "mongoose";
import JWT from 'jsonwebtoken'
import DBConnection from "../db/dbConnection.js";


const userSchema = mongoose.Schema({
    username : String,
    firstName : String,
    lastName : String,
    email : {type : String , required : true , unique : true} ,
    phone : String,
    city : String,
    profilePic : String,
    zipCode : String,
    googleId : String,
    address : String,
    orders : [{type: mongoose.Schema.Types.ObjectId , ref : "order"}],
    password : String,
    isActive : {type : Boolean , default : true},
    isAdmin : {type : Boolean , default : false},
    otp_verified : Boolean,
    otp : String,
    tokens : [{
        token : String,
    }],
    createdAt : {type:Date , default : Date.now()}
})


userSchema.methods.AuthUser = async function(){
    const token = JWT.sign({_id : this._id} , 'mysuperSecret' , {expiresIn: "7h"})
    this.tokens = this.tokens.concat({token : token})
    await this.save()
    return token;
}

const userModel = mongoose.model('user' , userSchema)
export default userModel;