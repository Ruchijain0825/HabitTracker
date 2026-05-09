import React,{ useContext, useState,useEffect} from 'react'
import './AddToDo.css'
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useLocation, useNavigate } from 'react-router-dom';


 const AddToDo = ()=>{

    const location = useLocation();
    const{todo,add,taskremove,ManualHandleClick}=useContext(StoreContext)
    const[task,setTask]=useState("")
    const navigate = useNavigate();
    
 
const SignOut = () =>
{
    

    navigate("/ToDoList");
    
}

  return (
    <div>
        <div  className = "wrapper">
            <div className  = "fields">
                <input type = "text" value ={task} onChange = {(e)=>setTask(e.target.value)} placeholder ="write" /> 
                <button className='add' onClick ={()=>{if(task.trim() !=="") {add(task);ManualHandleClick();setTask("")}}} >add</button>
               
</div>
                
  
                 
                
                  
               <ul className = "ullist">
                {todo.map((item,index)=>
                (
                   <li className='cross' key = {index}>{item} <img onClick =
                   {()=>taskremove(index)}  src ={assets.cross} width ="8px" height="8px"/></li>
                ))}
               </ul>
              
         </div>
          <div className = "exit"> 
                <h6 onClick = {SignOut} className='signout'><FontAwesomeIcon icon={assets.faRightFromBracket}/></h6>
                </div>
                 
        </div>
  )
            
  
  
}

export default AddToDo;

