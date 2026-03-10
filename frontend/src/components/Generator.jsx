import { useState } from "react"
import axios from "axios"

const API_URL = "http://localhost:3000"

function Generator(){

 const [figmaUrl,setFigmaUrl] = useState("")
 const [loading,setLoading] = useState(false)
 const [result,setResult] = useState(null)
 const [logs,setLogs] = useState([])
 const [step,setStep] = useState("")

 const addLog = (message)=>{
   setLogs(prev => [...prev, `${new Date().toLocaleTimeString()} - ${message}`])
 }

 const generateSite = async ()=>{

   if(!figmaUrl.trim()){
     alert("Please enter a Figma URL")
     return
   }

   setLogs([])
   setResult(null)
   setLoading(true)

   try{

    addLog("🚀 Starting website generation")

    setStep("Fetching Figma file")
    addLog("Step 1: Fetching Figma design JSON")

    const res = await axios.post(
      `${API_URL}/figma/import`,
      { figmaUrl }
    )

    setStep("Parsing layout")
    addLog("Step 2: Layout parsed successfully")

    setStep("Generating AI layout")
    addLog("Step 3: AI generated WordPress layout")

    setStep("Publishing page")
    addLog("Step 4: WordPress page created")

    setResult(res.data)

    addLog("✅ Generation completed successfully")

   }catch(err){

     console.error(err)

     addLog("❌ Error occurred during generation")

     if(err.response){
       addLog(`Server error: ${JSON.stringify(err.response.data)}`)
     }else if(err.request){
       addLog("Backend not responding")
     }else{
       addLog(err.message)
     }

   }finally{

     setLoading(false)
     setStep("")

   }
 }

 return(

  <div style={{maxWidth:"700px",margin:"auto"}}>

   <h2>Figma → AI → WordPress Generator</h2>

   <input
    placeholder="Paste Figma URL"
    value={figmaUrl}
    onChange={(e)=>setFigmaUrl(e.target.value)}
    style={{
      width:"100%",
      padding:"12px",
      marginBottom:"10px",
      border:"1px solid #ccc",
      borderRadius:"6px"
    }}
   />

   <button
    onClick={generateSite}
    disabled={loading}
    style={{
      padding:"12px 20px",
      cursor: loading ? "not-allowed" : "pointer",
      background:"#2563eb",
      color:"white",
      border:"none",
      borderRadius:"6px"
    }}
   >
    {loading ? "Generating..." : "Generate Website"}
   </button>

   {loading && (
     <p style={{marginTop:"10px"}}>
       ⚙️ Processing: <b>{step}</b>
     </p>
   )}

   {result && (
     <div style={{marginTop:"20px"}}>
       <h3>🎉 Page Created</h3>

       <p><b>ID:</b> {result.id}</p>

       {result.link && (
         <a
           href={result.link}
           target="_blank"
           rel="noopener noreferrer"
         >
           View Page
         </a>
       )}
     </div>
   )}

   {logs.length > 0 && (
     <div
       style={{
         marginTop:"20px",
         background:"#111",
         color:"#0f0",
         padding:"15px",
         fontFamily:"monospace",
         maxHeight:"300px",
         overflow:"auto",
         borderRadius:"6px"
       }}
     >

       <h4>Logs</h4>

       {logs.map((log,index)=>(
         <div key={index}>{log}</div>
       ))}

     </div>
   )}

  </div>
 )
}

export default Generator