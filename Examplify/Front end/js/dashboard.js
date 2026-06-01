const sidebar =
document.getElementById(
"sidebar"
);

const menuBtn =
document.getElementById(
"menuBtn"
);

menuBtn.addEventListener(
"click",
()=>{
sidebar.classList.toggle(
"show"
);
}
);

const themeBtn =
document.getElementById(
"themeBtn"
);

themeBtn.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light"
);

localStorage.setItem(
"dashboardTheme",
document.body.classList.contains(
"light"
)
);

}
);

if(
localStorage.getItem(
"dashboardTheme"
)==="true"
){

document.body.classList.add(
"light"
);

}

document
.getElementById("logoutBtn")
.addEventListener(
"click",
()=>{

localStorage.removeItem(
"token"
);

window.location=
"login.html";

}
);

const ctx =
document.getElementById(
"scoreChart"
);

new Chart(ctx,{

type:"line",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun"
],

datasets:[{

label:"Scores",

data:[
65,
72,
78,
85,
92,
97
],

borderWidth:3,

tension:.4

}]

},

options:{
responsive:true
}

});