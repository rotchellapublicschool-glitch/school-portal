const router = require('express').Router();  
const bcrypt = require('bcryptjs');  
const jwt = require('jsonwebtoken');  
const User = require('../models/User');  
router.post('/login', async (req, res) => {  
try {  
const user = await User.findOne({ email: req.body.email });  
if (!user) return res.status(400).json({ msg: 'User not found' });  
const isMatch = await bcrypt.compare(req.body.password, user.password);  
if (!isMatch) return res.status(400).json({ msg: 'Wrong password' });  
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });  
res.json({ token, role: user.role, redirect: user.role === 'student' ? '/student.html' : '/school.html' });  
} catch(err) { res.status(500).json({ msg: 'Server error' }); }  
});  
module.exports = router; 
