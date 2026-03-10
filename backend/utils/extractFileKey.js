function extractFileKey(url){

 const parts = url.split("/")
 const index = parts.indexOf("design")

 return parts[index+1]
}

module.exports = extractFileKey