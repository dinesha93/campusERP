const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const students = [
    {
        id: 1,
        username: "dinesh",
        password: "1234",
        name: "Dinesh A",
        department: "Information Technology",
        year: "3rd Year",
        rollNo: "IT2024XXX",
        email: "dinesh@example.com",
        cgpa: 8.11
    }
];

const dashboard = {
    attendance: {
        percentage: 86,
        present: 172,
        absent: 28
    },
    credits: 94,
    assignments: {
        total: 12,
        submitted: 8,
        pending: 4
    },
    timetable: [
        {
            time: "09:00 AM",
            subject: "Cloud Computing",
            room: "Room 302",
            faculty: "Dr. Kumar"
        },
        {
            time: "11:00 AM",
            subject: "Java Programming",
            room: "Lab 04",
            faculty: "Prof. Arun"
        },
        {
            time: "02:00 PM",
            subject: "Database Management",
            room: "Room 205",
            faculty: "Dr. Priya"
        },
        {
            time: "03:30 PM",
            subject: "Artificial Intelligence",
            room: "Room 301",
            faculty: "Prof. Raj"
        }
    ],
    announcements: [
        {
            title: "Internal Exam Schedule",
            message: "Internal examination schedule has been published."
        },
        {
            title: "Placement Training",
            message: "Placement training starts next Monday."
        },
        {
            title: "Hackathon Registration",
            message: "Registration is open for the campus hackathon."
        }
    ]
};

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Campus ERP Backend is running",
        api: "http://localhost:5000/api/dashboard"
    });
});

app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    const student = students.find(
        user => user.username === username && user.password === password
    );

    if (!student) {
        return res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }

    res.json({
        success: true,
        message: "Login successful",
        student: {
            id: student.id,
            name: student.name,
            department: student.department,
            year: student.year,
            rollNo: student.rollNo,
            email: student.email,
            cgpa: student.cgpa
        }
    });
});

app.get("/api/student/:id", (req, res) => {
    const student = students.find(
        user => user.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.json({
        id: student.id,
        name: student.name,
        department: student.department,
        year: student.year,
        rollNo: student.rollNo,
        email: student.email,
        cgpa: student.cgpa
    });
});

app.get("/api/dashboard", (req, res) => {
    res.json({
        success: true,
        data: dashboard
    });
});

app.get("/api/attendance", (req, res) => {
    res.json({
        success: true,
        attendance: dashboard.attendance
    });
});

app.get("/api/timetable", (req, res) => {
    res.json({
        success: true,
        timetable: dashboard.timetable
    });
});

app.get("/api/announcements", (req, res) => {
    res.json({
        success: true,
        announcements: dashboard.announcements
    });
});

app.listen(PORT, () => {
    console.log("=================================");
    console.log("Campus ERP Backend Started");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("=================================");
});
