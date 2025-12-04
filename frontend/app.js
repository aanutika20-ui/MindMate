// app.js - common functions: auth, fetch wrappers, dark mode placeholder
const apiBase = "http://localhost:5000";

async function apiPost(path, body){
  const res = await fetch(apiBase + path, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(body)
  });
  return res.json();
}

async function apiGet(path){
  const res = await fetch(apiBase + path);
  return res.json();
}

function saveUser(userId, username){
  localStorage.setItem("mindmate_userId", userId);
  localStorage.setItem("mindmate_username", username);
}

function getUser(){
  return {
    userId: localStorage.getItem("mindmate_userId"),
    username: localStorage.getItem("mindmate_username")
  };
}

function logout(){
  localStorage.removeItem("mindmate_userId");
  localStorage.removeItem("mindmate_username");
  window.location.href = "login.html";
}
