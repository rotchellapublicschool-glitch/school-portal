const jwt = require('jsonwebtoken');  
module.exports = function(roles = []) {  
return function(req, res, next) {  
const token = req.header('Authorization');  
if (!token) return res.status(401).json({ msg: 'No token' });  
try {  
const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);  
req.user = decoded;  
if (roles.length && !roles.includes(decoded.role)) return res.status(403).json({ msg: 'Forbidden' });  
next();  
} catch(err) { res.status(401).json({ msg: 'Invalid token' }); }  
}} 
