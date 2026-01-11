import axios from "axios";
import {useState} from "react";

export default function Signup(){

 const [f,setF]=useState({});

 const submit=async()=>{
  await axios.post(
   "http://localhost:5000/api/auth/signup",f
  );
  alert("Account created");
 };

 return(
  <div className="card">
   <h2>Signup</h2>

   <input placeholder="Name"
    onChange={e=>setF({...f,name:e.target.value})}/>

   <input placeholder="Email"
    onChange={e=>setF({...f,email:e.target.value})}/>

   <input type="password" placeholder="Password"
    onChange={e=>setF({...f,password:e.target.value})}/>

   <select
    onChange={e=>setF({...f,role:e.target.value})}>
    <option>doctor</option>
    <option>admin</option>
   </select>

   <button onClick={submit}>Create</button>
  </div>
 );
}
