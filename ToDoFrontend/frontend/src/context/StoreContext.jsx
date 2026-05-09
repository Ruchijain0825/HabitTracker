import { createContext,useState} from "react";
import axios from "axios";
import { todo_list as initialTodos } from "../assets/assets"; 
import { smile_list as initialsmiles } from "../assets/assets";
import { segment_list as initialsegments } from "../assets/assets";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export const StoreContext = createContext(null);


const StoreContextProvider = (props)=>
{
    const navigate = useNavigate();

    const[isLoggedIn,setIsLoggedIn]=useState(()=>
    {
       return localStorage.getItem("isLoggedIn")===true
    })
    const url = "http://localhost:8080"
    const[token,setToken] =useState("");
    const[cartTodo,setCartTodo] = useState(()=>
        {
            const info = localStorage.getItem("cartTodo");
            const parse = JSON.parse(info);
            return info?parse: {}
});
    const[todo_list,setTodoList]=useState(initialTodos);
    const[smile_list,setSmileList]=useState(initialsmiles);
    const[segment_list,setSegmentList]=useState(initialsegments);
   
   const [todo, setTodo] = useState(() => {

try{
    const data = localStorage.getItem("todo");
    const parsed = JSON.parse(data);

    return Array.isArray(parsed) ? parsed :[];
}
catch(error)
{
    return []
}
});
    const[error,seterror]=useState({show:false,msg: " "});
    const[like,setLike]=useState({});
   const[emoji,setemoji]=useState("")
   const [selectedMood,setSelectedMood]=useState("");//todo
   const[todototal,setTodoTotal]=useState(()=>
    {
        return Number(localStorage.getItem("todototal"))||0
    })
        //todo 
   const[clickedItems,setClickedItems]=useState({})
   
   const[manualtotal,setManualTotal]=useState(()=>
{
    return Number(localStorage.getItem("manualtotal"))||0
});  
const Logout = ()=>
  { 
   
   localStorage.removeItem("lastPage")
   localStorage.removeItem("isLoggedIn")
   localStorage.removeItem("token");
   setIsLoggedIn(false)
   navigate("/Login");
   localStorage.removeItem("manualtotal")
   localStorage.removeItem("todototal")
   localStorage.removeItem("todo")
   localStorage.removeItem("cartTodo")

}

   

   const handleEmoji = async(mood)=>
   {
    setSelectedMood(mood);
   }


const add = (newtask)=>
{
    if(newtask.trim()!="")
    {
        setTodo([...todo,newtask])
       
        seterror({show:false,msg:""})

    }
    else{
        seterror({show:true,msg: "something went wrong"})
    }
}
const ToDohandleclick = (itemid) =>
{
  setClickedItems(prev=>
  {
    if(prev[itemid])
    {
        return prev
    }
    setTodoTotal(t=>t+10);

    return{...prev,[itemid]:true}
  }
  );
};
const ManualHandleClick = () =>
{
    setManualTotal(prev=>prev+10)
}
const total = todototal+manualtotal;
useEffect(()=>
{
   localStorage.setItem("todototal",todototal)
},[todototal])

useEffect(()=>

{
    localStorage.setItem("manualtotal",manualtotal)
},[manualtotal])


useEffect(()=>
{
    if(Array.isArray(todo))
    {
        return localStorage.setItem("todo",JSON.stringify(todo))
    }
},[todo])
useEffect(()=>
{
    localStorage.setItem("cartTodo",JSON.stringify(cartTodo))
},[cartTodo]);
//addtodo
const addtotrack = async(itemid)=>
{
    if(!cartTodo[itemid])
    {
        setCartTodo((prev)=>({...prev,[itemid]:1}))
    }
    else{
        setCartTodo((prev)=>({...prev,[itemid]: prev[itemid]+1}))
    }
    }
    const taskremove = (index) => {
  const newtodo = todo.filter((_, i) => i !== index)
  setTodo(newtodo)
}

   const contextValue = 
   {
    url,token,setToken,todo_list,addtotrack,cartTodo,smile_list,add,taskremove,setLike,like,seterror,todo,segment_list,setSegmentList,selectedMood,setSelectedMood,handleEmoji,total,todototal,setTodoTotal,ToDohandleclick,ManualHandleClick,total,manualtotal,setManualTotal,Logout
   };

   return (
    <StoreContext.Provider value = {contextValue}>
        {props.children}
    </StoreContext.Provider>
   )
}
export default StoreContextProvider;