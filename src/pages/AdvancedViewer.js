import {useRef,useState} from "react";

export default function AdvancedViewer({file,type,onClose}){

 const imgRef=useRef();
 const canvasRef=useRef();

 const [zoom,setZoom]=useState(1);
 const [pos,setPos]=useState({x:0,y:0});
 const [drag,setDrag]=useState(false);
 const [start,setStart]=useState(null);

 const [mode,setMode]=useState("pan"); 
 // pan | draw

 const [paths,setPaths]=useState([]);
 const [current,setCurrent]=useState(null);

 /* ================= PAN ================= */

 const panDown=e=>{
  if(mode!=="pan") return;
  setDrag(true);
  setStart({
   x:e.clientX-pos.x,
   y:e.clientY-pos.y
  });
 };

 const panMove=e=>{
  if(!drag||mode!=="pan") return;
  setPos({
   x:e.clientX-start.x,
   y:e.clientY-start.y
  });
 };

 const panUp=()=>setDrag(false);

 /* ================= DRAW ================= */

 const drawDown=e=>{
  if(mode!=="draw") return;

  const rect=e.target.getBoundingClientRect();
  const x=e.clientX-rect.left;
  const y=e.clientY-rect.top;

  setCurrent([[x,y]]);
 };

 const drawMove=e=>{
  if(!current||mode!=="draw") return;

  const rect=e.target.getBoundingClientRect();
  setCurrent([
   ...current,
   [e.clientX-rect.left,e.clientY-rect.top]
  ]);
 };

 const drawUp=()=>{
  if(current){
   setPaths([...paths,current]);
   setCurrent(null);
  }
 };

 /* ================= DOWNLOAD ================= */

 const download=()=>{
  const a=document.createElement("a");
  a.href=file;
  a.download="image.jpg";
  a.click();
 };

 /* ================= FRAME CAPTURE ================= */

 const captureFrame=()=>{
  const v=document.getElementById("video");
  const c=document.createElement("canvas");
  c.width=v.videoWidth;
  c.height=v.videoHeight;

  c.getContext("2d").drawImage(v,0,0);
  const img=c.toDataURL("image/png");

  const a=document.createElement("a");
  a.href=img;
  a.download="frame.png";
  a.click();
 };

 return(
 <div style={overlay}>

  <div style={viewer}>

   {/* TOOLBAR */}
   <div style={bar}>

    <button
     style={mode==="pan"?activeBtn:btn}
     onClick={()=>setMode("pan")}
    >🖐 Pan</button>

    <button
     style={mode==="draw"?activeBtn:btn}
     onClick={()=>setMode("draw")}
    >🖊 Draw</button>

    Zoom
    <input
     type="range"
     min="1" max="4" step="0.1"
     value={zoom}
     onChange={e=>setZoom(e.target.value)}
    />

    {type==="image" &&
     <button style={btn} onClick={download}>
      ⬇ Download
     </button>
    }

    {type==="video" &&
     <button style={btn} onClick={captureFrame}>
      🎥 Capture Frame
     </button>
    }

    <button style={closeBtn} onClick={onClose}>
     ✖
    </button>
   </div>

   {/* VIEW */}
   <div
    style={stage}
    onMouseDown={panDown}
    onMouseMove={panMove}
    onMouseUp={panUp}
   >

    {type==="image"?
     <img
      ref={imgRef}
      src={file}
      draggable={false}
      style={{
       transform:`translate(${pos.x}px,${pos.y}px) scale(${zoom})`
      }}
     />:
     <video
      id="video"
      src={file}
      controls
      style={{
       transform:`translate(${pos.x}px,${pos.y}px) scale(${zoom})`
      }}
     />
    }

    {/* DRAW CANVAS */}
    <canvas
     ref={canvasRef}
     width={900}
     height={600}
     style={canvas}
     onMouseDown={drawDown}
     onMouseMove={drawMove}
     onMouseUp={drawUp}
    />

    {/* DRAW SVG */}
    <svg style={svg}>
     {paths.map((p,i)=>(
      <path
       key={i}
       d={`M ${p.map(x=>x.join(",")).join(" L ")}`}
       stroke="red"
       strokeWidth="3"
       fill="none"
       strokeLinecap="round"
      />
     ))}

     {current &&
      <path
       d={`M ${current.map(x=>x.join(",")).join(" L ")}`}
       stroke="cyan"
       strokeWidth="3"
       fill="none"
       strokeLinecap="round"
      />
     }
    </svg>

   </div>

  </div>

 </div>
 )
}

/* ========== STYLES ========== */

const overlay={
 position:"fixed",
 inset:0,
 background:"rgba(0,0,0,0.9)",
 display:"flex",
 justifyContent:"center",
 alignItems:"center",
 zIndex:999
};

const viewer={
 width:"75%",
 height:"75%",
 background:"#0f172a",
 borderRadius:16,
 display:"flex",
 flexDirection:"column",
 boxShadow:"0 0 40px rgba(0,0,0,0.6)"
};

const bar={
 background:"#020617",
 padding:12,
 color:"white",
 display:"flex",
 gap:10,
 alignItems:"center"
};

const btn={
 background:"#1e293b",
 border:"none",
 color:"white",
 padding:"8px 14px",
 borderRadius:8,
 cursor:"pointer"
};

const activeBtn={
 ...btn,
 background:"#2563eb"
};

const closeBtn={
 background:"#ef4444",
 border:"none",
 color:"white",
 padding:"8px 14px",
 borderRadius:8,
 cursor:"pointer",
 marginLeft:"auto"
};

const stage={
 flex:1,
 position:"relative",
 overflow:"hidden",
 display:"flex",
 justifyContent:"center",
 alignItems:"center"
};

const canvas={
 position:"absolute",
 top:0,left:0,
 width:"100%",
 height:"100%",
 cursor:"crosshair"
};

const svg={
 position:"absolute",
 top:0,left:0,
 width:"100%",
 height:"100%",
 pointerEvents:"none"
};
