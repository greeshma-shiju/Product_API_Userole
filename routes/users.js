const express = require('express') 
const router = express.Router();
const{createUser,login}=require('../controllers/users')
// router.post('/',createUser);
router.post('/auth/signup', createUser); 
router.post('/auth/login',login);
module.exports=router;