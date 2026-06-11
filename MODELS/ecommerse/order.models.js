import mongoose from "mongoose";


const oderItemSchema  =  new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref :"Product"
    },

    qunatity:{
        type:Number,
        required:true
    }
})


const  OrderSchema = new mongoose.Schema({
    Orderprice:{
        type:Number,

        required:true

    },

    customer:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Users"
    },
    oderItmes:{
        type : [oderItemSchema]
    },


    address:{
        type:String,
        required:true,
    },

    status:{
        type :String,
        enum : ["PENDING", "CANCELLED", "DELIVERED"],
        default : "PENDING"
    }
}, {timestamps:true })




export const  order =  new mongoose.model("Oder", OrderSchema)