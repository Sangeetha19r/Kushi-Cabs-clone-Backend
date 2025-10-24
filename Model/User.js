const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const validator=require("validator");

const userSchema=new mongoose.Schema({
    name2:{
        type:String,
        required:[true,'Name field is required'],
        trim:true,
        minLength:[4,'Minimum characters are 4']
    },
    email:{
        type:String,
        required:[true,'Email field is required'],
        trim:true,
        validate:[validator.isEmail,"Enter proper Email"]
    },
    mobileno:{
        type:Number,
        required:[true,"Mobile Number is required"],
        trim:true,
    },
    password:{
        type:String,
        required:[true,'Password field i required'],
        trim:true,
        minLength:[8,'Minimum characters are 8'],
    },  
},
{
    timestamps: true,
  });


//pre hook
userSchema.pre("save",async function(next){
let salt=await bcrypt.genSalt(10)
this.password=await bcrypt.hash(this.password,salt)
next()
});

//methods

userSchema.methods.comparePassword=async function(pwd,pwdDB){
    return await bcrypt.compare(pwd,pwdDB)
}

let User=mongoose.model("User",userSchema);

module.exports=User;