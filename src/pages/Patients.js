import {useEffect,useState} from "react";
import axios from "axios";
import AdvancedViewer from "./AdvancedViewer";

export default function Patients(){

 const [list,setList]=useState([]);
 const [q,setQ]=useState("");
 const [form,setForm]=useState({
  patientId:"",name:"",age:"",city:"",notes:""
 });
 const [edit,setEdit]=useState(null);

 const [files,setFiles]=useState([]);
 const [active,setActive]=useState(null);
 const [tab,setTab]=useState("images");
 const [preview,setPreview]=useState(null);
 const [type,setType]=useState("");

 useEffect(()=>{ load(); },[q]);

 const load=()=>{
  axios.get(`http://localhost:5000/api/patients?q=${q}`)
  .then(r=>setList(r.data));
 };

 const submit=async()=>{
  if(edit){
   await axios.put(
    `http://localhost:5000/api/patients/${edit}`,form
   );
  }else{
   await axios.post(
    "http://localhost:5000/api/patients",form
   );
  }

  setForm({patientId:"",name:"",age:"",city:"",notes:""});
  setEdit(null);
  load();
 };

 const del=async(id)=>{
  if(window.confirm("Delete patient?")){
   await axios.delete(
    `http://localhost:5000/api/patients/${id}`
   );
   load();
  }
 };

 const openPatient=async(pid)=>{
  setActive(pid);
  const r=await axios.get(
   `http://localhost:5000/api/patients/${pid}/files`
  );
  setFiles(r.data);
 };

 const exportCSV=()=>{
  let csv="ID,Name,Age,City,Notes\n";
  list.forEach(p=>{
   csv+=`${p.patientId},${p.name},${p.age},${p.city},${p.notes}\n`;
  });

  const blob=new Blob([csv],{type:"text/csv"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="patients.csv";
  a.click();
 };

 return(
 <div style={page}>

  {/* HEADER */}
  <div style={header}>
   <h2>👨‍⚕ Patient Management</h2>

   <div style={searchWrap}>
    <input
     placeholder="Search by ID / Name / City"
     value={q}
     onChange={e=>setQ(e.target.value)}
     style={search}
    />

    <button style={exportBtn} onClick={exportCSV}>
     Export CSV
    </button>
   </div>
  </div>

  {/* FORM */}
  <div style={card}>
   <h3>{edit?"Edit Patient":"Register Patient"}</h3>

   <div style={formGrid}>
    <Field label="Patient ID"
     value={form.patientId}
     onChange={v=>setForm({...form,patientId:v})}/>

    <Field label="Name"
     value={form.name}
     onChange={v=>setForm({...form,name:v})}/>

    <Field label="Age"
     value={form.age}
     onChange={v=>setForm({...form,age:v})}/>

    <Field label="City"
     value={form.city}
     onChange={v=>setForm({...form,city:v})}/>
   </div>

   <div style={{marginTop:10}}>
   <label style={labelStyle}>Doctor Notes</label>

    <textarea
     style={textarea}
     value={form.notes}
     onChange={e=>setForm({...form,notes:e.target.value})}
    />
   </div>

   <button style={primaryBtn} onClick={submit}>
    {edit?"Update":"Create"} Patient
   </button>
  </div>

  {/* TABLE */}
  <div style={tableWrap}>
  <table style={table}>
   <thead style={thead}>
    <tr>
     <th style={th}>ID</th>
     <th style={th}>Name</th>
     <th style={th}>Age</th>
     <th style={th}>City</th>
     <th style={th}>Notes</th>
     <th style={th}>Actions</th>
    </tr>
   </thead>

   <tbody>
    {list.map((p,i)=>(
     <tr
      key={p._id}
      style={i%2===0?rowEven:rowOdd}
     >
      <td style={td}>{p.patientId}</td>
      <td style={td}>{p.name}</td>
      <td style={td}>{p.age}</td>
      <td style={td}>{p.city}</td>
      <td style={{...td,maxWidth:250}}>
       {p.notes}
      </td>

      <td style={td}>
       <button
        style={iconEdit}
        onClick={()=>{setForm(p);setEdit(p._id)}}
       >✏ Edit</button>

       <button
        style={iconDelete}
        onClick={()=>del(p._id)}
       >🗑 Delete</button>

       <button
        style={iconFile}
        onClick={()=>openPatient(p.patientId)}
       >📁 Files</button>
      </td>
     </tr>
    ))}
   </tbody>
  </table>
  </div>

  {/* FILES */}
  {active &&
  <div style={{marginTop:30}}>

   <h3>Records of {active}</h3>

   <div style={tabs}>
    <button
     onClick={()=>setTab("images")}
     style={tab==="images"?activeTab:tabBtn}
    >Images</button>

    <button
     onClick={()=>setTab("videos")}
     style={tab==="videos"?activeTab:tabBtn}
    >Videos</button>
   </div>

   <div style={grid}>
    {files
     .filter(f=>f.type===tab)
     .map(f=>(
      tab==="images"?
      <img
       key={f._id}
       src={`http://localhost:5000/${f.path}`}
       style={thumb}
       onClick={()=>{
        setPreview(`http://localhost:5000/${f.path}`);
        setType("image");
       }}
      />:
      <video
       key={f._id}
       src={`http://localhost:5000/${f.path}`}
       style={thumb}
       onClick={()=>{
        setPreview(`http://localhost:5000/${f.path}`);
        setType("video");
       }}
      />
     ))
    }
   </div>
  </div>
  }

  {/* VIEWER */}
  {preview &&
   <AdvancedViewer
    file={preview}
    type={type}
    onClose={()=>setPreview(null)}
   />
  }

 </div>
 )
}

/* REUSABLE FIELD */
function Field({label,value,onChange}){
 return(
  <div>
   <label style={labelStyle}>{label}</label>
   <input
    style={input}
    value={value}
    onChange={e=>onChange(e.target.value)}
   />
  </div>
 )
}

/* ===== STYLES ===== */

const page={
 padding:30,
 background:"#f4f7fb",
 fontFamily:"Segoe UI"
};

const header={
 display:"flex",
 justifyContent:"space-between",
 marginBottom:20
};

const searchWrap={display:"flex",gap:10};

const search={
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc",
 width:260
};

const exportBtn={
 background:"#2e7d32",
 color:"white",
 border:"none",
 padding:"10px 16px",
 borderRadius:8,
 cursor:"pointer"
};

const card={
 background:"white",
 padding:20,
 borderRadius:12,
 boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
};

const formGrid={
 display:"grid",
 gridTemplateColumns:"repeat(4,1fr)",
 gap:15
};

const labelStyle={
 fontSize:13,
 color:"#555",
 marginBottom:4,
 display:"block"
};

const input={
 width:"80%",
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc"
};

const textarea={
 width:"95%",
 minHeight:70,
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc"
};

const primaryBtn={
 marginTop:15,
 background:"#1976d2",
 color:"white",
 border:"none",
 padding:"10px 18px",
 borderRadius:8,
 cursor:"pointer"
};

const tableWrap={
 marginTop:30,
 background:"white",
 borderRadius:14,
 overflow:"hidden",
 boxShadow:"0 4px 15px rgba(0,0,0,0.1)"
};

const table={
 width:"100%",
 borderCollapse:"collapse"
};

const thead={
 background:"#1976d2",
 color:"white"
};

const th={
 padding:14,
 fontWeight:600,
 textAlign:"left"
};

const td={
 padding:14,
 textAlign:"left"
};

const rowEven={background:"#f9fbfd"};
const rowOdd={background:"#ffffff"};

const iconEdit={
 background:"#e3f2fd",
 border:"none",
 padding:"6px 10px",
 borderRadius:6,
 cursor:"pointer",
 marginRight:5
};

const iconDelete={
 background:"#ffebee",
 border:"none",
 padding:"6px 10px",
 borderRadius:6,
 cursor:"pointer",
 marginRight:5,
 color:"#d32f2f"
};

const iconFile={
 background:"#e8f5e9",
 border:"none",
 padding:"6px 10px",
 borderRadius:6,
 cursor:"pointer"
};

const tabs={display:"flex",gap:10,marginBottom:15};

const tabBtn={
 padding:"8px 14px",
 borderRadius:8,
 border:"1px solid #ccc"
};

const activeTab={
 padding:"8px 14px",
 borderRadius:8,
 background:"#1976d2",
 color:"white",
 border:"none"
};

const grid={
 display:"grid",
 gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",
 gap:15
};

const thumb={
 width:"100%",
 borderRadius:10,
 cursor:"pointer",
 boxShadow:"0 0 10px rgba(0,0,0,0.2)"
};
