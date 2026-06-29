const router = require('express').Router();  
const auth = require('../middleware/auth');  
const User = require('../models/User');  
router.get('/students', auth(['school']), async (req, res) => {  
try { const students = await User.find({ role: 'student' }).select('-password'); res.json(students); } catch(err) { res.status(500).json({ msg: 'Error' }); }  
});  
router.get('/search', auth(['school']), async (req, res) => {  
try { const q = req.query.q; const students = await User.find({ role: 'student', $or: [{ name: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }, { studentId: { $regex: q, $options: 'i' } }] }).select('-password'); res.json(students); } catch(err) { res.status(500).json({ msg: 'Error' }); }  
});  
module.exports = router; 
