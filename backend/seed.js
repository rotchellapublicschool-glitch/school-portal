const mongoose = require('mongoose');  
const bcrypt = require('bcryptjs');  
const User = require('./models/User');  
require('dotenv').config();  
mongoose.connect(process.env.MONGO_URI).then(async () => {  
await User.deleteMany({});  
await User.create({ email: 'admin@school.com', password: await bcrypt.hash('admin123', 10), role: 'school', name: 'Principal Sharma' });  
await User.create({ email: 'rahul@school.com', password: await bcrypt.hash('student123', 10), role: 'student', name: 'Rahul Kumar', studentId: 'STU001', class: '10A', grades: { math: 85, science: 90, english: 88 }, attendance: 95, notes: 'Good progress' });  
await User.create({ email: 'priya@school.com', password: await bcrypt.hash('student123', 10), role: 'student', name: 'Priya Singh', studentId: 'STU002', class: '10B', grades: { math: 92, science: 88, english: 95 }, attendance: 98, notes: 'Excellent' });  
console.log('Test accounts created!'); process.exit();  
}).catch(err => { console.log(err); process.exit(); }); 
