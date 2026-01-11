import {useState,useContext} from "react";
import {AuthContext} from "../context/AuthContext";
import {useNavigate} from "react-router-dom";
import api from "../utils/api";

export default function Login(){

 const [email,setEmail]=useState("");
 const [password,setPass]=useState("");
 const [show,setShow]=useState(false);
 const {setUser}=useContext(AuthContext);
 const nav=useNavigate();

 const login=async()=>{
  try{
   const res=await api.post(
    "/api/auth/login",
    {email,password}
   );

   localStorage.setItem("access",res.data.access);
   localStorage.setItem("refresh",res.data.refresh);
   localStorage.setItem("user",JSON.stringify(res.data.user));

   setUser(res.data.user);
   nav("/");

  }catch{
   alert("Invalid email or password");
  }
 };

 const page={
 height:"100vh",
 display:"flex",
 justifyContent:"center",
 alignItems:"center",
 background:"linear-gradient(135deg,#0d47a1,#1976d2)"
};

const card={
 width:360,
 padding:30,
 background:"#fff",
 borderRadius:12,
 boxShadow:"0 10px 30px rgba(0,0,0,.3)",
 textAlign:"center"
};

const title={
 marginBottom:5,
 color:"#0d47a1"
};

const sub={
 marginBottom:20,
 color:"#666"
};

const input={
 width:"100%",
 padding:12,
 margin:"10px 0",
 borderRadius:8,
 border:"1px solid #ccc",
 fontSize:15
};

const btn={
 width:"100%",
 padding:12,
 marginTop:10,
 background:"#0d47a1",
 color:"#fff",
 border:"none",
 borderRadius:8,
 fontSize:16,
 cursor:"pointer"
};

const footer={
 marginTop:20,
 fontSize:12,
 color:"#999"
};

const eye={
 position:"absolute",
 right:12,
 top:22,
 cursor:"pointer"
};


 return(
 <div style={page}>

  <div style={card}>
   <h2 style={title}> Androcare Login</h2>
   <p style={sub}>Doctor Portal</p>

   <input
    style={input}
    placeholder="Email"
    onChange={e=>setEmail(e.target.value)}
   />

   <div style={{position:"relative"}}>
    <input
     style={input}
     type={show?"text":"password"}
     placeholder="Password"
     onChange={e=>setPass(e.target.value)}
    />

    <span
     onClick={()=>setShow(!show)}
     style={eye}
    >
     {show?"🙈":"👁️"}
    </span>
   </div>

   <button style={btn} onClick={login}>
    Login
   </button>

   <p style={footer}>
    © 2026 Androcare
   </p>
  </div>

 </div>
 )
}
