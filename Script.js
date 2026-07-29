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
