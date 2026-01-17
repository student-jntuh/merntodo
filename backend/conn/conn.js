const mongoose=require("mongoose");

const conn=async(req,res)=>{
    try{
        await mongoose.connect("mongodb+srv://vrajsharathchandra_db_user:nHUaVXU1jDznnQlj@cluster0.chyl5yz.mongodb.net/?appName=Cluster0").then(()=>{
        console.log("Connected");
    });

    }catch(err){
        res.status(400).json({
            message:"Not connected",
            
        });
    }
};

conn();
