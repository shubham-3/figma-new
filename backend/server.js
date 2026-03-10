require("dotenv").config()

const express = require("express")
const cors = require("cors")

const figmaRoute = require("./routes/figmaRoute")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Health check route
app.get("/", (req,res)=>{
  res.json({
    status:"Server running",
    time:new Date()
  })
})

// Figma pipeline route
app.use("/figma", figmaRoute)

// Start server
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
 console.log(`🚀 Server running on port ${PORT}`)
})