import React,{useContext,useState} from 'react'
import './Navbar.css';
import { StoreContext } from '../../context/StoreContext';
const Navbar = ({setShowLogin}) => {
  return (
    <div>
    
          <div className='container'>  
            <h2>To Do List </h2>
        <button onClick = {()=>setShowLogin(true)}>Sign up</button>
        
      </div>
      </div>

  )
}

export default Navbar
