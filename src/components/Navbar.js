import {Link} from "react-router-dom";
import Logout from "./Logout";

export default function Navbar(){

 const user = JSON.parse(localStorage.getItem("user"));
 const header={
 height:60,
 background:"#0d47a1",
 color:"white",
 display:"flex",
 alignItems:"center",
 justifyContent:"space-between",
 padding:"0 30px",
 boxShadow:"0 3px 10px rgba(0,0,0,0.3)"
};

const logo={
 fontSize:20,
 fontWeight:"bold"
};

const menu={
 display:"flex",
 gap:25
};

const link={
 color:"white",
 textDecoration:"none",
 fontSize:15,
 fontWeight:500
};

const userBox={
 display:"flex",
 alignItems:"center",
 gap:15
};

const userName={
 fontSize:14,
 opacity:.9
};


 return(
  <header style={header}>

   {/* LOGO */}
   <div style={logo}>🔬 AndroCare</div>

   {/* MENU */}
   <nav style={menu}>
    <Link style={link} to="/">Dashboard</Link>
    <Link style={link} to="/camera">Camera</Link>
    <Link style={link} to="/patients">Patients</Link>
    <Link style={link} to="/reports">Reports</Link>
   </nav>

   {/* USER */}
   <div style={userBox}>
    <span style={userName}>
     {user?.name || "Doctor"}
    </span>
    <Logout/>
   </div>

  </header>
 )
}
