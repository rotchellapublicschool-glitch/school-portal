const router = require('express').Router();  
const auth = require('../middleware/auth');  
const User = require('../models/User');  
router.get('/me', auth(['student']), async (req, res) => {  
try {  
const user = await User.findById(req.user.id).select('-password');  
res.json(user);  
} catch(err) { res.status(500).json({ msg: 'Error' }); }  
});  
module.exports = router; 
