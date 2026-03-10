const express = require("express")

const extractFileKey = require("../utils/extractFileKey")
const fetchFigmaFile = require("../services/figmaService")
const parseFigmaData = require("../services/parserService")
const generateWordPressCode = require("../services/aiService")
const createPage = require("../services/wordpressService")

const router = express.Router()

router.post("/import", async(req,res)=>{

 try{

   const {figmaUrl} = req.body

   const fileKey = extractFileKey(figmaUrl)

   const figmaData = await fetchFigmaFile(fileKey)

   const parsedLayout = parseFigmaData(figmaData)

   const wpCode = await generateWordPressCode(parsedLayout)

   const page = await createPage(wpCode)

   res.json(page)

 }catch(err){

   console.error(err)
   res.status(500).send("Error generating website")

 }

})

module.exports = router