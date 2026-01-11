import {useContext} from "react";
import {AuthContext} from "../context/AuthContext";
import {useNavigate} from "react-router-dom";

export default function Logout(){

 const {setUser}=useContext(AuthContext);
 const nav=useNavigate();

 const logout=()=>{
  localStorage.removeItem("token");
  setUser(null);
  nav("/login");
 };

 return <button onClick={logout}>Logout</button>
}
