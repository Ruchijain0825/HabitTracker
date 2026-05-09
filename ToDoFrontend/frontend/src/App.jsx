import React,{useState} from 'react'
import AddToDo from './page/AddToDo/AddToDo'
import { Navigate } from 'react-router-dom'
import ToDoList from './page/ToDo/ToDoList.jsx'

import ProtectedRoute  from './components/ProtectedRoute/ProtectedRoute.jsx'
import HabitTracker from './page/HabitTracker/HabitTracker.jsx'
import Login from './components/Login/Login.jsx'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const App = () => {

  const[isLoggedIn,setIsLoggedIn]=useState(()=>
  {
    return localStorage.getItem("isLoggedIn")==="true"
  });
 

  

  return (
  <div>
    <ToastContainer/>

    <Routes>

       <Route
    path="/"
    element={
      isLoggedIn ? <Navigate to="/ToDoList" /> : <Navigate to="/Login" />
    }
  />
      <Route
        path="/Login"
        element={<Login setIsLoggedIn={setIsLoggedIn} />}
      />
      <Route
        path="/ToDoList"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <ToDoList
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/AddToDo"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AddToDo />
          </ProtectedRoute>
        }
      />
      <Route
        path="/HabitTracker"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <HabitTracker />
          </ProtectedRoute>
        }
      />
    </Routes>
  </div>
);
}

export default App
