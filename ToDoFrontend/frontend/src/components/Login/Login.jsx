import React, { useContext,useState } from 'react'
import './Login.css'
import { assets } from '../../assets/assets';
import {toast} from "react-toastify";
import axios from "axios";
import { StoreContext } from '../../context/StoreContext.jsx';
import { useNavigate } from 'react-router-dom';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
const Login = ({setIsLoggedIn}) => {
    const{setToken,url}=useContext(StoreContext);
    const[show,setShow]=useState(false)
    const[currState,setCurrState]=useState("Sign Up");
    const[signdata,setsigninData]=useState({
        name:"",
        email:"",
        password:""
    })
    const[logindata,setloginData]=useState({
        name:"",
        email:"",
        password:""
    })
    const onClicked = ()=>
    {
        setShow(prev => !prev);
    }
    const onChangeSignInHandler =(event)=>
    {
        const name = event.target.name
        const value = event.target.value 
        setsigninData(data=>({...data,[name]:value}))
    }
    const onChangeLoginHandler =(event)=>
    {
        const name = event.target.name
        const value = event.target.value 
        setloginData(data=>({...data,[name]:value}))
    }
    const navigate = useNavigate();
    const onLogin = async(e)=>
    {
      
        e.preventDefault()
       
        let new_url = url;
        let payload;
         if(currState==="Login")
         {
             new_url+="/api/v1/user/login";
             payload=logindata
         }
        else{
             new_url+="/api/v1/user/register";
             payload=signdata
         }
    
        
       try {
    const response = await axios.post(new_url, payload);

    if (response.data.success){
        toast.success (response.data.message)
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("isLoggedIn","true")
        setIsLoggedIn(true);
        navigate("/ToDoList",{replace:true})
    } else {
        toast.error(response.data.message);
    }
} catch (error) {
    toast.error(error.response?.data?.message || "Something went wrong");
}
    };
  return (
    <div className='login-popup'>
     
        <form onSubmit = {onLogin} className='login-popup-container'>
            <div className='login-popup-title'>
                <h2>{currState}</h2> <img onClick={()=>setIsLoggedIn(false)} src = {assets.cross}   alt = " "/>
            </div>
            
            <div className = "login-popup-inputs">

                {currState ==="Sign Up" ? (<><input name ="name" onChange={onChangeSignInHandler} value = {signdata.name} type ="text" placeholder = 'write your name here' required /> 
                 <input name="email" onChange={onChangeSignInHandler} value = {signdata.email} type = "email" placeholder = "your email here" required />
                <div className = "password-field"> 
                <input type={show ? "text" : "password"} name ="password" onChange = {onChangeSignInHandler} style={{width:"245px"}} value = {signdata.password} placeholder="write your password here" required/>  <FontAwesomeIcon onClick ={onClicked} icon ={faEye}/>
                <h2>{show}</h2>   
                
                </div>
                
                </>)
                : (<><input name="email" onChange={onChangeLoginHandler} value = {logindata.email} type = "email" placeholder = "your email here" required />
                <div className = "password-field"> 
                <input type={show ? "text" : "password"} name ="password" onChange = {onChangeLoginHandler} style={{width:"245px"}} value = {logindata.password} placeholder="write your password here" required/>  <FontAwesomeIcon onClick ={onClicked} icon ={faEye}/>
                <h2>{show}</h2> 
                
                
            </div>
            </>)}
            <button type = "submit">{currState === "Login"? "Login" : "create account"} </button>
            <div className='login-popup-condition'>
                <input type = "checkbox" name = "terms" id= "terms" required/>
                <p> By continuing, i agree to the terms of use & privacy policy.</p>
            </div>
            {currState==="Login"
            ?<p>Create a new account? <span onClick ={()=>setCurrState('Sign Up')}>Click Here</span></p>:
            <p>Already have a account ? <span onClick ={()=> setCurrState("Login")}>Login Here</span></p>
            }
            </div>
        </form>
      
    </div>
  )

}

export default Login;
