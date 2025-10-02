const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getDashboard,
    getComplaintsPage,
    createComplaint
} = require('../controllers/studentController');

router.use(protect, authorize('student'));

router.get('/dashboard', getDashboard);
router.route('/complaints').get(getComplaintsPage).post(createComplaint);

module.exports = router;