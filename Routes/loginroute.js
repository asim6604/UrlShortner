const express=require('express');
const {generateNewUrl,GetClicks}  = require('../Controllers/url');
const {signUp,login}=require('../Controllers/User');
const loginRouter=express.Router();
loginRouter.post('/login',login)
module.exports={loginRouter};