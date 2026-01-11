import Webcam from "react-webcam";
import {useRef,useState} from "react";
import axios from "axios";

export default function Camera(){
 const cam=useRef();
 const [pid,setPid]=useState("");

 const capture=async()=>{
  const img=cam.current.getScreenshot();
  const blob=await fetch(img).then(r=>r.blob());

  let form=new FormData();
  form.append("file",blob);
  form.append("patientId",pid);
  form.append("type","images");

  await axios.post("http://localhost:5000/api/upload",form);
  alert("Saved");
 };

 return(
 <>
  <input placeholder="Patient ID"
   onChange={e=>setPid(e.target.value)}/>
  <Webcam ref={cam}/>
  <button onClick={capture}>Capture</button>
 </>
 )
}
