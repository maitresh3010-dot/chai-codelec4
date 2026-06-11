import mongoosse from "mongoose"


const UserSchema =  new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true

    },

    password:{
        type:String,
        required:true,
        unique:[true, "12 charecter and containg the small and capital letter"],
        


    },

    email:{
        type:String,
        required:true,
        unique:true
        
    }
}, )





export  const user  =  mongoosse.model("User", UserSchema)