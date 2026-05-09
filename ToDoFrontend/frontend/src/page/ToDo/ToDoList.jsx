import React, { useEffect } from 'react'
import './ToDoList.css'
import {useState} from "react";
import { assets } from '../../assets/assets';

import  { useNavigate} from "react-router-dom";
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ToDoList = ({isLoggedIn,setIsLoggedIn}) => {
   const navigate = useNavigate();
  const location = useLocation();


  useEffect(()=>
  {
    localStorage.setItem("lastPage",location.pathname);
  },[location.pathname]);
  const{todo_list,addtotrack,smile_list,segment_list,handleEmoji,ToDohandleclick,Logout}=useContext(StoreContext);
  const[like,setLike]=useState("0")

   
    
  return (
    <div>
   
      <div className='to-do-container'>
        
       
          <h3>How's your mood today !!</h3> 
      
            <ul className="smile" > 


              {smile_list.map((item,index)=>
              (
                <li  key={`${item.id}-${index}`} ><h6 onClick = {()=>handleEmoji(item)} className = "smileicons"><FontAwesomeIcon icon ={item.smile_image} backgroundcolor = "green"/>{item.smile_name}</h6>

                </li>
              ))}
            </ul>
           

        
    
       
        <hr/>
        <div className  = "trackinghabits">
          <h5>My tracking habits!!</h5>
          <ul className='my-tracking-habits'>
           

           
{todo_list.map((item, index) => (
  <li
    onClick={()=>{addtotrack(item._id);ToDohandleclick(item._id)}}
    className='routine'
    key={`${item._id}-${index}`}
  >
    {item.description}

    <img className='blueheart'
     
      src={assets.blueheart}
      alt="like"
    />
  </li>
))}
</ul>
</div> 
        <div className='segments'>
       <ul className='segmentlist'> 
   {segment_list.map((item,index)=>
   (
    <li key={item._id}><h6 onClick={()=> {
                  if(item.text==="Today") navigate("/")
                    else if(item.text==="Add" ) navigate("/AddToDo") 
                  else if(item.text==="Habits") navigate("/HabitTracker")}}><FontAwesomeIcon icon={item.image}/>{item.text}</h6></li>
   
   )
  )}
  </ul>

        </div>
         <div className='logoutclass'> 
     <button className='logout' onClick = {Logout}>Logout</button>
        </div>

      </div>
    </div> 
  )
}

export default ToDoList
    
      
       