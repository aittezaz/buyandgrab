import express from 'express'
import DBConnection from '../db/dbConnection.js';
import productModule from "../modals/ProductModel.js";
import catgoryModal from "../modals/CatgoryModal.js";
import couponModal from '../modals/CoupensModal.js';
import OrdersModel from '../modals/OrdersModel.js';
import orderModel from '../modals/OrdersModel.js';
import userModel from '../modals/Usermodel.js';
import { isAuthToken } from '../middlewares/auth.js';
const apiRouter = express.Router()


apiRouter.get('/' , async(req ,res)=>{
    const products = await productModule.find();
   
    res.json(products)

})


apiRouter.get('/random_product' , async(req ,res)=>{
    const products = await productModule.aggregate([{$sample : {size : 1}}])
    res.json(products[0])

})


apiRouter.post('/add_new', async(req ,res) =>{
    try {
        let categoryFound = await catgoryModal.findOne({name : req.body.category})
        let catId;
        if(categoryFound){
                catId = categoryFound._id
        }else{
            const newCat = new catgoryModal({
                name : req.body.category
            })
     categoryFound = await newCat.save()
            if(categoryFound){
                catId = categoryFound._id
            }
        }
        const d = new productModule({
            title : req.body.name,
            image : req.body.image,
            hoverImage : req.body.hoverImage,
            description : req.body.description,
            price : req.body.price,
            gallary : req.body.gallary,
            category: req.body.category,
            categoryRef: catId,
            subCategory : req.body.subCategory,
            colours : req.body.colours,
            sizes : req.body.sizes,
            specifications : req.body.specifications
        })
        const saved_d = await d.save()  
        // categoryFound.productsInCategory.push(saved_d._id)
        categoryFound.productsInCategory.indexOf(saved_d._id) === -1 &&  categoryFound.productsInCategory.push(saved_d._id);
        categoryFound.subCategories.indexOf(req.body.subCategory) === -1 &&  categoryFound.subCategories.push(req.body.subCategory);
        // categoryFound.subCategories.push(req.body.subCategory)
        await categoryFound.save()
        res.send(saved_d)
    } catch (error) {
        console.log(error)
    }
   
})


apiRouter.get('/product/:id' ,async(req ,res) =>{
    const id = req.params.id    
   try {
    const product = await productModule.findById(id)
   res.json(product)
   } catch (error) {
    res.json('NO Product found to this ID')
    console.log(error)
   }
 })




apiRouter.post('/validateCoupon' , async (req ,res) =>{
const checkCoupon = await couponModal.findOne({code : req.body.code})
res.json(checkCoupon)
})



apiRouter.post('/place_order' , isAuthToken , async (req ,res) =>{
    // return
    const {products , couponApplied  ,  totalAmount,  coupon , userId  , userInfo} = req.body
    // console.log(req.body)
    // return
    let productsArray = [];
    let productss ;
    products.forEach((item)=>{
        productss = {
            productId : item._id,
            qty : item.quantity
        }
        productsArray.push(productss)
    })


        const order  = new orderModel({
            products : productsArray , couponApplied , coupon ,  totalAmount,  user : userId , coupon
        })
  
    const saved_order = await order.save()
    const updateUser  =  await userModel.findById(userId)
    updateUser.firstName = userInfo.firstName
    updateUser.lastName = userInfo.lastName
    updateUser.orders.push(saved_order._id)
    updateUser.phone = userInfo.phone
    updateUser.city = userInfo.city
    updateUser.zipCode = userInfo.zipCode
    updateUser.address = userInfo.address
    await updateUser.save()
    res.status(201).send({success : true , order : saved_order})
})

apiRouter.post('/update/order/' , async (req ,res) =>{
    const order = await orderModel.findByIdAndUpdate(req.body._id , {status : req.body.status , paid : req.body.paid})
    res.status(201).send({success : true})
})
    

 apiRouter.post("/product/add_review" , async(req ,res) =>{
    const {userId  , rating  , reviewText ,   productId} = req.body;
    
    const userr = await userModel.findById(userId)
   
    try {
        const review = {
            userId,
            rating,
            reviewText,
            firstName : userr.firstName
        }
        const product = await productModule.findById(productId)

        const isReviewd =  product.reviews.find(rev => rev.userId == userId)
        console.log(isReviewd)
        if(isReviewd){
         isReviewd.rating = rating
         isReviewd.reviewText = reviewText
         await product.save()
        }else{
            product.reviews.push(review)
        }
        let avgRating = 0;
         product.reviews.forEach(rev => {
            avgRating += rev.rating
        })
        product.rating.ratings = avgRating/product.reviews.length
        product.rating.ratingCount = product.reviews.length
        await product.save()
        if(isReviewd){
            return res.send(product)
        }else{
             res.send(product)
        }
    } catch (error) {
        console.log(error)
    }
 })




 apiRouter.get('/category/:category' , async(req ,res) =>{
   try {
    const params = req.params;
    console.log(params.category)
    const productsByCat = await productModule.find({category : params.category })
    res.json(productsByCat)
   } catch (error) {
    console.log(error)
   }
 })

 apiRouter.get('/category/:category/:subCategory' , async(req ,res) =>{
    try {
     const params = req.params;
     console.log(params)
     const productsByCatAndSubCat = await productModule.find( {$and : [{category : params.category}, {subCategory : params.subCategory}]})
     res.json(productsByCatAndSubCat)
    } catch (error) {
     console.log(error)
    }
  })

export default apiRouter





// try {
//     const product = await productModule.findById(productId)
// const revieExists = await product.reviews.filter(review => review.userId === userId)
// console.log(revieExists)
// if(revieExists.length > 0){
//  return   res.send({yourReview : revieExists[0] , msg : "You Already Had Submitted YOur Review !"})
// }else{
//     const updatedProduct = await productModule.findByIdAndUpdate(productId,{$push : { reviews : {
//         userId : userId.toString(),
//         reviewText,
//         rating,
//         userName,
//         profilePic
//     }}})         
//     if(product.rating.ratings === 0){
//         await productModule.findByIdAndUpdate(productId , {rating : {
//             ratingCount : 1,
//             ratings : rating
//         }})
        
//     }else{
//         const previousRating = updatedProduct.reviews.reduce(function(a,b){return a + b.rating},0);
//         // const previousRating = updatedProduct.reviews.map(element => element.rating).reduce((a, b) => a + b , 0)
//         var totalRatingCount = updatedProduct.reviews.length +1;

        
//         console.log(previousRating , totalRatingCount)
//       if(updatedProduct._id){
//         await productModule.findByIdAndUpdate(productId , {rating : {
//             ratingCount :totalRatingCount,
//             ratings : Number(previousRating/totalRatingCount).toFixed(),
//         }})
//       }
//     }

   
//    }
// res.send({success : "Review Added"})

// } catch (error) {
//     console.log(error)
// }