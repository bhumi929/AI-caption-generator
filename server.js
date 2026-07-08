var express = require("express");
var cors = require("cors");
var dotenv = require("dotenv");
var axios = require("axios");

dotenv.config();

var app = express();

app.use(cors());
app.use(express.json());

app.post("/generate", async function(req,res){

console.log("Request:",req.body);

var platform = req.body.platform;
var tone = req.body.tone;
var topic = req.body.topic;
var emojiLevel = req.body.emojiLevel;

var emojiInstruction="";

if(emojiLevel==="none"){
emojiInstruction="Do not use emojis.";
}
else if(emojiLevel==="low"){
emojiInstruction="Use 1-2 emojis.";
}
else if(emojiLevel==="medium"){
emojiInstruction="Use some emojis.";
}
else{
emojiInstruction="Use many engaging emojis.";
}

try{

var response = await axios.post(

"https://api.groq.com/openai/v1/chat/completions",

{
model:"openai/gpt-oss-120b",

messages:[
{
role:"system",
content:"You are a creative social media caption generator."
},
{
role:"user",
content:`Write a ${tone} caption about ${topic} for ${platform}. ${emojiInstruction}`
}
],

temperature:0.9,
max_tokens:120

},

{
headers:{
Authorization:"Bearer "+process.env.GROQ_API_KEY,
"Content-Type":"application/json"
}
}

);

var caption=response.data.choices[0].message.content;

res.json({caption:caption});

}

catch(error){

console.log("ERROR:",error.response?.data || error.message);

res.status(500).json({error:"AI Error"});

}

});

app.listen(5000,function(){

console.log("Server running on port 5000");

});