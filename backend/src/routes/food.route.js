const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const foodController = require("../controllers/food.controller");
const multer = require("multer");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
});
// add food item  --> POST /api/food/  [protected]
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood
);

// get all food items  --> GET /api/food/  [public]
router.get("/", authMiddleware.authUserMiddleware, foodController.getAllFood);

// to like a food item --> POST /api/food/like [protected]
router.post(
  "/like",
  authMiddleware.authUserMiddleware,
  foodController.likeFood
);

// to save a food item --> POST /api/food/save [protected]

router.post(
  "/save",
  authMiddleware.authUserMiddleware,
  foodController.saveFood
);
// to get all the saved food items of a user --> GET /api/food/save [protected]
router.get(
  "/save",
  authMiddleware.authUserMiddleware,
  foodController.getSavedFoodItems
);

module.exports = router;
