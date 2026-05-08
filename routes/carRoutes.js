const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const auth = require("../middleware/authMiddleware");
const { getCars, addCar, deleteCar, updateCar, getCarCount } =
  require("../controllers/carController");

router.post("/", auth, upload.single("image"), addCar);
router.get("/", getCars);

router.put("/:id", auth, upload.single("image"), updateCar);

router.delete("/:id", auth, deleteCar);
module.exports = router;
router.get("/count", auth, getCarCount);
