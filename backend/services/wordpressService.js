const axios = require("axios")

async function createPage(content){

 const response = await axios.post(
   `${process.env.WP_URL}/wp-json/wp/v2/pages`,
   {
     title:"AI Generated Page",
     content:content,
     status:"publish"
   },
   {
     auth:{
       username:process.env.WP_USERNAME,
       password:process.env.WP_PASSWORD
     }
   }
 )

 return response.data
}

module.exports = createPage