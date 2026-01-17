const router=require("express").Router();

const User=require("../models/user");



// SIGN UP

router.post("/register",async (req,res)=>{
    try{
        const {email,username,password}=req.body;
        const user=new User({email,username,password});
        await user.save().then(()=>{

            res.status(200).json({user:user});
            

        });



    }catch(error){
        res.status(400).json({message:"User already exists"});

    }
});


// SIGN IN


router.post("/signin",async (req,res)=>{
    try{
        const user=await User.findOne({email:req.body.email});

        if(!user){
            res.status(400).json({message:"please sign up first"});
        }

        const{password,...others}=user._doc;

        res.status(200).json({others});



    }catch(error){
        res.status(400).json({message:"User already exists"});

    }
});




module.exports=router;
