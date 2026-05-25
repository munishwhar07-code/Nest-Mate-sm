const express = require("express");
const router  = express.Router();
const {
  getAllPGs,
  getPGById,
  createPG,
  updatePG,
  deletePG,
  seedPGs,
} = require("../controller/Pgcontroller");

router.get("/",          getAllPGs);
router.get("/seed",      seedPGs);      // GET /api/pgs/seed — dev only
router.get("/:id",       getPGById);
router.post("/",         createPG);
router.put("/:id",       updatePG);
router.delete("/:id",    deletePG);

module.exports = router;