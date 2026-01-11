import Webcam from "react-webcam";
import { useRef, useState, useEffect } from "react";
import axios from "axios";
import api from "../utils/api";
import AdvancedViewer from "./AdvancedViewer"; // 👈 import

export default function Camera(){

 const webcamRef = useRef(null);
 const mediaRecorderRef = useRef(null);
 const chunks = useRef([]);

 const [pid,setPid] = useState("");
 const [rec,setRec] = useState(false);
 const [devices,setDevices] = useState([]);
 const [deviceId,setDeviceId] = useState("");

 const [shots,setShots] = useState([]);
 const [videos,setVideos] = useState([]);

 const [preview,setPreview] = useState(null);
 const [type,setType] = useState("");

 const [roi,setRoi] = useState(null);
 const [drag,setDrag] = useState(false);
 const [start,setStart] = useState(null);

 useEffect(()=>{
  navigator.mediaDevices.enumerateDevices()
  .then(list=>{
   const cams=list.filter(d=>d.kind==="videoinput");
   setDevices(cams);
   if(cams.length>0) setDeviceId(cams[0].deviceId);
  });
 },[]);

 /* ROI */
 const onDown=e=>{
  const rect=e.target.getBoundingClientRect();
  setStart({x:e.clientX-rect.left,y:e.clientY-rect.top});
  setDrag(true);
 };

 const onMove=e=>{
  if(!drag) return;
  const rect=e.target.getBoundingClientRect();
  const x=e.clientX-rect.left;
  const y=e.clientY-rect.top;

  setRoi({
   x:Math.min(start.x,x),
   y:Math.min(start.y,y),
   w:Math.abs(x-start.x),
   h:Math.abs(y-start.y)
  });
 };

 const onUp=()=>setDrag(false);

 /* CROP */
 const cropImage=(src)=>{
  return new Promise(res=>{
   const img=new Image();
   img.src=src;

   img.onload=()=>{
    const canvas=document.createElement("canvas");
    const ctx=canvas.getContext("2d");
    const scale=img.width/520;

    canvas.width=roi.w*scale;
    canvas.height=roi.h*scale;

    ctx.drawImage(
     img,
     roi.x*scale,roi.y*scale,
     roi.w*scale,roi.h*scale,
     0,0,
     roi.w*scale,roi.h*scale
    );

    res(canvas.toDataURL("image/jpeg"));
   }
  });
 };

 /* IMAGE */
 const capture = async()=>{
  const src=webcamRef.current.getScreenshot();
  if(!src||!roi) return alert("Please select ROI first");

  const cropped=await cropImage(src);
  const blob=await fetch(cropped).then(r=>r.blob());

  let form=new FormData();
  form.append("file",blob,"roi.jpg");
  form.append("patientId",pid);
  form.append("type","images");

  await api.post("http://localhost:5000/api/upload",form);

  setShots([cropped,...shots]);
 };

 /* VIDEO */
 const startRecording = async()=>{
  const stream=await navigator.mediaDevices.getUserMedia({
   video:{deviceId},audio:false
  });

  mediaRecorderRef.current=new MediaRecorder(stream);
  mediaRecorderRef.current.start();
  setRec(true);

  setTimeout(()=>mediaRecorderRef.current.stop(),3000);

  mediaRecorderRef.current.ondataavailable=e=>{
   chunks.current.push(e.data);
  };
  mediaRecorderRef.current.onstop=uploadVideo;
 };

 const uploadVideo = async()=>{
  const blob=new Blob(chunks.current,{type:"video/mp4"});
  chunks.current=[];
  const url=URL.createObjectURL(blob);

  let form=new FormData();
  form.append("file",blob,"video.mp4");
  form.append("patientId",pid);
  form.append("type","videos");

  await api.post("http://localhost:5000/api/upload",form);

  setVideos([url,...videos]);
  setRec(false);
 };

 return(
 <div style={page}>

  <h1 style={title}>🔬 Smart Microscope System</h1>

  <div style={topBar}>
   <select style={select} onChange={e=>setDeviceId(e.target.value)}>
    {devices.map(d=>(
     <option key={d.deviceId} value={d.deviceId}>
      {d.label||"USB Camera"}
     </option>
    ))}
   </select>

   <input
    style={input}
    placeholder="Enter Patient ID"
    onChange={e=>setPid(e.target.value)}
   />
  </div>

  {/* CAMERA */}
  <div
   style={cameraBox}
   onMouseDown={onDown}
   onMouseMove={onMove}
   onMouseUp={onUp}
  >
   <Webcam
    ref={webcamRef}
    audio={false}
    screenshotFormat="image/jpeg"
    videoConstraints={{deviceId}}
    style={{width:"100%"}}
   />

   {roi &&
    <div style={{
     position:"absolute",
     left:roi.x,
     top:roi.y,
     width:roi.w,
     height:roi.h,
     border:"2px dashed #ff1744",
     background:"rgba(255,23,68,0.1)"
    }}/>}
  </div>

  <p style={{color:"#666"}}>👉 Drag mouse to select ROI</p>

  <div style={btnRow}>
   <button style={btnPrimary} onClick={capture}>
    📸 Capture ROI
   </button>

   <button
    style={btnSecondary}
    onClick={startRecording}
    disabled={rec}
   >
    🎥 Record Video
   </button>
  </div>

  {/* GALLERY */}
  <h3 style={subTitle}>Captured Images</h3>

  <div style={grid}>
   {shots.map((s,i)=>(
    <img
     key={i}
     src={s}
     onClick={()=>{
      setPreview(s);
      setType("image");
     }}
     style={thumb}
    />
   ))}
  </div>

  <h3 style={subTitle}>Captured Videos</h3>

  <div style={grid}>
   {videos.map((v,i)=>(
    <video
     key={i}
     src={v}
     controls
     onClick={()=>{
      setPreview(v);
      setType("video");
     }}
     style={thumb}
    />
   ))}
  </div>

  {/* ADVANCED VIEWER */}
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

/* STYLES */

const page={
 padding:30,
 fontFamily:"Segoe UI",
 background:"#f4f7fb"
};

const title={
 color:"#0d47a1",
 marginBottom:20
};

const topBar={
 display:"flex",
 gap:15,
 marginBottom:20
};

const select={
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc"
};

const input={
 padding:10,
 borderRadius:8,
 border:"1px solid #ccc",
 width:200
};

const cameraBox={
 position:"relative",
 width:520,
 margin:"auto",
 borderRadius:15,
 overflow:"hidden",
 boxShadow:"0 0 20px rgba(0,0,0,0.2)"
};

const btnRow={
 display:"flex",
 justifyContent:"center",
 gap:15,
 marginTop:15
};

const btnPrimary={
 background:"#0d47a1",
 color:"white",
 padding:"10px 20px",
 border:"none",
 borderRadius:8,
 cursor:"pointer"
};

const btnSecondary={
 background:"#2e7d32",
 color:"white",
 padding:"10px 20px",
 border:"none",
 borderRadius:8,
 cursor:"pointer"
};

const subTitle={
 marginTop:30,
 color:"#333"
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
 boxShadow:"0 0 8px rgba(0,0,0,0.2)"
};
