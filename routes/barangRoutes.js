const express = require("express");
const router = express.Router();

const barangController = require("../controllers/barangController");

router.post("/listBarang", barangController.listBarang);

router.post("/add", barangController.createBarang);

router.post("/deleteBarang/:id", barangController.deleteBarang);

router.post("/updateBarang/:id", barangController.updateBarang);

router.post("/getById/:id", barangController.getById);

module.exports = router;