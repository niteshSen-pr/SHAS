const express = require('express');
const { createAppointment, getAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('patient'), createAppointment)
  .get(getAppointments);

router.put('/:id/status', restrictTo('doctor'), updateAppointmentStatus);

module.exports = router;
