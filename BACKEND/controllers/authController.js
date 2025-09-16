const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const register = async (req,res)=>{
    try{
        const {name,email,password} = req.body;
        // check if user already exists
        let user = await User.findOne({$or :[{email},{name}]});
        if(user){
            return res.status(400).json({error : "User already exists"});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        user = new User({
            name,
            email,
            password : hashedPassword
        })
        await user.save();
        const token = jwt.sign({
            id :user._id,
            name : user.name
        },process.env.JWT_SECRET,{
            expiresIn : '1h'
        });
        res.status(201).json({token,userId:user._id,user : {name : user.name,email : user.email}});
    }catch(err){
        console.error(err);
        res.status(500).json({error : "Server error while registering"});
    }
};

const login = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      // Find user
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid credentials" });
  
      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
      const token = jwt.sign({
        id :user._id,
        name : user.name
        },process.env.JWT_SECRET,{
            expiresIn : '1h'
        });
        res.status(201).json({token,userId:user._id,user : {name : user.name,email : user.email}});
        }catch(err){
            console.error(err);
            res.status(500).json({error : "Server error"});
        }
    };
  
module.exports = {register,login};