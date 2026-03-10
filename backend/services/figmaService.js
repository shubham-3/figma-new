const axios = require("axios")

const cache = new Map()

async function fetchFigmaFile(fileKey){

 if(cache.has(fileKey)){
   console.log("⚡ Using cached Figma file")
   return cache.get(fileKey)
 }

 console.log("Fetching from Figma API...")

 const res = await axios.get(
   `https://api.figma.com/v1/files/${fileKey}`,
   {
     headers:{
       "X-Figma-Token":process.env.FIGMA_TOKEN
     }
   }
 )

 cache.set(fileKey,res.data)

 return res.data
}

module.exports = fetchFigmaFile