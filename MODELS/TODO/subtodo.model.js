import mongoose from "mongoose"

const subtodoSchema =  new mongoose.Schema({})



 export const subtodo = mongoose.model("Subtodo",subtodoSchema)