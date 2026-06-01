const API =
"http://localhost:5000/api/auth";

/* LOGIN */

document
.getElementById("loginForm")
?.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const body={

email:
document.getElementById(
"email"
).value,

password:
document.getElementById(
"password"
).value

};

const res=
await fetch(
`${API}/login`,
{
method:"POST",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify(body)
}
);

const data=
await res.json();

if(data.token){

localStorage.setItem(
"token",
data.token
);

window.location=
"dashboard.html";

}else{

alert(data.message);

}

}
);

/* REGISTER */

document
.getElementById("registerForm")
?.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const password=
document.getElementById(
"password"
).value;

const confirm=
document.getElementById(
"confirmPassword"
).value;

if(password!==confirm){

alert(
"Passwords do not match"
);

return;

}

const body={

name:
document.getElementById(
"name"
).value,

email:
document.getElementById(
"email"
).value,

password

};

const res=
await fetch(
`${API}/register`,
{
method:"POST",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify(body)
}
);

const data=
await res.json();

alert(data.message);

}
);

/* FORGOT PASSWORD */

document
.getElementById("forgotForm")
?.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const email=
document.getElementById(
"email"
).value;

const res=
await fetch(
`${API}/forgot-password`,
{
method:"POST",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify({
email
})
}
);

const data=
await res.json();

alert(data.message);

}
);

/* GOOGLE LOGIN */

document
.getElementById(
"googleLogin"
)
?.addEventListener(
"click",
()=>{

window.location=
`${API}/google`;

}
);

document
.getElementById(
"googleRegister"
)
?.addEventListener(
"click",
()=>{

window.location=
`${API}/google`;

}
);