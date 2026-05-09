 import cross from "./cross.png"
import blueheart from './blueheart.png'
import checked from './checked2.png'
import unchecked from './unchecked-10.png'
import greenhills from './greenhille.png'

import {
  faPlus,
  faAngry,
  faSadCry,
  faSmile,
  faMeh,
  faGrinStars,
  faCalendarDay,
  faListCheck,
  faRightFromBracket,
  faEye,
  
} from "@fortawesome/free-solid-svg-icons";



export const assets = 
{
   cross,
    blueheart,
    checked,
    unchecked,
    faPlus,
   faAngry,
   faSadCry,
   faMeh,
   faSmile,
   faGrinStars,
   faCalendarDay,
   faListCheck,
   faRightFromBracket
}
export const todo_list =[
{
  _id: "1",
  description: "Take a walk",
  completed:false,
},{
  _id: "2",
  description: "Take a deep breathe",
  completed:false,
},{
  _id: "3",
  description: "Morning inspiration",
  completed:false,

},{
  _id: "4",
  description: "Keep rreading",
  completed:false,
},
{
  _id: "5",
  description: "Drink water",
  completed:false,
},
{
  _id: "6",
  description: "Study",
  completed:false,
},
]
export const smile_list = [

  {
    id:1,
    smile_name:"Terrible",
    smile_image:faAngry

  },
  {
    id:2,
    smile_name:"Bad",
    smile_image:faMeh

  },
  {
    id:3,
    smile_name:"Okay",
    smile_image:faSmile

  },
  {
    id:4,
    smile_name:"Cry",
    smile_image:faSadCry

  },
  {
    id:5,
    smile_name:"Excellent",
    smile_image:faGrinStars

  },
]

export const segment_list = [

  {
    id:1,
    text:"Today",
    image:faCalendarDay
  },
  {
    id:2,
    text:"Add",
    image:faPlus
  },
  {
    id:3,
    text:"Habits",
    image:faListCheck
  },
  
]

