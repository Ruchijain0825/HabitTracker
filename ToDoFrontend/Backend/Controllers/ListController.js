import Listmodel from "../Models/Listmodel.js";

 export const listItems = async (req,res)=>
{
    try{
        const lists = await Listmodel.find({});
        res.json({success:true,data:lists})
    }
    catch(error)
    {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export const addlist = async(req,res)=>
{
    try{
        const{description}=req.body;
        const list = await Listmodel.create({description});

        res.json({success:true,message:"list added"})
    }
    catch(error)
    {
        res.json({success:true,message:"Error"})
    }
}