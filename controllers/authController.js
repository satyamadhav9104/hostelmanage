const User = require('../models/userModel');
const Student = require('../models/studentModel');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

exports.getAdminLoginPage = (req, res) => {
    res.render('admin/login', { error: req.query.error || null });
};

exports.getStudentLoginPage = (req, res) => {
    res.render('student/login', { error: req.query.error || null });
};

exports.getStudentRegisterPage = (req, res) => {
    res.render('student/register', { error: req.query.error || null });
};

exports.registerStudent = async (req, res) => {
    const { name, email, rollNumber, phone, password } = req.body;

    if (!name || !email || !rollNumber || !phone || !password) {
        return res.redirect('/auth/register/student?error=Please fill in all fields');
    }

    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.redirect('/auth/register/student?error=User already exists');
        }

        const user = new User({
            email,
            password,
            role: 'student'
        });
        await user.save();

        const student = new Student({
            name,
            rollNumber,
            email,
            phone,
            user: user._id
        });
        await student.save();

        user.studentProfile = student._id;
        await user.save();

        const token = generateToken(user._id);
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000, // 1 day
        });

        res.redirect('/student/dashboard');
    } catch (error) {
        res.redirect(`/auth/register/student?error=${error.message}`);
    }
};

exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, role: 'admin' });
        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id);
            res.cookie('token', token, {
                httpOnly: true,
                maxAge: 24 * 60 * 60 * 1000, // 1 day
            });
            res.redirect('/admin/dashboard');
        } else {
            res.redirect('/auth/login/admin?error=Invalid credentials');
        }
    } catch (error) {
        res.redirect('/auth/login/admin?error=An error occurred');
    }
};

exports.loginStudent = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, role: 'student' });
        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id);
            res.cookie('token', token, {
                httpOnly: true,
                maxAge: 24 * 60 * 60 * 1000, // 1 day
            });
            res.redirect('/student/dashboard');
        } else {
            res.redirect('/auth/login/student?error=Invalid credentials');
        }
    } catch (error) {
        res.redirect('/auth/login/student?error=An error occurred');
    }
};

exports.logoutUser = (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.redirect('/');
};
