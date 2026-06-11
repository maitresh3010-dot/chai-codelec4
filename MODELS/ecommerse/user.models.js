import mongoose  from "mongoose";


const  UserSchema =  new mongoose.Schema({
    name:{
        type: String,
        required : true , 
        unique : true,
        lowercase : [true, "it must be lowercase"]
        
    },

    email:{
        type: String,
        required : true , 
        unique : true,
        lowercase : [true, "it must be lowercase"]
        
    },
    password : {
        type : String, 
        unique : true , 
        
        required: true,
        lowercase :[true ,"must containg the upper case"]

    }

},{timestamps:true})



export const user =  mongoose.model("Users", UserSchema)