
const c=document.getElementById('content');
let d='',t='';
function intro(){c.innerHTML=`<h2 style="color:#8B3A52">Hey ❤️</h2><p>I made something just for you.</p><button onclick="ask()">Open</button>`}
function ask(){c.innerHTML=`<h2 style="color:#8B3A52">Will you go on a date with me?</h2><button onclick="pick()">YES ❤️</button><button id="no">NO</button>`;let n=document.getElementById('no');n.onmouseover=()=>{n.style.transform=`translate(${Math.random()*120-60}px,${Math.random()*80-40}px) scale(${0.8+Math.random()*0.2})`;};}
function pick(){c.innerHTML=`<h2>When are you free?</h2><input type=date id=dt><input type=time id=tm><button onclick="fee()">Next</button>`}
function fee(){d=dt.value;t=tm.value;c.innerHTML=`<h2>Date Agreement™</h2><p>Dinner: $0.00<br>Processing Fee: 1 Hug 🤗<br><b>Total: $0.00</b><br><small>Emotionally priceless. This is just a joke.</small></p><button onclick="done()">Approve Date ❤️</button>`}
function done(){c.innerHTML=`<h2>🎉 It's a Date! 🎉</h2><p>See you on <b>${d||'our special day'}</b> ${t}</p><button onclick="intro()">Start Again</button>`}
intro();
