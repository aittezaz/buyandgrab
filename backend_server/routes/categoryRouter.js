import express from "express";
const categoryRouter = express.Router()
import categoryModal from '../modals/CatgoryModal.js'

categoryRouter.get("/" , async(req ,res) =>{
const data = await categoryModal.find()   
res.json(data)
})


export default categoryRouter