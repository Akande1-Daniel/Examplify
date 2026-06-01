const sidebar =
document.getElementById(
"sidebar"
);

document
.getElementById("menuBtn")
.addEventListener(
"click",
()=>{

sidebar.classList.toggle(
"show"
);

}
);

document
.getElementById("themeBtn")
.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light"
);

localStorage.setItem(
"adminTheme",
document.body.classList.contains(
"light"
)
);

}
);

if(
localStorage.getItem(
"adminTheme"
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

const modal =
document.getElementById(
"userModal"
);

document
.querySelector(".add-btn")
.addEventListener(
"click",
()=>{

modal.style.display=
"flex";

}
);

window.addEventListener(
"click",
(e)=>{

if(e.target===modal){

modal.style.display=
"none";

}

}
);

const ctx =
document.getElementById(
"growthChart"
);

new Chart(ctx,{

type:"bar",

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

label:
"New Users",

data:[
120,
180,
240,
320,
410,
500
]

}]

},

options:{
responsive:true
}

});