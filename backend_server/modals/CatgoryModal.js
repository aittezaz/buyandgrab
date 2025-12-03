import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name : String,
    subCategories : [
        {type : String}
    ],
    productsInCategory : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "product"
        }
    ]
})


const  categoryModal = mongoose.model('categorie' , categorySchema)
export default categoryModal;