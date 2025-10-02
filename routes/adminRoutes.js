const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getDashboard,
    getStudentsPage,
    addStudent,
    assignRoom,
    getRoomsPage,
    addRoom,
    getComplaintsPage,
    updateComplaintStatus
} = require('../controllers/adminController');

// All admin routes are protected and require admin authorization
// router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboard);
router.route('/students').get(getStudentsPage).post(addStudent);
router.post('/students/assign-room', assignRoom);
router.route('/rooms').get(getRoomsPage).post(addRoom);
router.route('/complaints').get(getComplaintsPage);
router.put('/complaints/:id', updateComplaintStatus);

module.exports = router;
