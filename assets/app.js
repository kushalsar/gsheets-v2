const API = "https://script.google.com/macros/s/AKfycbxw09ntOcYhL_xl8rXmNSx9jfEFOoxhL_6F5pdtRI-X6prV9hdaG5kOvIo3Sa__moelXg/exec";
const SHARED_SECRET = "";

async function submitRow(data){
  const res = await fetch(API, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({...data, _secret: SHARED_SECRET})
  });
  if(!res.ok) throw new Error("HTTP "+res.status);
  return await res.json();
}

async function fetchRows(){
  const res = await fetch(API+"?view=rows");
  if(!res.ok) throw new Error("HTTP "+res.status);
  return await res.json();
}

console.log("app.js loaded; submitRow defined?", typeof submitRow);
