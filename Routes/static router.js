const express = require('express');
const urls = require('../Models/urls');
const Router = express.Router();
const {authorize}=require('../auth')

Router.get('/url', async (req, res) => {


 
 if(!req.user){
  return res.redirect('/login');
 }
    const userId = req.user.id; // assuming you have an authentication middleware that sets req.user
    const userUrls = await urls.find({createdBy :userId });

  
    return res.render("home", {
      urls: userUrls
    });
  });

Router.get('/signup', (req, res) => { 
    res.render('Signup'); 
});

Router.get('/login', (req, res) => {
 
    res.render('Login');
  });

module.exports = Router;