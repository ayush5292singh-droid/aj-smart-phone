function unlock(){
document.getElementById("lockScreen").classList.add("hidden");
document.getElementById("homeScreen").classList.remove("hidden");
}

function updateTime(){
let now=new Date();
let h=String(now.getHours()).padStart(2,"0");
let m=String(now.getMinutes()).padStart(2,"0");
document.getElementById("time").innerHTML=h+":"+m;
}

updateTime();
setInterval(updateTime,1000);

function openAJ(){
document.getElementById("homeScreen").classList.add("hidden");
document.getElementById("ajScreen").classList.remove("hidden");
}

function goHome(){
document.getElementById("ajScreen").classList.add("hidden");
document.getElementById("homeScreen").classList.remove("hidden");
}

function sendMessage(){

let input=document.getElementById("userInput");
let chat=document.getElementById("chatBox");

let text=input.value.trim();

if(text==="") return;

chat.innerHTML+="<p><b>You:</b> "+text+"</p>";

let reply="I'm still learning.";

let t=text.toLowerCase();

if(t.includes("hello")) reply="Hello! 👋";
else if(t.includes("hi")) reply="Hi there!";
else if(t.includes("time")) reply="Current time: "+new Date().toLocaleTimeString();
else if(t.includes("date")) reply="Today's date: "+new Date().toLocaleDateString();
else if(t.includes("your name")) reply="My name is AJ.";

chat.innerHTML+="<p><b>AJ:</b> "+reply+"</p>";

chat.scrollTop=chat.scrollHeight;

input.value="";
}
