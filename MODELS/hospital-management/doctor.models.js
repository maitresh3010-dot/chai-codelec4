import mongoose from "mongoose";


const doctorSchema =  new  mongoose.Schema({
    name:{
        type: String,
        required:true
    },

    salry:{
       type: String,
        required:true 
    },


    qualication:{
        type: String,
        required:true
    },

    expirienceinYear:{
        type: Number,

        default:0,
        required:true
    },

    workIn:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Hospital"
    },],



},{timestamps:true})




export const  doctor  =  mongoose.model("Doctor", doctorSchema)