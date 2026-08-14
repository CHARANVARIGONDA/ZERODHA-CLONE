const express=require("express");
const router=express.Router();
const SignupController=require("../controllers/SignupController");
const {Logincontroller}=require("../controllers/LoginController");
const authMiddleware=require("../middleware/authentication");
const {UserModel}=require("../models/UserModel")
router.post("/signup", SignupController);
router.post("/login",Logincontroller);
router.get("/me", authMiddleware, async (req, res) => {
  const user = await UserModel.findById(req.user.id).select("-password");

  res.json(user);
});
module.exports=router;