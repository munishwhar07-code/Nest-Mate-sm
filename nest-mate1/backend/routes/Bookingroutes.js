const express = require("express");
const router  = express.Router();
const {
  bookRoom,
  vacateRoom,
  getAllBookings,
  getStudentBookings,
  getBookingById,
} = require("../controller/Bookingcontroller");

router.get("/",                        getAllBookings);
router.get("/:id",                     getBookingById);
router.get("/student/:phone",          getStudentBookings);
router.post("/",                       bookRoom);
router.patch("/:id/vacate",            vacateRoom);



module.exports = router;