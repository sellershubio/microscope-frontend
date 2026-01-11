import {useEffect,useState} from 'react';
import axios from 'axios';

export default function Dashboard(){
 const [list,setList]=useState([]);

 useEffect(()=>{
  axios.get("http://localhost:5000/api/files")
  .then(r=>setList(r.data));
 },[]);

 return(
 <div>
  <h2>Doctor Dashboard</h2>
  {list.map(f=>(
   f.type=="images"?
   <img width="200" src={`http://localhost:5000/${f.path}`}/>:
   <video width="200" controls
    src={`http://localhost:5000/${f.path}`}/>
  ))}
 </div>
 )
}
