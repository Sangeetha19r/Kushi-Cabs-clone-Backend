const User=require("../Model/User");
const asynHandler=require("express-async-handler");
const bcrypt=require("bcryptjs");
const {genToken}=require("../Utils/GenToken");
const {sendMail}=require("../Middleware/SendMail");
const Token=require("../Model/Token");
const crypto = require('crypto');


//register
exports.register=asynHandler(async(req,res)=>{
    const{name2,email,mobileno,password,confirmpassword}=req.body;
    let existingUser=await User.findOne({email});
    console.log(name2,email,password,mobileno)

    if(existingUser){
      return res.status(409).json({
        message:"User already exists"
      });
    }
    let newUser=await User.create({
      name2,email,mobileno,password
    });
    let token=await genToken(newUser._id);
    if(!token){
        await User.deleteOne({_id: newUser._id});
    }

    newUser=await User.findById(newUser._id).select({password:0});
    res.status(200).json({
        status:"Success",
        data:newUser,
        token
 } )
});


//Login

exports.login=asynHandler(async(req,res)=>{
    const{email,password}=req.body;
    let existingUser=await User.findOne({email});

    if(!existingUser || !(await existingUser.comparePassword(password, existingUser.password))){
      let err = new Error("No user found , Please Register");
      // next(err);
    };
    existingUser=await User.findById(existingUser._id).select({password:0});
    let token=await genToken(existingUser._id);
    res.status(200).json({
        status:"Sucess",
        data:existingUser,
        token
    })
});

//to reset the password
exports.setNewPassword=async(req,res)=>{
    try {
        let { email, password, cPwd } = req.body;
        if (!email || !password || !cPwd) {
            return res.status(400).json({ error: "All fields are neccessary" });
        }
        // if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        //     return res.status(400).json({ error: "Invalid email format" });
        //   }
          
      if (password !== cPwd) {  
        return res
          .status(400)
          .json({ error: "New Password and confirm password don't match" });
      }

           // encrypting the password...
           const saltRounds = 10;
           await bcrypt
             .hash(password, saltRounds)
             .then((hash) => {
               password = hash;
             })
             .catch((error) => {
               console.log(error);
               return res
                 .status(400)
                 .json({ error: "password encryption problem..." });
             });
             const isLogin = await User.findOneAndUpdate(
                { email: email},
                { $set: { password: password } },
                { new: true }
              );
              if (!isLogin) {
                return res
                  .status(400)
                  .json({ error: "The password is not being changed" });
              }
              return res
        .status(200)
        .json({ success: "Your password has been changed." });
        
    } catch (error) {
        console.error(error);
    }
}



const bcryptSalt = process.env.BCRYPT_SALT;
const clientURL = process.env.CLIENT_URL;

exports.requestPasswordReset = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({
      message:"User doesn't exists"
    })
  }

  let token = await Token.findOne({ userId: user._id });
  if (token) await token.deleteOne();

  let resetToken = crypto.randomBytes(32).toString("hex");
  const hash = await bcrypt.hash(resetToken, Number(bcryptSalt));

  await new Token({
    userId: user._id,
    token: hash,
    createdAt: Date.now(),
  }).save();

  const link = `${clientURL}/passwordReset?token=${resetToken}&id=${user._id}`;

sendMail  (user.email, link); // Assuming sendMail function sends the reset email

  return { link };
};


