import mongoose from "mongoose";


const patitentschema =  new mongoose.Schema({
    name:{
        type:String,
        required:true
    },


    Diagonsedwith:{
        type :String,
        required:true
    },

    address:{
        type:String,
        required:true
    },

    bloodGroup:{
        type:String,
        enum:['A+', 'B+', 'AB+','O+','A-','B-', 'AB-', 'O-'],
        required:true
    },


    gender:{
        type:String,
        enum:['MALE', 'FEMALE', 'OTHER'],
        required: true
    },

    addmitedIn:{
        type: mongoose.Schema.Types.ObjectId,
         ref:"Hospital"
    }

    
},{timestamps:ture})



export  const   patient  =  mongoose.model("Paitent", patitentschema)