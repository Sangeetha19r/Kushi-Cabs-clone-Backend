const express = require("express");
const router = express.Router();
const AdminController = require("../Controllers/AdminController");

router.post("/register", AdminController.register);
router.post("/adminlogin", AdminController.login);

module.exports = router;
