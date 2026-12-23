(function(){
var modules=[
["AI Intelligence Center","RUCHI AI Mentor|Socratic Learning AI|Concept Connection AI|AI Doubt Detector|Smart Explanation Engine"],
["Virtual Hospital Experience","Virtual Hospital Tour|Virtual Patient Interaction|Ward Management Simulator|Nursing Shift Simulator|Emergency Decision Simulator"],
["Advanced Nursing Knowledge","Disease Relationship Map|Human Body 3D Explorer|Medical Terminology Decoder|Lab Report Learning Studio|Medical Abbreviation Universe"],
["Practical Intelligence","Procedure Logic Builder|Clinical Observation Trainer|Patient Communication Lab|Documentation Practice Studio|Patient Safety Challenge"],
["Smart Learning Technology","Knowledge Graph|Adaptive Learning Path|Topic Difficulty Heatmap|Learning DNA Profile|Smart Revision Predictor"],
["Creative Learning Studio","Nursing Podcast Studio|AI Story Learning|Visual Concept Generator|Animated Learning Timeline|Interactive Nursing Dictionary"],
["Professional Development","Nursing Career Navigator|Professional Ethics Lab|Communication Skills Academy|Hospital Department Explorer|Nursing Research Explorer"],
["Personal Intelligence Dashboard","Student Intelligence Score|Learning Time Analytics|Cognitive Load Monitor|Achievement Portfolio|Personal Learning Timeline"],
["Interactive Learning Experiences","Nursing Escape Room|Medical Mystery Lab|Anatomy Puzzle World|Nursing Debate Arena|Knowledge Battle Room"],
["Next-Generation Platform Intelligence","Offline AI Knowledge Vault|Universal Nursing Search|Multilingual Nursing Mode|Smart Content Recommendation|RUCHI Digital Twin"]
];
var key="ruchi_v2_workspace_v1";
function data(){try{return JSON.parse(localStorage.getItem(key)||"{}")}catch(e){return {}}}
function put(d){localStorage.setItem(key,JSON.stringify(d))}
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function render(){
var root=document.getElementById("v2-groups");if(!root)return;
var q=(document.getElementById("v2-search").value||"").toLowerCase();
var f=document.getElementById("v2-filter").value;
root.innerHTML=modules.map(function(m,i){
if(f&&f!==m[0])return "";
var names=m[1].split("|").filter(function(n){return !q||(n+" "+m[0]).toLowerCase().indexOf(q)>=0});
if(!names.length)return "";
return '<section class="v2-group"><header class="v2-group-title"><span>'+("0"+(i+1)).slice(-2)+'</span><h3>'+esc(m[0])+'</h3></header><div class="v2-cards">'+names.map(function(n){return '<button class="v2-feature" type="button" onclick="RUCHI2.open(\'+n+\')"><b>'+esc(n)+'</b><small>'+esc(description(n))+'</small><em>OPEN WORKSPACE ↗</em></button>'}).join("")+'</div></section>';
}).join("")||"<p>No matching features.</p>";
var d=data();document.getElementById("v2-saved").textContent=(d.entries||[]).length+(d.topics||[]).length;
document.getElementById("v2-hard").textContent=(d.topics||[]).filter(function(t){return t.level==="Difficult"}).length;
}
function description(n){
if(/AI Mentor|Socratic/.test(n))return "Study guidance through the existing RUCHI AI hub; live AI depends on its configured backend.";
if(/Hospital|Department/.test(n))return "Explore common hospital departments and their broad learning roles.";
if(/Patient|Communication/.test(n))return "Practice respectful communication using fictional learning cases only.";
if(/Dictionary|Decoder|Abbreviation/.test(n))return "Search a small offline glossary and save your own terms.";
if(/Revision|Learning Path|Recommendation|Heatmap/.test(n))return "Save a study topic, rate its difficulty and plan revision.";
if(/Concept|Graph|Relationship|Visual/.test(n))return "Create and save a concept map linking related learning topics.";
if(/Quiz|Battle|Puzzle|Escape|Safety Challenge/.test(n))return "Practice with short, safe knowledge questions.";
if(/Documentation/.test(n))return "Use fictional notes only. Never enter real patient information.";
if(/Clinical|Procedure|Emergency|Ward|Shift|Lab Report/.test(n))return "Educational practice only; not a substitute for supervised clinical training.";
return "Save study notes, learning prompts and personal milestones on this device.";
}
function panel(n,html){document.getElementById("v2-title").textContent=n;document.getElementById("v2-desc").textContent=description(n);document.getElementById("v2-body").innerHTML=html}
window.RUCHI2={
open:function(n){
if(/AI Mentor|Socratic/.test(n)){panel(n,'<p>Live AI depends on the existing RUCHI AI backend.</p><button onclick="show(\'ai-hub\')">Open RUCHI AI →</button>');return}
if(/Dictionary|Decoder|Abbreviation/.test(n)){panel(n,'<label>Search term</label><input id="v2-term" placeholder="e.g. asepsis"><button onclick="RUCHI2.lookup()">Search</button><div id="v2-result"></div><label>Your own term</label><input id="v2-own" placeholder="Term"><textarea id="v2-meaning" placeholder="Meaning"></textarea><button onclick="RUCHI2.saveTerm()">Save term</button>');return}
if(/Concept|Graph|Relationship|Visual/.test(n)){var d=data();panel(n,'<label>Main concept</label><input id="v2-main"><label>Related concepts (comma separated)</label><textarea id="v2-related"></textarea><button onclick="RUCHI2.saveConcept()">Save map</button><div class="v2-result">'+(d.maps||[]).map(function(x){return '<p><b>'+esc(x.main)+'</b> → '+esc(x.related.join(", "))+'</p>'}).join("")+'</div>');return}
if(/Revision|Learning Path|Recommendation|Heatmap/.test(n)){var d=data();panel(n,'<label>Topic</label><input id="v2-topic"><label>Difficulty</label><select id="v2-level"><option>Easy</option><option>Medium</option><option>Difficult</option></select><label>Review date</label><input id="v2-date" type="date"><button onclick="RUCHI2.saveTopic()">Save topic</button><div class="v2-result">'+(d.topics||[]).map(function(x){return '<p>'+esc(x.topic)+' · '+esc(x.level)+' · '+esc(x.date)+'</p>'}).join("")+'</div>');return}
if(/Quiz|Battle|Puzzle|Escape|Safety Challenge/.test(n)){panel(n,'<p>What is the main purpose of hand hygiene?</p><button onclick="RUCHI2.answer(false)">To replace all other precautions</button><button onclick="RUCHI2.answer(true)">To reduce microorganism spread</button><div id="v2-feedback"></div>');return}
var d=data(),entries=(d.entries||[]).filter(function(x){return x.feature===n});
panel(n,'<label>Learning note or prompt</label><textarea id="v2-entry" rows="4"></textarea><label>Topic tag</label><input id="v2-tag"><button onclick="RUCHI2.saveEntry(\'+n+\')">Save to workspace</button><div class="v2-result">'+entries.map(function(x){return '<p>'+esc(x.value)+'</p>'}).join("")+'</div>');
},
saveEntry:function(n){var v=document.getElementById("v2-entry").value.trim();if(!v){alert("Write an entry first.");return}var d=data();d.entries=d.entries||[];d.entries.push({feature:n,value:v,tag:document.getElementById("v2-tag").value,date:new Date().toISOString()});put(d);render();alert("Saved on this device.")},
saveConcept:function(){var m=document.getElementById("v2-main").value.trim(),r=document.getElementById("v2-related").value.split(",").map(function(x){return x.trim()}).filter(Boolean);if(!m||!r.length){alert("Add a main concept and related concepts.");return}var d=data();d.maps=d.maps||[];d.maps.push({main:m,related:r});put(d);render();alert("Concept map saved.")},
saveTopic:function(){var t=document.getElementById("v2-topic").value.trim();if(!t){alert("Enter a topic.");return}var d=data();d.topics=d.topics||[];d.topics.push({topic:t,level:document.getElementById("v2-level").value,date:document.getElementById("v2-date").value});put(d);render();alert("Topic saved.")},
lookup:function(){var q=document.getElementById("v2-term").value.toLowerCase(),dict=[["asepsis","Practices intended to prevent contamination."],["tachycardia","Heart rate faster than the usual resting range."],["bradycardia","Heart rate slower than the usual resting range."],["hypoxia","Reduced oxygen availability at tissue level."],["dyspnea","Difficult or uncomfortable breathing."],["edema","Swelling from excess fluid in tissues."]],a=dict.filter(function(x){return x[0].indexOf(q)>=0});document.getElementById("v2-result").innerHTML=a.map(function(x){return "<p><b>"+esc(x[0])+"</b>: "+esc(x[1])+"</p>"}).join("")||"No offline match; check your textbook."},
saveTerm:function(){var t=document.getElementById("v2-own").value.trim(),m=document.getElementById("v2-meaning").value.trim();if(!t||!m){alert("Add both term and meaning.");return}var d=data();d.entries=d.entries||[];d.entries.push({feature:"Interactive Nursing Dictionary",value:t+" — "+m});put(d);render();alert("Term saved.")},
answer:function(ok){document.getElementById("v2-feedback").textContent=ok?"Correct. Hand hygiene reduces microorganism transmission.":"Review the purpose of hand hygiene."},
exportData:function(){var b=new Blob([JSON.stringify(data(),null,2)],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="ruchi-2-workspace-backup.json";a.click();URL.revokeObjectURL(u)}
};
function init(){
var c=document.querySelector(".container"),f=document.querySelector("footer");
if(c&&!document.getElementById("v2-studio"))c.insertAdjacentHTML("beforeend",'<section id="v2-studio" class="section"><div class="v2-hero"><div><div class="v2-kicker">RUCHI GNM • NEXT GENERATION LEARNING</div><h2>RUCHI 2.0 Workspace</h2><p>50 learning features across ten modules. Existing RUCHI sections are preserved.</p></div><div class="v2-orbit">✚</div></div><div class="v2-stats"><div><strong>50</strong><span>Features</span></div><div><strong id="v2-saved">0</strong><span>Saved entries</span></div><div><strong id="v2-hard">0</strong><span>Difficult topics</span></div></div><div class="v2-toolbar"><input id="v2-search" placeholder="Search all features"><select id="v2-filter"><option value="">All modules</option>'+modules.map(function(m){return "<option>"+esc(m[0])+"</option>"}).join("")+'</select><button class="secondary" onclick="RUCHI2.exportData()">Export data</button></div><div id="v2-groups"></div><div class="card v2-workbench"><div class="v2-kicker">PERSONAL LEARNING SPACE</div><h3 id="v2-title">Choose a feature</h3><p id="v2-desc">Select a feature card above.</p><div id="v2-body">Your personal study workspace.</div></div></section>');
var dash=document.getElementById("dashboard");if(dash&&!dash.querySelector("[data-v2-launch]")){var launch=document.createElement("div");launch.setAttribute("data-v2-launch","true");launch.className="card";launch.style.cssText="margin:18px 0;padding:18px;border:1px solid #38d8f4;border-radius:18px;background:linear-gradient(120deg,rgba(20,55,100,.96),rgba(18,25,60,.96));color:#fff";launch.innerHTML="<div style=\"font-size:12px;letter-spacing:3px;color:#55eaff;font-weight:800\">NEW LEARNING SPACE</div><h2 style=\"margin:8px 0\">RUCHI GNM 2.0 ✦</h2><p style=\"margin:0 0 12px\">Explore 50 feature workspaces across 10 learning modules.</p><button type=\"button\" onclick=\"show(\'v2-studio\',this)\">OPEN RUCHI 2.0 →</button>";dash.insertBefore(launch,dash.firstChild)}
var nav=document.getElementById("navigation");if(nav&&!nav.querySelector("[data-v2-nav]"))nav.insertAdjacentHTML("beforeend",'<button data-v2-nav onclick="show(\'v2-studio\',this)"><span class="ico">✦</span><span>RUCHI 2.0</span></button>');
var more=document.getElementById("ruchiMoreMenu");if(more&&!more.querySelector("[data-v2-nav]"))more.insertAdjacentHTML("beforeend",'<button data-v2-nav onclick="go(\'v2-studio\')">✦ RUCHI 2.0 Workspace</button>');
document.getElementById("v2-search").addEventListener("input",render);document.getElementById("v2-filter").addEventListener("change",render);render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();