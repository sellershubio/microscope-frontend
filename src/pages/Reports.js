import {useEffect,useState} from "react";
import axios from "axios";

export default function Reports(){

 const [patients,setPatients]=useState([]);
 const [pid,setPid]=useState("");
 const [pdf,setPdf]=useState(null);

 useEffect(()=>{
  loadPatients();
 },[]);

 const loadPatients=async()=>{
  const r=await axios.get(
   "http://localhost:5000/api/patients"
  );
  setPatients(r.data);
 };

 const generate=async()=>{
  if(!pid) return alert("Select patient");

  const res=await axios.get(
   `http://localhost:5000/api/report/${pid}`,
   {responseType:"blob"}
  );

  const url=URL.createObjectURL(res.data);
  setPdf(url);
 };

 return(
 <div style={page}>

  <h2>📄 Patient Reports</h2>

  {/* SELECT */}
  <div style={box}>
   <select
    value={pid}
    onChange={e=>setPid(e.target.value)}
    style={select}
   >
    <option value="">
     -- Select Patient --
    </option>

    {patients.map(p=>(
     <option
      key={p._id}
      value={p.patientId}
     >
      {p.patientId} - {p.name}
     </option>
    ))}
   </select>

   <button
    style={btn}
    onClick={generate}
   >
    Generate Report
   </button>
  </div>

  {/* PREVIEW */}
  {pdf &&
  <div style={viewer}>

   <iframe
    src={pdf}
    width="100%"
    height="600"
    title="report"
   />

   <a
    href={pdf}
    download={`report-${pid}.pdf`}
    style={download}
   >
    ⬇ Download PDF
   </a>

  </div>
  }

 </div>
 )
}

/* STYLES */

const page={
 padding:30,
 background:"#f4f7fb",
 fontFamily:"Segoe UI"
};

const box={
 background:"white",
 padding:20,
 borderRadius:12,
 display:"flex",
 gap:15,
 alignItems:"center",
 width:400
};

const select={
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc",
 flex:1
};

const btn={
 background:"#1976d2",
 color:"white",
 border:"none",
 padding:"10px 18px",
 borderRadius:8,
 cursor:"pointer"
};

const viewer={
 marginTop:30,
 background:"white",
 padding:20,
 borderRadius:12
};

const download={
 display:"inline-block",
 marginTop:10,
 background:"#2e7d32",
 color:"white",
 padding:"8px 14px",
 borderRadius:8,
 textDecoration:"none"
};
