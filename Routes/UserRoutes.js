const express=require("express");
const router=express.Router();
const userController=require("../Controllers/UserControllers");
const auth=require("../Middleware/auth")


router.post("/register",userController.register);

router.post("/admin-login",userController.login);

router.put("/resetpassword",userController.setNewPassword);

// Route to request password reset
router.post("/forgotpassword",async (req, res) => {
    const { email } = req.body;
  
    try {
      // Request password reset (assuming requestPasswordReset function handles this logic)
      const { link } = await userController.requestPasswordReset(email);
  
      res.status(200).json({
        status: "Success",
        message: "Password reset link sent successfully",
        link: link,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Password reset request failed" });
    }
  });


module.exports=router;