const express = require('express');
const router = express.Router();
const {
    getAdminLoginPage,
    getStudentLoginPage,
    loginAdmin,
    loginStudent,
    getStudentRegisterPage,
    registerStudent,
    logoutUser
} = require('../controllers/authController');

router.get('/login/admin', getAdminLoginPage);
router.post('/login/admin', loginAdmin);
router.get('/login/student', getStudentLoginPage);
router.post('/login/student', loginStudent);
router.get('/register/student', getStudentRegisterPage);
router.post('/register/student', registerStudent);
router.get('/logout', logoutUser);

module.exports = router;
