const menuBtn =
document.getElementById(
"menuBtn"
);

const navMenu =
document.getElementById(
"navMenu"
);

menuBtn.addEventListener(
"click",
()=>{
navMenu.classList.toggle(
"active"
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
"theme",
document.body.classList.contains(
"light"
)
);

}
);

if(
localStorage.getItem("theme")
==="true"
){

document.body.classList.add(
"light"
);

}

document
.querySelectorAll(".faq-btn")
.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

const content =
btn.nextElementSibling;

content.style.display =
content.style.display==="block"
? "none"
: "block";

});

});