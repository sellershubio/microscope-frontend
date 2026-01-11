export default function Dashboard(){
 return(
 <div style={page}>

  <h2 style={title}>📊 Dashboard Overview</h2>

  <div style={grid}>

   {/* PATIENTS */}
   <div style={cardBlue}>
    <div style={icon}>👨‍⚕</div>
    <h3>Patients</h3>
    <p style={count}>120</p>
    <span>Total Registered</span>
   </div>

   {/* IMAGES */}
   <div style={cardGreen}>
    <div style={icon}>🖼</div>
    <h3>Images</h3>
    <p style={count}>350</p>
    <span>Captured</span>
   </div>

   {/* VIDEOS */}
   <div style={cardPurple}>
    <div style={icon}>🎥</div>
    <h3>Videos</h3>
    <p style={count}>78</p>
    <span>Recorded</span>
   </div>

  </div>

 </div>
 )
}

/* ===== STYLES ===== */

const page={
 padding:30,
 fontFamily:"Segoe UI",
 background:"#f4f7fb",
 minHeight:"100vh"
};

const title={
 marginBottom:20,
 color:"#0d47a1"
};

const grid={
 display:"grid",
 gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
 gap:25
};

const baseCard={
 padding:25,
 borderRadius:18,
 color:"white",
 boxShadow:"0 8px 20px rgba(0,0,0,0.2)",
 transition:"0.3s",
 cursor:"pointer"
};

const cardBlue={
 ...baseCard,
 background:"linear-gradient(135deg,#2196f3,#0d47a1)"
};

const cardGreen={
 ...baseCard,
 background:"linear-gradient(135deg,#43a047,#1b5e20)"
};

const cardPurple={
 ...baseCard,
 background:"linear-gradient(135deg,#9c27b0,#4a148c)"
};

const icon={
 fontSize:40,
 marginBottom:10
};

const count={
 fontSize:36,
 fontWeight:"bold",
 margin:"10px 0"
};
