const nodemailer=require("nodemailer");

const sendMail=async(email,link)=>{
    try {
        const transporter=nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.NODE_SENDER_MAIL,
                pass:process.env.NODE_SENDGRID_KEY,
            },
            port:465,
            host:"gsmtp.gmail.com",
        });

        let mailoptions={
            from:process.env.NODE_SENDER_MAIL,
            to:email,
            subject:"Password Reset Link",
            html:`<p>Reset Link ${link}</p> `
        }
        transporter.sendMail(mailoptions,function(error,info){
            if(error){
                console.log(error.message); 
            }else{
                console.log("Email sent:"+ info.response);  
            }
        })
    } catch (error) {
        console.error(error)
    }
};

module.exports={sendMail};