
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// User routes
router.get("/profile", protect, userController.getProfile);

router.put("/profile", protect, userController.updateProfile);

router.put("/change-password", protect, userController.changePassword);

// Admin routes
router.get("/", protect, admin, userController.getAllUsers);

router.patch("/:id/activate", protect, admin, userController.activateUser);

router.patch("/:id/deactivate", protect, admin, userController.deactivateUser);

module.exports = router;