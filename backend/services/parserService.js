function parseNode(node, result=[]){

 if(node.type === "TEXT"){
   result.push({
     type:"text",
     value:node.characters
   })
 }

 if(node.type === "FRAME"){
   result.push({
     type:"section",
     name:node.name
   })
 }

 if(node.children){
   node.children.forEach(child=>parseNode(child,result))
 }

 return result
}

function parseFigmaData(data){

 const document = data.document

 return parseNode(document)
}

module.exports = parseFigmaData