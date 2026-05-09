import Todouser from "../Models/Todouser.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const createToken = (id)=>
{
    return jwt.sign({id},process.env.JWT_SECRET);
}
export const registercontroller = async (req,res)=>
{
    try {
        const {name,email,password} = req.body;
                    const existingUser = await Todouser.findOne({email})
                     if(existingUser)
        {
            return res.json({success:false,message:"Email is already registered!!"})
        }
        if(!name||!email)
        {
            return res.json({success:false,
           message:"please fill up every coloumn"})
        }
        if(password.length<6)
        {
            return res.json({success:false,message:"please enter a valid password string"})
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        const Registeruser = await Todouser.create({name,email,password:hashedPassword});
        const token =createToken(Registeruser._id)


        
           


        


        res.status(201).send({success:true,
            message:"user created successfully",
            token,
            Registeruser:
            {
                name:Registeruser.name,
                email:Registeruser.email,
                password:Registeruser.password,
               
                

            }
        
        })
    }
    catch(error)
    {
        res.status(500).send({success:false,
            message:"Internal server error"
        })
    };
};

export const logincontroller = async(req,res)=>
{
    
    const{email,password}=req.body;
    try{ 
        const Registeruser =await Todouser.findOne({email}).select("+password");

    if(!Registeruser)
    {
       return res.send({success:false,message:"Invalid email or password"})
    }
    const isMatch = await bcrypt.compare(password,Registeruser.password);
    if(!isMatch)
    {
        return res.json({success:false,message:"invalid creadentials"})
    }

    const token = createToken(Registeruser._id)
    Registeruser.password=undefined;
    res.status(200).json({
        success:true,
        message:"login successfully",
        
        Registeruser,
        token
       
    })

}
catch(error)
{
    res.status(500).send({success:false,message:"Internal server error"})
}
};