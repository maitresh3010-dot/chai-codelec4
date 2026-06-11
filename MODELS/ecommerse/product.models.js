import  mongoose  from "mongoose";
  
const productSchema =  new mongoose.Schema({
    name:{
        type : String,

        required:true, 

    },
    description:
    {
        type : String,

        required:true, 

    },

    productImage:{
        type:String,
        

    },

    price:{
        type: Number,

        default:0
    },

    stock:{
        defualt:0,
        type:Number
    },

    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref :  "Category",
        required:true
    },

    ownerShip:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Users",
        reqired:true
    }
}, {timestamps:true })




export const  porduct =  mongoose.model("Product", productSchema)