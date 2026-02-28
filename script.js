// LOGIN
async function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const msg = document.getElementById('login-message');

    if(!username || !password) { msg.innerText="All fields are required"; return; }

    try {
        const res = await fetch('/login', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({username,password}) });
        const data = await res.json();
        if(data.success) window.location.href="levels.html";
        else { msg.style.color="red"; msg.innerText=data.message; }
    } catch(e){ msg.style.color="red"; msg.innerText="Server error"; console.error(e);}
}

// SIGNUP
async function signup() {
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const msg = document.getElementById('signup-message');

    if(!username || !password){ msg.innerText="All fields are required"; return; }

    try {
        const res = await fetch('/signup', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({username,password}) });
        const data = await res.json();
        if(data.success){ msg.style.color="green"; msg.innerText="Account created! Redirecting..."; setTimeout(()=>{window.location.href="login.html";},1500);}
        else { msg.style.color="red"; msg.innerText=data.message; }
    } catch(e){ msg.style.color="red"; msg.innerText="Server error"; console.error(e);}
}

// SHOW LESSONS
async function showLessons(level){
    try{
        const res = await fetch(`/lessons?level=${level}`);
        const lessons = await res.json();
        const listDiv = document.getElementById('lessons-list');
        listDiv.innerHTML='';
        if(lessons.length===0){ listDiv.innerHTML=`<p>No lessons for ${level}</p>`; return;}
        lessons.forEach(l=>{ const p=document.createElement('p'); p.innerText=l.title; listDiv.appendChild(p);});
    } catch(e){ console.error(e); document.getElementById('lessons-list').innerHTML=`<p>Server error</p>`;}
}