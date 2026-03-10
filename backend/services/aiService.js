const OpenAI = require("openai")
const fs = require("fs")
const path = require("path")

// ---------- ENV CHECK ----------
if (!process.env.GROQ_API_KEY) {
  throw new Error("Missing GROQ_API_KEY in environment variables")
}

// ---------- CLIENT ----------
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
})

// ---------- CACHE SETUP ----------
const CACHE_DIR = path.join(__dirname, "../cache")

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR)
}

// ---------- UTILS ----------

function generateCacheKey(layout) {
  return Buffer.from(JSON.stringify(layout)).toString("base64").slice(0, 32)
}

function getCachePath(key) {
  return path.join(CACHE_DIR, `${key}.json`)
}

function saveCache(key, data) {
  const file = getCachePath(key)
  fs.writeFileSync(file, JSON.stringify(data, null, 2))
}

function readCache(key) {
  const file = getCachePath(key)
  if (fs.existsSync(file)) {
    return JSON.parse(fs.readFileSync(file))
  }
  return null
}

function cleanAIResponse(text) {
  if (!text) return ""
  return text.replace(/```html|```/g, "").trim()
}

// ---------- MAIN SERVICE ----------

async function generateWordPressCode(layout) {

  console.log("------ AI GENERATION STARTED ------")

  const cacheKey = generateCacheKey(layout)

  // ---------- CACHE CHECK ----------
  const cached = readCache(cacheKey)

  if (cached) {
    console.log("⚡ Cache hit – skipping AI generation")
    return cached.wordpressCode
  }

  try {

    console.log("Step 1: Layout received")
    console.log(JSON.stringify(layout, null, 2))

    const prompt = `
You are a senior WordPress developer.

Convert the following layout JSON into WordPress Gutenberg block HTML.

Rules:
- Return ONLY valid Gutenberg block HTML
- No explanations
- No markdown
- Output must render correctly in WordPress editor

Layout JSON:
${JSON.stringify(layout, null, 2)}
`

    console.log("Step 2: Prompt prepared")

    // ---------- AI REQUEST ----------
    console.log("Step 3: Sending request to Groq")

    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "user", content: prompt }
      ],
      temperature: 0.2,
      max_completion_tokens: 4096
    })

    console.log("Step 4: AI response received")

    const raw = response.choices?.[0]?.message?.content || ""
    const wordpressCode = cleanAIResponse(raw)

    console.log("Generated WordPress HTML:")
    console.log("--------------------------------")
    console.log(wordpressCode)
    console.log("--------------------------------")

    // ---------- SAVE CACHE ----------
    saveCache(cacheKey, {
      layout,
      wordpressCode,
      createdAt: new Date()
    })

    console.log("💾 AI response cached")

    console.log("------ AI GENERATION COMPLETE ------")

    return wordpressCode

  } catch (error) {

    console.error("❌ AI GENERATION FAILED")

    if (error.response) {
      console.error(error.response.data)
    } else {
      console.error(error.message)
    }

    throw new Error("AI generation failed")
  }
}

module.exports = generateWordPressCode