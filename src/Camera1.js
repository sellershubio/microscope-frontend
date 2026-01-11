import Webcam from "react-webcam";
import {useRef,useState} from "react";
import axios from "axios";

export default function Camera(){

 const webcamRef = useRef(null);
 const [pid,setPid] = useState("");
 const [rec,setRec] = useState(false);
 const mediaRecorderRef = useRef(null);
 const chunks = useRef([]);

 const capture = async()=>{
  const imgSrc = webcamRef.current.getScreenshot();

  if(!imgSrc){
   alert("Camera not ready");
   return;
  }

  const blob = await fetch(imgSrc).then(r=>r.blob());

  let form = new FormData();
  form.append("file",blob,"image.jpg");
  form.append("patientId",pid);
  form.append("type","images");

  await axios.post("http://localhost:5000/api/upload",form);
  alert("Image saved");
 };

 const startRecording = async()=>{
  const stream = await navigator.mediaDevices.getUserMedia({
   video:true,
   audio:false
  });

  mediaRecorderRef.current = new MediaRecorder(stream);
  mediaRecorderRef.current.start();
  setRec(true);

  setTimeout(()=>{
   mediaRecorderRef.current.stop();
  },3000);

  mediaRecorderRef.current.ondataavailable = e=>{
   chunks.current.push(e.data);
  };

  mediaRecorderRef.current.onstop = uploadVideo;
 };

 const uploadVideo = async()=>{
  const blob = new Blob(chunks.current,{type:"video/mp4"});
  chunks.current=[];

  let form = new FormData();
  form.append("file",blob,"video.mp4");
  form.append("patientId",pid);
  form.append("type","videos");

  await axios.post("http://localhost:5000/api/upload",form);
  alert("Video saved");
  setRec(false);
 };

 return(
 <>
  <h3>Camera</h3>

  <input
   placeholder="Patient ID"
   onChange={e=>setPid(e.target.value)}
  />

  <br/><br/>

  <Webcam
   ref={webcamRef}
   screenshotFormat="image/jpeg"
   videoConstraints={{facingMode:"user"}}
  />

  <br/>

  <button onClick={capture}>Capture Image</button>

  <button onClick={startRecording} disabled={rec}>
   Record 3 sec Video
  </button>
 </>
 )
}
