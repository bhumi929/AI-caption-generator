// ================== GENERATE CAPTION ==================

function generateCaption(){

var platform = document.getElementById("platform").value;
var tone = document.getElementById("tone").value;
var topic = document.getElementById("topic").value;
var emojiLevel = document.getElementById("emojiLevel").value;
document.getElementById("step4").style.display = "none";

if(topic === ""){
alert("Please enter topic");
return;
}

document.getElementById("loader").style.display = "block";

fetch("http://localhost:5000/generate",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
platform:platform,
tone:tone,
topic:topic,
emojiLevel:emojiLevel
})
})

.then(function(res){
return res.json();
})

.then(function(data){

document.getElementById("loader").style.display="none";

var caption=data.caption;

document.getElementById("result-section").style.display="block";

typeEffect(caption);
checkLimit(caption,platform);
saveToHistory(caption);

})

.catch(function(){

document.getElementById("loader").style.display="none";

alert("Server error");

});

}







// ================== TYPE EFFECT ==================

function typeEffect(text){

var result = document.getElementById("result");
result.innerText = "";

var i = 0;

var typing = setInterval(function(){

if(i < text.length){

result.innerText += text.charAt(i);
i++;

}

else{

clearInterval(typing);

document.getElementById("wordCount").innerText =
"Words: " + text.split(" ").length;

}

},15);

}



// ================== CHARACTER LIMIT ==================

function checkLimit(text,platform){

var charInfo = document.getElementById("charInfo");

var limit = 0;

if(platform.includes("Twitter")) limit = 280;
else if(platform.includes("Instagram")) limit = 2200;
else if(platform.includes("LinkedIn")) limit = 3000;
else limit = 1000;

var length = text.length;

if(length > limit){

charInfo.innerText =
"⚠ " + length + "/" + limit + " characters (Limit Exceeded)";

charInfo.className = "limit-exceed";

}

else{

charInfo.innerText =
"✅ " + length + "/" + limit + " characters";

charInfo.className = "limit-ok";

}

}



// ================== COPY TEXT ==================

function copyText(){

var text = document.getElementById("result").innerText;

navigator.clipboard.writeText(text);

var btn = document.querySelector(".copy-btn");

btn.innerText = "Copied ✅";

setTimeout(function(){

btn.innerText = "Copy 📋";

},2000);

}



// ================== DOWNLOAD ==================

function downloadCaption(){

var text = document.getElementById("result").innerText;

var blob = new Blob([text],{type:"text/plain"});

var link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "caption.txt";

link.click();

}



// ================== SAVE HISTORY ==================

function saveToHistory(caption){

var history =
JSON.parse(localStorage.getItem("captions")) || [];

history.unshift(caption);

localStorage.setItem("captions",JSON.stringify(history));

loadHistory();

}



// ================== LOAD HISTORY ==================

function loadHistory(){

var history =
JSON.parse(localStorage.getItem("captions")) || [];

var historyDiv = document.getElementById("history");

historyDiv.innerHTML = "";

history.slice(0,2).forEach(function(item){

var div = document.createElement("div");

div.classList.add("history-item");

div.innerText = item;

historyDiv.appendChild(div);

});

}



// ================== PAGE LOAD ==================

window.onload = function(){

document.getElementById("result-section").style.display = "none";

loadHistory();

};



// ================== TOGGLE THEME ==================

function toggleTheme(){

document.body.classList.toggle("light-mode");

}



// ================== STEP CONTROLS ==================

function showTone(){

var platform = document.getElementById("platform").value;

if(platform !== ""){

document.getElementById("step1").style.display = "none";
document.getElementById("step2").style.display = "block";

}

}

function showEmoji(){

var tone = document.getElementById("tone").value;

if(tone !== ""){

document.getElementById("step2").style.display = "none";
document.getElementById("step3").style.display = "block";

}

}

function showTopic(){

var emoji = document.getElementById("emojiLevel").value;

if(emoji !== ""){

document.getElementById("step3").style.display = "none";
document.getElementById("step4").style.display = "block";

}

}