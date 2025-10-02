const Student = require('../models/studentModel');
const Complaint = require('../models/complaintModel');
const Fee = require('../models/feeModel');

exports.getDashboard = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id }).populate('room');
        const fees = await Fee.find({ student: student._id });
        const complaints = await Complaint.find({ student: student._id });
        res.render('student/dashboard', { student, fees, complaints });
    } catch (err) {
        res.status(500).send("Server Error");
    }
};

exports.getComplaintsPage = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        const complaints = await Complaint.find({ student: student._id });
        res.render('student/complaints', { complaints });
    } catch (err) {
        res.status(500).send("Server Error");
    }
};

exports.createComplaint = async (req, res) => {
    const { title, description } = req.body;
    try {
        const student = await Student.findOne({ user: req.user._id });
        const newComplaint = new Complaint({
            student: student._id,
            title,
            description,
        });
        await newComplaint.save();
        res.redirect('/student/complaints');
    } catch (err) {
        res.status(500).send("Server Error");
    }
};