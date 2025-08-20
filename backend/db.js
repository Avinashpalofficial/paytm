const mongoose= required ('mongoose')
mongoose.connect('mongodb+srv://kadusingh881:DVIe8Q5D5pVRdBQU@cluster0.ikpl09h.mongodb.net/paytm')

const userSchema= new mongoose.Schema({
       username:{
         type:String,
         required:true,
         trim:true,
         minlength:3,
         maxlength:50,
         lowercase:true
       },
    firstName :{
         type: String,
         required: true,
         lowercase :true,
         trim:true,
         minlength:3,
         maxlength:10
    },

    lastName:{
        type:String,
        required:true,
        trim :true,
        lowercase:true,
        minlength: 3,
        maxlength: 5

    },
    password :{
                type:String,
                required:true,
                minlength:8

    }

})

const User = new mongoose.model("User",userSchema)

module.exports= {
    User
}