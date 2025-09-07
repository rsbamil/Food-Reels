const express = require("express");
const authController = require("../controllers/auth.controller");
const router = express.Router();

// user auth APIs
// register route
router.post("/user/register", authController.userRegister);

// login route
router.post("/user/login", authController.userLogin);

// logout route
router.get("/user/logout", authController.userLogout);

// Food Partner auth APIs
router.post("/food-partner/register", authController.registerFoodPartner);

router.post("/food-partner/login", authController.foodPartnerLogin);

router.get("/food-partner/logout", authController.logoutFoodPartner);
module.exports = router;
