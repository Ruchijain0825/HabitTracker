import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";
import AddToDo from "../AddToDo/AddToDo";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './HabitTracker.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const HabitTracker = () => {
  
  const { cartTodo, todo_list,addinput,smile_list,selectedMood,setSelectedMood,total ,setTotal,todototal,setTodoTotal,manualtotal,setManualTotal,todo,ToDohandleclick,ManualHandleClick,TotalHandleClick } = useContext(StoreContext);
  
  const navigate = useNavigate();

const SignOut = () =>
{
    

    navigate("/ToDoList")
}
  return (
    <div className="tracked">
      <div className="habits-tracker">
        <h3>Habits Tracked!!</h3>

        {todo_list.map((item) => {
          const count = cartTodo?.[item._id] || 0;

          return count > 0 ? (
            <ul  key={item._id} className="tracked-item">
              <li className="list">{item.description}</li>
              
            </ul>
          ) : null;
        })}
      </div>
      <br/>
      <hr/>
      <div className="inputtext">
          <h3>Manual Habits Tracked</h3>
        <div className="inputtextfield"> 
       
       {todo.map((item,index)=>
      {
        return( 
        <div key = {index} className="manuallist">
          <p className="manualp">{item}</p>
          </div>
        )
      })}
        
       
      </div>
      </div>
      <br/>
      <hr/>

      <div className="todaymood">
        <h3>Your mood Today!!</h3>
        
     

        {selectedMood?(
          <div className="mood">
            <p>you are having a {selectedMood.smile_name}<FontAwesomeIcon icon = {selectedMood.smile_image}/>day</p>
            </div>
        ):(<p> no mood selected</p>)}

       
       
      </div>
   
                    
        
   
      <div className="subTotal">  
       <div className="total">
      
        <p>your score: <b>{todototal}</b></p>
         
       
       </div>
       <div className="manualtotal">
      
        <p>your manual score: <b>{manualtotal}</b></p>
         
       
       </div>


       <div className="totalagain">
      
        <p>your total score: <b>{total}</b></p>
         
       
       </div>
         
    </div>
     <div className = "exithabit"> 
                   <h6 onClick = {SignOut} className='signout'><FontAwesomeIcon icon={assets.faRightFromBracket}/></h6>
                   </div>
                   <hr/>
    </div>
    
  );
}
export default HabitTracker;
