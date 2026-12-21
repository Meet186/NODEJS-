const express = require("express");
const router = express.Router();
const {handleUserSingup, handleUserlogin} = require("../controllers/user");
router.post("/", handleUserSingup);
router.post("/login", handleUserlogin);


module.exports = router;