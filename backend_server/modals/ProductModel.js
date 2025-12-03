import mongoose from "mongoose";


const productSchema = mongoose.Schema({
    title : {type : String, required : true},
    image : {type : String, required : true},
    hoverImage : {type : String},
    description  : {type : String, required : true},
    price  : {type : Number, required : true},
    quantityInStore  : {type : Number},
    gallary : [
        {url : String}
    ],
    availabilityInStore  : {type : Boolean},
    colours :[
        {
        value : String
        }
    ],
    sizes :[
        {
        value : String
        }
    ],
    specifications :[
        {
        name : {type : String , default : ""},
        value : {type : String , default : ""},
        heading : {type : String , default : ""}
        },
    ],
    rating  : {
        ratingCount : {type : Number , default : 0},
        ratings : {type : Number , default : 0}
    },
    category : {type: String , default : "New"},
    categoryRef : {type : mongoose.Schema.Types.ObjectId, ref : "categorie"},
    subCategory : {type: String , default : ""},
    stock :  { type : String , default : "Available"},
    stockQty :  { type : Number , default : 1},
    reviews : [
        {
            userId :  {type: mongoose.Schema.Types.ObjectId  , ref : "user"},
            firstName :  {type: String , default : ""},
            reviewText :  {type: String , default : ""},
            rating : {type : Number , default : 0},
        }
    ]
})

const  productModule = mongoose.model('product' , productSchema)

export default productModule