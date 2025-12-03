const users=require('../Models/auth')
const {v4:uuidv4}=require('uuid');
const { setuser, getuser } = require('../auth');


async function signUp(req,res){
    try {
       const name=req.body.Name;
       const email=req.body.Email;
    const password=req.body.Password
        console.log(req.body);
        await users.create({
            Name:name,
            Email:email,
            Password:password,
            
        })
        return res.redirect('/login');
    
        
    } catch (error) {
        return res.json(error);
    }
    }
    async function login(req,res){
        
       
        try {
            const email=req.body.Email;
            const password=req.body.Password
            const user=await users.findOne({Email:email,
                Password:password
            })
            if(!user){
                return res.json({message:'Invalid Email or Password'})
            }
            else{
               
          
            

             const token= setuser(user);
              res.cookie('uid', token); // secure: true if using HTTPS
              console.log("login");
              

              

                res.redirect('http://localhost:4001/url');

            }
            
        } catch (error) {
            console.log(error);
            res.status(500).json("internal error");
        }
    }
    module.exports={signUp,login};