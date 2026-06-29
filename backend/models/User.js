const mongoose = require('mongoose');  
const userSchema = new mongoose.Schema({  
email: { type: String, required: true, unique: true },  
password: { type: String, required: true },  
role: { type: String, enum: ['student', 'school'], required: true },  
name: String,  
studentId: String,  
class: String,  
grades: { math: Number, science: Number, english: Number },  
attendance: Number,  
notes: String  
});  
module.exports = mongoose.model('User', userSchema); 
