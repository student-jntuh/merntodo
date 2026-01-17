const router=require("express").Router();

const User=require("../models/user");
const List=require("../models/list");


// CREATE
router.post("/addTask",async(req,res)=>{
   try{

      const {title,body,email}=req.body;
    const existingUser=await User.findOne({email});

    if(existingUser){
        const list=new List({title,body,user:existingUser});
        await list.save().then(()=> res.status(200).json({list}));
        existingUser.list.push(list);
        existingUser.save();

    }

   }catch(error){
    console.log(error);

   }
});

// UPDATE
router.put("/updateTask/:id",async(req,res)=>{
   try{

      const {title,body,email}=req.body;
    const existingUser=await User.findOne({email});

    if(existingUser){
        const list=await List.findByIdAndUpdate(req.params.id,{title,body});
        list.save().then(()=>res.status(200).json({message:"Task updated"}));


    }

   }catch(error){
    console.log(error);

   }
});


// DELETE

router.delete("/deleteTask/:id",async(req,res)=>{
   try{

      const {email}=req.body;
    const existingUser=await User.findOne({email});

    if(existingUser){
        
        await List.findByIdAndDelete(req.params.id).then(()=>

            res.status(200).json({message:"Task deleted"})
        );


    }

   }catch(error){
    console.log(error);

   }
});


// GET

router.get("/getTasks/:id",async (req,res)=>{
    const list=await List.get({user:req.params.id});

    if(list.length!=0){
        res.status(200).json({list:list});
    }else{
         res.status(200).json({message:"No tasks"});

    }

});



module.exports=router;
