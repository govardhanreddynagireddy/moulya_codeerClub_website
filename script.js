let role='student',page='Dashboard',step=1,type='',alerts=[
{id:'AL-1048',type:'Medical',student:'Ananya Rao',location:'Library — 2nd Floor',status:'Pending'},
{id:'AL-1047',type:'Security',student:'Rohan Kumar',location:'North Gate',status:'Accepted'},
{id:'AL-1046',type:'Fire',student:'Meghana S.',location:'CSE Block — Lab 204',status:'Resolved'}];

const studentNav=[['Dashboard','🏠'],['Emergency','🚨'],['Contacts','☎'],['History','◷'],['Notifications','🔔'],['Profile','👤']];
const authorityNav=[['Overview','🏠'],['Active Alerts','🚨'],['Map','⌖'],['History','◷'],['Contacts','☎'],['Settings','⚙']];

function badge(s){return `<span class="badge ${s.toLowerCase().replaceAll(' ','-')}">${s}</span>`}
function setPage(p){page=p;render()}
function renderNav(){
 let items=role==='student'?studentNav:authorityNav;
 nav.innerHTML=items.map(x=>`<button class="nav ${page===x[0]?'active':''}" onclick="setPage('${x[0]}')">${x[1]} ${x[0]}</button>`).join('');
 crumb.textContent=role==='student'?'Student Portal · Emergency ready':'Authority Console · Live operations';
}
function dashboard(){
 return `<div class="content"><section class="hero"><div><small>WEDNESDAY · AUG 12, 2026</small><h1>Stay safe, stay connected.</h1><p class="muted">One tap starts the campus response workflow.</p></div><span class="status">✓ Campus systems operational</span></section>
 <section class="sos"><div><h2>Need immediate help?</h2><p>Choose SOS only when you need campus emergency assistance.</p></div><button onclick="setPage('Emergency')">🚨 SOS</button></section>
 <h3>Quick actions</h3><div class="grid">
 ${quick('❤️','Medical','medical')} ${quick('🔥','Fire','fire')} ${quick('🛡','Security','security')} ${quick('☎','Emergency Contacts','other','Contacts')}
 </div><div class="two"><div class="list"><h3 style="padding:17px;margin:0">Recent activity</h3>${alerts.map(row).join('')}</div><div class="card"><h3>Safety checklist</h3><p>✓ Keep your phone charged</p><p>✓ Know your nearest exit</p><p>✓ Keep emergency contacts updated</p></div></div></div>`;
}
function quick(icon,name,cls,target='Emergency'){return `<button class="card" onclick="setPage('${target}')"><div class="icon ${cls}">${icon}</div><b>${name}</b><span>Campus safety action</span></button>`}
function row(a){return `<div class="row"><div>${a.type==='Medical'?'❤️':a.type==='Fire'?'🔥':'🛡'}</div><div><b>${a.type} · ${a.id}</b><span>${a.location}</span></div>${badge(a.status)}</div>`}

function emergency(){
 if(step===4)return `<div class="content page"><div class="success"><div style="font-size:45px">✅</div><h1>Help is on the way.</h1><p class="muted">Alert <b>${alerts[0].id}</b> was sent successfully.</p><p>${alerts[0].type} · ${alerts[0].location}</p><button class="primary" onclick="setPage('Dashboard')">Back to Dashboard</button></div></div>`;
 if(step===1)return `<div class="content page"><h1>Request immediate help</h1><p class="muted">Choose the emergency type.</p>
 ${[['❤️','Medical','medical'],['🔥','Fire','fire'],['🛡','Security','security'],['⚠','Other','other']].map(x=>`<button class="type" onclick="choose('${x[1]}')"><div class="type-icon ${x[2]}">${x[0]}</div><div><b>${x[1]} emergency</b><span class="muted">Select this for a ${x[1].toLowerCase()} emergency.</span></div>›</button>`).join('')}</div>`;
 if(step===2)return `<div class="content page"><div class="confirm"><h1>Confirm ${type} emergency?</h1><p class="muted">You will review your location before the alert is sent.</p><div class="actions"><button class="secondary" onclick="step=1;render()">Go back</button><button class="primary" onclick="step=3;render()">Continue</button></div></div></div>`;
 return `<div class="content page"><div class="confirm"><h1>📍 Confirm location</h1><p class="muted">Review the location shared with the response team.</p><div class="map">Campus map · Library / CSE / Hostel</div><select id="loc" style="width:100%;padding:12px;margin-top:15px"><option>Library — 2nd Floor</option><option>CSE Block — Lab 204</option><option>North Gate</option><option>Hostel B</option></select><div class="actions"><button class="secondary" onclick="step=2;render()">Go back</button><button class="primary" onclick="sendAlert()">🚨 Send alert</button></div></div></div>`;
}
function choose(t){type=t;step=2;render()}
function sendAlert(){alerts.unshift({id:'AL-'+(1049+alerts.length),type,student:'Govardhan Reddy',location:document.getElementById('loc').value,status:'Pending'});step=4;render()}

function authority(){
 let active=alerts.filter(a=>a.status!=='Resolved');
 return `<div class="content"><div class="hero"><div><small>LIVE OPERATIONS</small><h1>Authority Overview</h1><p class="muted">Monitor and coordinate campus emergencies.</p></div></div>
 <div class="stats"><div class="card stat">Active alerts<b>${active.length}</b></div><div class="card stat">Teams responding<b>4</b></div><div class="card stat">Avg response<b>3m 42s</b></div><div class="card stat">Resolved today<b>${alerts.filter(a=>a.status==='Resolved').length}</b></div></div>
 <div class="two"><div class="list"><h3 style="padding:17px;margin:0">Active alerts</h3>${active.length?active.map(a=>`<div class="row"><div>${a.type==='Medical'?'❤️':a.type==='Fire'?'🔥':'🛡'}</div><div><b>${a.type} · ${a.id}</b><span>${a.student} · ${a.location}</span></div>${badge(a.status)} ${a.status==='Pending'?`<button class="accept" onclick="acceptAlert('${a.id}')">Accept</button>`:`<button class="resolve" onclick="resolveAlert('${a.id}')">Resolve</button>`}</div>`).join(''):'<div class="empty">✓ All clear</div>'}</div><div class="card"><h3>Campus Map</h3><div class="map">📍 Active response locations</div></div></div></div>`;
}
function acceptAlert(id){alerts=alerts.map(a=>a.id===id?{...a,status:'Accepted'}:a);render()}
function resolveAlert(id){alerts=alerts.map(a=>a.id===id?{...a,status:'Resolved'}:a);render()}

function simple(){
 if(page==='Contacts')return `<div class="content page"><h1>Emergency Contacts</h1>${['🛡 Campus Security','❤️ Campus Medical','🔥 Fire & Safety'].map(x=>`<div class="card" style="margin:10px 0"><b>${x}</b><span>+91 80000 11001</span><button class="primary" style="margin-top:8px">Call</button></div>`).join('')}</div>`;
 if(page==='History')return `<div class="content page"><h1>Emergency History</h1><div class="list">${alerts.map(row).join('')}</div></div>`;
 return `<div class="content empty"><h1>${page}</h1><p>This demo screen is ready for extension.</p></div>`;
}
function render(){renderNav();app.innerHTML=role==='student'?(page==='Dashboard'?dashboard():page==='Emergency'?emergency():simple()):(page==='Overview'?authority():simple())}
studentBtn.onclick=()=>{role='student';page='Dashboard';step=1;render()}
authorityBtn.onclick=()=>{role='authority';page='Overview';render()}
menu.onclick=()=>sidebar.classList.toggle('open');
render();