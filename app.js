const $=id=>document.getElementById(id);
const KEY='jarvis_free_reminders_v1';
let reminders=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function save(){localStorage.setItem(KEY,JSON.stringify(reminders));render()}
function speak(t){if('speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=1; speechSynthesis.speak(u)}}
function say(t){addLine('bot','JARVIS: '+t);speak(t)}
function addLine(cls,t){const p=document.createElement('p');p.className=cls;p.textContent=t;$('chat').appendChild(p);$('chat').scrollTop=$('chat').scrollHeight}
function render(){const el=$('reminders');el.innerHTML='';if(!reminders.length){el.innerHTML='<p class="muted">No reminders saved yet.</p>';return}reminders.sort((a,b)=>a.when-b.when).forEach(r=>{const d=document.createElement('div');d.className='reminder';const info=document.createElement('div');const strong=document.createElement('strong');strong.textContent=r.text;const small=document.createElement('small');small.textContent=new Date(r.when).toLocaleString();info.append(strong,small);const del=document.createElement('button');del.textContent='DONE';del.className='secondary';del.onclick=()=>{reminders=reminders.filter(x=>x.id!==r.id);save()};d.append(info,del);el.append(d)})}
function parseReminder(s){const low=s.toLowerCase();if(!/(remind me|reminder)/.test(low))return null;let when=new Date();when.setSeconds(0,0);if(low.includes('tomorrow'))when.setDate(when.getDate()+1);else if(low.includes('next week'))when.setDate(when.getDate()+7);else if(low.includes('today')){}else return null;
let m=low.match(/(?:at\s*)(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);if(m){let h=+m[1],min=+(m[2]||0);if(m[3]==='pm'&&h<12)h+=12;if(m[3]==='am'&&h===12)h=0;when.setHours(h,min,0,0)}else{when.setHours(9,0,0,0)}
let task=s.replace(/remind me|set (a )?reminder|reminder/ig,'').replace(/tomorrow|next week|today/ig,'').replace(/at\s*\d{1,2}(?::\d{2})?\s*(am|pm)?/ig,'').replace(/^\s*(to|about)\s*/i,'').trim();
if(!task)task='your task';return {text:task,when}}
function handle(s){s=s.trim();if(!s)return;addLine('user',s);const l=s.toLowerCase();
if(/daily briefing|briefing|my reminders/.test(l)){briefing();return}
if(/what('s| is) the time|current time/.test(l)){say('It is '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'.');return}
if(/what('s| is) today|what date|today's date/.test(l)){say('Today is '+new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'.');return}
if(/hello|hey jarvis|hi jarvis/.test(l)){say('Hello. How can I help?');return}
const candidate=parseReminder(s);if(candidate){const date=candidate.when.toLocaleString();if(!confirm('Save this reminder?\n\n'+candidate.text+'\n'+date)){say('I did not save it.');return}reminders.push({id:Date.now()+Math.random(),text:candidate.text,when:candidate.when.getTime(),notified:false});save();say('Reminder saved on this device.');return}
if(/help|what can you do/.test(l)){say('I can tell you the date and time, save reminders when you give a day and time, and read your daily briefing. I am running in free local mode, so I cannot answer every general knowledge question.');return}
say('I can help with the date, time, reminders, and daily briefing. Try saying: remind me tomorrow at 4 pm to study.')}
function briefing(){const now=Date.now(),today=new Date();const end=new Date(today);end.setHours(23,59,59,999);const due=reminders.filter(r=>r.when<=end.getTime()).sort((a,b)=>a.when-b.when);if(!due.length){say('Your briefing is ready. You have no reminders due today.');return}say('Your briefing. You have '+due.length+' reminder'+(due.length===1?'':'s')+' due today. '+due.map(r=>r.text+' at '+new Date(r.when).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})).join('. ')+'.')}
$('send').onclick=()=>{handle($('message').value);$('message').value=''};$('message').addEventListener('keydown',e=>{if(e.key==='Enter')$('send').click()});$('brief').onclick=briefing;
$('clear').onclick=()=>{if(confirm('Delete all reminders saved in this browser?')){reminders=[];save();say('All reminders have been cleared.')}};
$('mic').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){say('Speech recognition is not available in this browser. Please type your command.');return}const rec=new SR();rec.lang=navigator.language||'en-US';rec.interimResults=false;rec.maxAlternatives=1;$('status').textContent='LISTENING';rec.onresult=e=>handle(e.results[0][0].transcript);rec.onerror=()=>say('I could not hear that. You can type instead.');rec.onend=()=>$('status').textContent='READY';rec.start()};
function tick(){const now=new Date();$('clock').textContent=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'})+' · '+now.toLocaleTimeString();reminders.forEach(r=>{if(!r.notified&&r.when<=Date.now()){r.notified=true;save();say('Reminder: '+r.text);if('Notification'in window&&Notification.permission==='granted')new Notification('JARVIS reminder',{body:r.text})}})}
$('clock').textContent='';render();tick();setInterval(tick,15000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
