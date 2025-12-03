const express=require('express');
const {generateNewUrl,GetClicks}  = require('../Controllers/url');
const {signUp,login}=require('../Controllers/User')


const Router=express.Router();

Router.post('',generateNewUrl)
Router.get('/click/:id',GetClicks);
Router.post('/signup',signUp);

 

module.exports=Router;