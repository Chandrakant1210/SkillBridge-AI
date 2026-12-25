// check login token
const token = localStorage.getItem("token");

if(!token){
    window.location.href = "login.html";
}