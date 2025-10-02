const Student = require('../models/studentModel');
const Room = require('../models/roomModel');
const Complaint = require('../models/complaintModel');
const Fee = require('../models/feeModel');

exports.getDashboard = async (req, res) => {
    try {
        const totalStudents = await Student.estimatedDocumentCount();
        const totalRooms = await Room.estimatedDocumentCount();
        const pendingComplaints = await Complaint.countDocuments({ status: 'Pending' });
        const pendingFees = await Fee.countDocuments({ status: 'Unpaid' });

        res.render('admin/dashboard', {
            stats: { totalStudents, totalRooms, pendingComplaints, pendingFees }
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.getStudentsPage = async (req, res) => {
    try {
        const students = await Student.find();
        res.render('admin/students', { students });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.addStudent = async (req, res) => {
    try {
        // Placeholder for adding a student
        res.redirect('/admin/students');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.assignRoom = async (req, res) => {
    try {
        // Placeholder for assigning a room
        res.redirect('/admin/students');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.getRoomsPage = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.render('admin/rooms', { rooms });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.addRoom = async (req, res) => {
    try {
        // Placeholder for adding a room
        res.redirect('/admin/rooms');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.getComplaintsPage = async (req, res) => {
    try {
        const complaints = await Complaint.find();
        res.render('admin/complaints', { complaints });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.updateComplaintStatus = async (req, res) => {
    try {
        // Placeholder for updating complaint status
        res.redirect('/admin/complaints');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};
