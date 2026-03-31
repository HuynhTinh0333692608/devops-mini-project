const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 1. Yêu cầu 3.1: Trang thông tin sinh viên
app.get('/about', (req, res) => {
    res.json({
        ho_ten: "Huynh Tinh", 
        mssv: "2251220008", 
        lop: "22CT3-NTO30103"
    });
});

// 2. Yêu cầu 3.2: Health Check
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// 3. Kết nối Database
mongoose.connect(process.env.DB_URL).then(() => console.log('DB Ket Noi Thanh Cong'));

// 4. Tạo bảng dữ liệu Công việc (Task)
const Task = mongoose.model('Task', new mongoose.Schema({ title: String }));

// API 1: Lấy danh sách công việc (GET)
app.get('/api/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// API 2: Thêm công việc mới (POST)
app.post('/api/tasks', async (req, res) => {
    const newTask = new Task({ title: req.body.title });
    await newTask.save();
    res.json(newTask);
});

app.listen(process.env.PORT, () => console.log("Backend dang chay..."));