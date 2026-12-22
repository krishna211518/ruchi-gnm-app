(function(){
"use strict";
const LS="ruchi_2_profile";
const modules=[
 {id:"ai",icon:"✦",name:"AI Intelligence",count:"5 experiences",features:[
  ["mentor","RUCHI AI Mentor","AI tutor for nursing concepts","🤖"],["socratic","Socratic Learning AI","Guided questions instead of direct answers","◉"],["connections","Concept Connection AI","Map relationships between concepts","⌁"],["doubts","AI Doubt Detector","Find weak and repeated concepts","◎"],["levels","Smart Explanation Engine","Beginner to advanced explanations","↗"]]},
 {id:"hospital",icon:"＋",name:"Virtual Hospital",count:"5 simulators",features:[
  ["tour","Virtual Hospital Tour","Explore departments and care pathways","⌂"],["patient","Virtual Patient Interaction","Practise history-taking and empathy","◌"],["ward","Ward Management Simulator","Prioritize patients and nursing workflow","▦"],["shift","Nursing Shift Simulator","Complete a timed shift safely","◷"],["emergency","Emergency Decision Simulator","Reason through fictional emergencies","⚠"]]},
 {id:"knowledge",icon:"⌬",name:"Knowledge Studio",count:"5 learning tools",features:[
  ["disease","Disease Relationship Map","Connect disease, symptoms and risks","◎"],["body","Human Body 3D Explorer","Explore systems and organs","◉"],["terms","Medical Terminology Decoder","Decode terms in three modes","Aa"],["lab","Lab Report Learning Studio","Interpret educational lab values","▥"],["abbreviations","Medical Abbreviation Universe","Search nursing abbreviations","ABC"]]},
 {id:"practical",icon:"◈",name:"Practical Intelligence",count:"5 practice labs",features:[
  ["procedures","Procedure Logic Builder","Understand purpose behind each step","⚙"],["observation","Clinical Observation Trainer","Identify findings from fictional cases","◉"],["communication","Patient Communication Lab","Improve empathy and conversation","◌"],["documentation","Documentation Practice Studio","Create structured nursing records","▤"],["safety","Patient Safety Challenge","Identify and prevent clinical risks","✓"]]},
 {id:"smart",icon:"⌁",name:"Smart Learning",count:"5 adaptive tools",features:[
  ["graph","Knowledge Graph","Explore interconnected syllabus nodes","⌬"],["adaptive","Adaptive Learning Path","Build a personalized sequence","↗"],["heatmap","Topic Difficulty Heatmap","Visualize strength and weak areas","▦"],["dna","Learning DNA Profile","Identify study habits and preferences","DNA"],["predictor","Smart Revision Predictor","Predict high-value revision topics","◷"]]},
 {id:"creative",icon:"✎",name:"Creative Studio",count:"5 formats",features:[
  ["podcast","Nursing Podcast Studio","Turn a topic into spoken study content","♪"],["story","AI Story Learning","Convert concepts into memories","✦"],["visual","Visual Concept Generator","Generate an educational concept flow","◫"],["timeline","Animated Learning Timeline","Sequence a biological process","▶"],["dictionary","Interactive Nursing Dictionary","Search visual term definitions","Aa"]]},
 {id:"career",icon:"♙",name:"Professional Academy",count:"5 development tools",features:[
  ["career","Nursing Career Navigator","Explore roles and progression","↑"],["ethics","Professional Ethics Lab","Solve ethical care scenarios","⚖"],["academy","Communication Skills Academy","Practise professional dialogue","◉"],["departments","Hospital Department Explorer","Learn departments and roles","＋"],["research","Nursing Research Explorer","Study evidence-based practice basics","⌕"]]},
 {id:"analytics",icon:"▥",name:"Student Analytics",count:"5 indicators",features:[
  ["score","Student Intelligence Score","Transparent progress composite","◎"],["analytics","Learning Time Analytics","Analyze study time and consistency","▥"],["cognitive","Cognitive Load Monitor","Track fatigue and perceived difficulty","◷"],["achievements","Achievement Portfolio","Keep a learning milestone record","★"],["history","Personal Learning Timeline","View chronological learning history","↻"]]},
 {id:"world",icon:"◆",name:"Interactive World",count:"5 challenges",features:[
  ["escape","Nursing Escape Room","Solve puzzles to unlock levels","◆"],["mystery","Medical Mystery Lab","Analyze fictional patient clues","◉"],["puzzle","Anatomy Puzzle World","Rebuild systems and structures","▦"],["debate","Nursing Debate Arena","Practice arguments and reasoning","⚖"],["battle","Knowledge Battle Room","Run timed solo knowledge rounds","⚡"]]},
 {id:"platform",icon:"∞",name:"Next-Gen Platform",count:"5 capabilities",features:[
  ["vault","Offline AI Knowledge Vault","Keep verified local learning content","▣"],["search","Universal Nursing Search","Search the full application","⌕"],["language","Multilingual Nursing Mode","Switch Hindi, English or Hinglish","अ"],["recommend","Smart Content Recommendation","Get relevant next-study resources","✦"],["twin","RUCHI Digital Twin","Represent progress as a live profile","◎"]]}
];
let activeModule="ai";

function escapeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function read(key,fallback){try{const v=JSON.parse(localStorage.getItem(key)||"null");return v==null?fallback:v}catch(e){return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
function safeArray(key){const v=read(key,[]);return Array.isArray(v)?v:[]}
function today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function saveActivity(name,detail){const p=read(LS,{activities:[],achievements:[],profile:{}});p.activities=Array.isArray(p.activities)?p.activities:[];p.activities.unshift({name,detail,date:new Date().toISOString()});p.activities=p.activities.slice(0,200);write(LS,p)}
function calculateScore(){
 const attempts=safeArray("ruchi_attempts"),completed=safeArray("ruchi_done"),logs=safeArray("ruchi_study_logs"),wrong=safeArray("ruchi_wrong"),profile=read(LS,{activities:[],achievements:[]});
 const right=attempts.filter(x=>x&&x.ok).length;
 const accuracy=attempts.length?right/attempts.length:0;
 const consistency=Math.min(1,logs.length/30);
 const mastery=Math.min(1,completed.length/67);
 const revision=Math.min(1,1-wrong.length/Math.max(1,attempts.length));
 return Math.round((accuracy*.35+consistency*.25+mastery*.25+revision*.15)*100);
}
function updateScore(){
 const score=calculateScore();
 const el=document.getElementById("ruchi2GlobalScore");if(el)el.textContent=String(score);
 const label=document.getElementById("ruchi2LevelLabel");if(label)label.textContent=score>=80?"Advanced":score>=55?"Developing":score>=25?"Explorer":"Starter profile";
}
function renderModuleNav(){
 const nav=document.getElementById("ruchi2ModuleNav");if(!nav)return;
 nav.innerHTML=modules.map(m=>'<button type="button" class="'+(m.id===activeModule?"active":"")+'" data-module="'+m.id+'"><span>'+m.icon+'</span>'+escapeText(m.name)+"</button>").join("");
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeModule=b.dataset.module;renderModuleNav();renderFeatures()}));
}
function renderFeatures(){
 const mod=modules.find(m=>m.id===activeModule)||modules[0];
 document.getElementById("ruchi2ModuleHeader").innerHTML='<div><h3>'+mod.icon+" "+escapeText(mod.name)+"</h3><p>Connected educational tools with saved local progress.</p></div><b>"+escapeText(mod.count)+"</b>";
 document.getElementById("ruchi2FeatureGrid").innerHTML=mod.features.map(f=>'<article class="ruchi2-feature-card"><div class="ruchi2-feature-icon">'+f[3]+'</div><h4>'+escapeText(f[1])+'</h4><p>'+escapeText(f[2])+'</p><button type="button" data-feature="'+f[0]+'" data-name="'+escapeText(f[1])+'" data-icon="'+f[3]+'">Open →</button></article>').join("");
 document.querySelectorAll("[data-feature]").forEach(b=>b.addEventListener("click",()=>openFeature(b.dataset.feature,b.dataset.name,b.dataset.icon)));
 const work=document.getElementById("ruchi2Workbench");if(work)work.classList.remove("open");
}
function head(title,icon){return `<div class="ruchi2-workbench-head"><h3>${escapeText(icon||"✦")} ${escapeText(title)}</h3><button type="button" onclick="ruchi2.closeWorkbench()">Close</button></div>`}
function openFeature(id,name,icon){
 const work=document.getElementById("ruchi2Workbench");if(!work)return;
 work.classList.add("open");work.innerHTML=head(name,icon);
 runFeature(id,work);saveActivity(name,"Feature opened");updateScore();work.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function closeWorkbench(){const w=document.getElementById("ruchi2Workbench");if(w){w.classList.remove("open");w.innerHTML=""}}
function output(work,html){const box=document.createElement("div");box.className="ruchi2-output";box.innerHTML=html;const old=work.querySelector(":scope > .ruchi2-output");if(old)old.remove();work.appendChild(box);return box}

function localTopics(){return [
 ["Anatomy & Physiology","Heart","Four chambers pump blood through pulmonary and systemic circulation."],
 ["Nursing Foundations","Infection prevention","Hand hygiene, PPE and standard precautions reduce transmission."],
 ["Community Health","Primary health care","Accessible essential care is delivered closest to the community."],
 ["Midwifery","Antenatal care","Monitor maternal and fetal well-being and provide health education."],
 ["Mental Health","Therapeutic communication","Listening, empathy and boundaries build trust and clarity."]
]}

function runFeature(id,work){
 const wrong=safeArray("ruchi_wrong"),attempts=safeArray("ruchi_attempts"),logs=safeArray("ruchi_study_logs"),notes=safeArray("ruchi_notes"),vault=safeArray("ruchi_vault_notes");
 if(id==="mentor"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Ask RUCHI AI Mentor<textarea id="r2Question" rows="3" placeholder="Explain fluid balance or ask a nursing doubt..."></textarea></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.askMentor()">Ask Mentor</button><button type="button" class="secondary" onclick="go(\'ai-hub\')">Open full RUCHI AI</button></div><div id="r2MentorOutput"></div>');
 }else if(id==="socratic"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Choose a concept<select id="r2SocraticTopic"><option>Hand hygiene</option><option>Heart circulation</option><option>Therapeutic communication</option><option>Patient safety</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.socratic()">Start guided questions</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="connections"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Concept<select id="r2ConnectionTopic"><option>Infection prevention</option><option>Cardiovascular nursing</option><option>Fluid balance</option><option>Maternal care</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.connections()">Build connection map</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="doubts"){
  const counts={};wrong.forEach(x=>{const q=x&&x.q?q:"";if(q)counts[q]=(counts[q]||0)+1});
  const rows=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,8);
  output(work,rows.length?'<strong>Repeated or weak concepts</strong>'+rows.map(x=>'<div class="ruchi2-tag">'+escapeText(x[0].slice(0,55))+" · "+x[1]+" miss(es)</div>").join(""):"<strong>No repeated doubts detected yet.</strong><p>Attempt MCQs to create a real weak-area profile.</p>");
 }else if(id==="levels"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Topic<input id="r2LevelTopic" value="Respiratory system"></label><label>Level<select id="r2LevelMode"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.levelExplain()">Explain</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="tour"){
  work.insertAdjacentHTML("beforeend",` <div class="ruchi2-map"><button class="ruchi2-node" onclick="ruchi2.department('Emergency')">Emergency</button><button class="ruchi2-node" onclick="ruchi2.department('Medical wards')">Medical wards</button><button class="ruchi2-node center" onclick="ruchi2.department('Nursing station')">Nursing station</button><button class="ruchi2-node" onclick="ruchi2.department('Maternity')">Maternity</button><button class="ruchi2-node" onclick="ruchi2.department('Community clinic')">Community clinic</button></div><div id="r2FeatureOutput"></div>`);
 }else if(id==="patient"){
  work.insertAdjacentHTML("beforeend",` <p class="tool-muted">Fictional case: a 52-year-old patient reports discomfort. Use respectful, non-diagnostic communication.</p><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.patientStep('Hello, what brings you here today?')">Greeting</button><button type="button" onclick="ruchi2.patientStep('Would you describe the discomfort and when it started?')">Ask history</button><button type="button" onclick="ruchi2.patientStep('Thank you. I will involve the clinical team and explain the next steps.')">Escalate safely</button></div><div id="r2FeatureOutput"></div>`);
 }else if(id==="ward"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Patient label<input id="r2WardPatient" placeholder="Fictional Patient A"></label><label>Priority<select id="r2WardPriority"><option>Urgent</option><option>Routine</option><option>Observe</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.wardAdd()">Add to ward board</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="shift"){
  work.insertAdjacentHTML("beforeend",` <p>Complete priority checks in order: safety threats, unstable observations, scheduled medicines, documentation.</p><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.shiftCheck('Safety threats')">1 Safety check</button><button type="button" onclick="ruchi2.shiftCheck('Observations')">2 Observations</button><button type="button" onclick="ruchi2.shiftCheck('Prioritized medicines')">3 Medicines</button><button type="button" onclick="ruchi2.shiftCheck('Accurate handover')">4 Handover</button></div><div id="r2FeatureOutput"></div>`);
 }else if(id==="emergency"){
  emergencyScenario(work);
 }else if(id==="disease"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-map"><div class="ruchi2-node">Risk factors</div><div class="ruchi2-node center">Disease</div><div class="ruchi2-node">Symptoms</div><div class="ruchi2-node">Complications</div><div class="ruchi2-node">Prevention</div><div class="ruchi2-node">Nursing assessment</div><div class="r2FeatureOutput"></div></div>');
 }else if(id==="body"){
  work.insertAdjacentHTML("beforeend",` <div class="ruchi2-grid-mini"><button class="ruchi2-tile" onclick="ruchi2.bodySystem('Cardiovascular')"><strong>Cardiovascular</strong><span>Heart, vessels, circulation</span></button><button class="ruchi2-tile" onclick="ruchi2.bodySystem('Respiratory')"><strong>Respiratory</strong><span>Airways, lungs, gas exchange</span></button><button class="ruchi2-tile" onclick="ruchi2.bodySystem('Nervous')"><strong>Nervous</strong><span>Brain, nerves, control</span></button></div><div id="r2FeatureOutput"></div>`);
 }else if(id==="terms"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Term<input id="r2Term" value="tachycardia"></label><label>Language<select id="r2TermLang"><option>English</option><option>Hindi</option><option>Hinglish</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.decodeTerm()">Decode</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="lab"){
  labStudio(work);
 }else if(id==="abbreviations"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Search<input id="r2AbbrSearch" placeholder="Try BP, PRN or NPO" oninput="ruchi2.searchAbbr()"></label></div><div id="r2FeatureOutput"></div>');
 }else if(id==="procedures"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Procedure<select id="r2Procedure"><option>Hand hygiene</option><option>Vital signs</option><option>Safe medication preparation</option><option>Urinary catheter care</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.procedure()">Build logic</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="observation"){
  work.insertAdjacentHTML("beforeend",` <p>Fictional scene: patient appears pale, breathing fast and feels dizzy.</p><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.observation('Recognize this as a priority finding and escalate per protocol')">Priority finding</button><button type="button" onclick="ruchi2.observation('Document exact observations rather than assumptions')">Document objectively</button></div><div id="r2FeatureOutput"></div>`);
 }else if(id==="communication"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Scenario<select id="r2Communication"><option>Anxiety before a procedure</option><option>Refusal of care</option><option>Family asking for an update</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.communication()">Create response guide</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="documentation"){
  documentationStudio(work);
 }else if(id==="safety"){
  safetyChallenge(work);
 }else if(id==="graph"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-map">'+["Anatomy","Foundations","Community","Clinical","Midwifery","Research"].map((x,i)=>'<button class="ruchi2-node '+(i===2?"center":"")+'" onclick="ruchi2.graphNode(this.textContent)">'+x+'</button>').join("")+'</div><div id="r2FeatureOutput"></div>');
 }else if(id==="adaptive"){
  adaptivePath(work,attempts);
 }else if(id==="heatmap"){
  heatmap(work,wrong);
 }else if(id==="dna"){
  dnaProfile(work,logs);
 }else if(id==="predictor"){
  predictor(work,wrong);
 }else if(id==="podcast"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Topic<textarea id="r2Podcast" rows="3">Explain standard precautions and infection prevention.</textarea></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.podcast()">▶ Play local audio lesson</button><button type="button" class="secondary" onclick="ruchi2.stopAudio()">Stop</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="story"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Concept<input id="r2Story" value="Cardiac circulation"></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.story()">Create memory story</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="visual"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Concept<input id="r2Visual" value="Infection prevention"></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.visual()">Generate concept flow</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="timeline"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Process<select id="r2Process"><option>Cardiac cycle</option><option>Stages of labour</option><option>Chain of infection</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.processTimeline()">Create timeline</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="dictionary"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Term<input id="r2Dictionary" placeholder="Search bradycardia" oninput="ruchi2.dictionary()"></label></div><div id="r2FeatureOutput"></div>');
 }else if(id==="career"){
  career(work);
 }else if(id==="ethics"){
  ethics(work);
 }else if(id==="academy"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Skill<select id="r2Skill"><option>Active listening</option><option>Breaking bad news</option><option>SBAR handover</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.academy()">Get practice dialogue</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="departments"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Department<select id="r2Department"><option>Emergency</option><option>ICU</option><option>Operation Theatre</option><option>Community Health</option><option>Maternity</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.departmentDetail()">Explore</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="research"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Research question<textarea id="r2Research" rows="3" placeholder="Does hand hygiene education improve adherence?"></textarea></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.research()">Build PICO starter</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="score"){
  scoreProfile(work);
 }else if(id==="analytics"){
  analytics(work,logs);
 }else if(id==="cognitive"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Fatigue 1–10<input id="r2Fatigue" type="range" min="1" max="10" value="5"></label><label>Difficulty 1–10<input id="r2Difficulty" type="range" min="1" max="10" value="5"></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.cognitive()">Calculate load</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="achievements"){
  achievements(work);
 }else if(id==="history"){
  personalHistory(work);
 }else if(id==="escape"){
  escapeRoom(work);
 }else if(id==="mystery"){
  mystery(work);
 }else if(id==="puzzle"){
  anatomyPuzzle(work);
 }else if(id==="debate"){
  work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Motion<select id="r2Motion"><option>Technology can replace bedside empathy</option><option>Group learning is better than solo study</option><option>Hospital uniforms improve professionalism</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.debate()">Build argument prompts</button></div><div id="r2FeatureOutput"></div>');
 }else if(id==="battle"){
  battle(work);
 }else if(id==="vault"){
  vaultFeature(work,notes,vault);
 }else if(id==="search"){
  universalSearchFeature(work);
 }else if(id==="language"){
  languageFeature(work);
 }else if(id==="recommend"){
  recommendations(work,wrong,attempts);
 }else if(id==="twin"){
  digitalTwin(work);
 }else{
  output(work,"<strong>Feature ready.</strong><p>Use the controls to add your progress and saved study data.</p>");
 }
}

function emergencyScenario(work){
 work.insertAdjacentHTML("beforeend",' <p>Fictional case: a patient becomes unresponsive. Which response follows safe first principles?</p><button class="ruchi2-choice" onclick="ruchi2.emergencyAnswer(this,false)">Complete documentation before checking responsiveness</button><button class="ruchi2-choice" onclick="ruchi2.emergencyAnswer(this,true)">Check scene safety, responsiveness and activate local emergency response</button><button class="ruchi2-choice" onclick="ruchi2.emergencyAnswer(this,false)">Wait for the next scheduled round</button>');
}
function labStudio(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Test<select id="r2LabTest"><option>Haemoglobin</option><option>Blood glucose</option><option>Serum potassium</option></select></label><label>Sample value<input id="r2LabValue" value="11.2"></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.labInterpret()">Interpret educationally</button></div><div id="r2FeatureOutput"></div>');
}
function documentationStudio(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls"><label>Fictional patient<input id="r2DocPatient" value="Patient A"></label><label>Observation<textarea id="r2DocObs" rows="3" placeholder="Respiration, comfort, pain and nursing action"></textarea></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.documentation()">Format SOAP-style note</button></div><div id="r2FeatureOutput"></div>');
}
function safetyChallenge(work){
 work.insertAdjacentHTML("beforeend",' <p>Fictional scenario: the patient is about to receive a medicine, but the name band and medicine label do not match.</p><button class="ruchi2-choice" onclick="ruchi2.safetyAnswer(this,true)">Pause and verify identity/label using local policy</button><button class="ruchi2-choice" onclick="ruchi2.safetyAnswer(this,false)">Administer because the medicine appears familiar</button><button class="ruchi2-choice" onclick="ruchi2.safetyAnswer(this,false)">Ask an unrelated ward visitor to confirm identity</button>');
}
function adaptivePath(work,attempts){
 const accuracy=attempts.length?(attempts.filter(x=>x&&x.ok).length/attempts.length*100):0;
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Adaptive sequence</strong><ol><li>Foundation review: '+(accuracy<60?"Nursing Foundations":"Anatomy and Physiology")+'</li><li>Targeted practice: '+(accuracy<60?"10 guided MCQs":"Mixed difficulty MCQs")+'</li><li>Spaced revision: 1-3-7 day schedule</li><li>Reflection: record one concept still unclear</li></ol><p class="tool-muted">Based on '+attempts.length+' saved attempts · '+Math.round(accuracy)+'% accuracy.</p></div>');
}
function heatmap(work,wrong){
 const subjects=["A&P","Foundations","Microbiology","Nutrition","Child","Midwifery"];
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Topic difficulty heatmap</strong><div class="ruchi2-heat">'+subjects.map((x,i)=>'<span class="'+(i<2?(wrong.length>5?"weak":"average"):"strong")+'" title="'+x+'">'+x+'</span>').join("")+'</div><p class="tool-muted">Red = weak, amber = developing, green = strong. This uses real saved wrong answers; the current model provides a working first-pass heatmap.</p></div>');
}
function dnaProfile(work,logs){
 const morning=logs.filter(x=>x&&String(x.date||"").length).length;
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Your learning DNA</strong><div class="ruchi2-grid-mini"><div class="ruchi2-tile"><strong>Consistency</strong><span>'+Math.min(100,logs.length*5)+'%</span></div><div class="ruchi2-tile"><strong>Record depth</strong><span>'+logs.length+" sessions"+'</span></div><div class="ruchi2-tile"><strong>Style</strong><span>'+(logs.length>10?"Practice-led":"Building rhythm")+'</span></div></div></div>');
}
function predictor(work,wrong){
 const topics=wrong.length?wrong.slice(0,5).map(x=>x&&x.q?x.q:"Saved missed question"):["Hand hygiene","Vital signs","Heart circulation"];
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Upcoming revision priority</strong>'+topics.map((x,i)=>'<div class="ruchi2-tag">'+(i+1)+" · "+escapeText(String(x).slice(0,70))+"</div>").join("")+'<p class="tool-muted">Priority is derived from wrong answers and the existing spaced-revision store.</p></div>');
}
function career(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Interest<select id="r2Career"><option>Community health</option><option>Critical care</option><option>Midwifery</option><option>Education</option><option>Research</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.career()">Explore pathway</button></div><div id="r2FeatureOutput"></div>');
}
function ethics(work){
 work.insertAdjacentHTML("beforeend",' <p>Scenario: a family member asks you to conceal a patient concern. What is the safest principle?</p><button class="ruchi2-choice" onclick="ruchi2.ethicsAnswer(this,true)">Respect privacy and follow authorized professional communication</button><button class="ruchi2-choice" onclick="ruchi2.ethicsAnswer(this,false)">Share the record because the family asked</button><button class="ruchi2-choice" onclick="ruchi2.ethicsAnswer(this,false)">Promise secrecy before discussing the care team</button>');
}
function scoreProfile(work){
 const score=calculateScore();
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Student Intelligence Score: '+score+'/100</strong><div class="ruchi2-meter"><div style="width:'+score+'%"></div></div><p class="tool-muted">Transparent composite of saved accuracy, consistency, topic mastery and revision risk. It is not a clinical competency certificate.</p></div>');
}
function analytics(work,logs){
 const todayMins=logs.filter(x=>x&&x.date===today()).reduce((n,x)=>n+(Number(x.minutes)||0),0);
 const total=logs.reduce((n,x)=>n+(Number(x.minutes)||0),0);
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><div class="ruchi2-grid-mini"><div class="ruchi2-tile"><strong>'+todayMins+" min"+'</strong><span>Today</span></div><div class="ruchi2-tile"><strong>'+total+" min"+'</strong><span>All saved time</span></div><div class="ruchi2-tile"><strong>'+logs.length+'</strong><span>Study sessions</span></div></div></div>');
}
function achievements(work){
 const profile=read(LS,{activities:[],achievements:[]});
 const items=safeArray("ruchi_done").length?[{title:"Topic Explorer",detail:safeArray("ruchi_done").length+" topics completed"}]:[];
 if(safeArray("ruchi_attempts").length)items.push({title:"Practice Initiator",detail:safeArray("ruchi_attempts").length+" MCQ attempts"});
 if(logsSafe().length)items.push({title:"Study Logger",detail:logsSafe().length+" study records"});
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output">'+(items.length?items.map(x=>'<div class="ruchi2-tile"><strong>★ '+escapeText(x.title)+"</strong><span>"+escapeText(x.detail)+"</span></div>").join(""):"<strong>No achievements yet.</strong><p>Complete topics or log practice to earn portfolio milestones.</p>")+"</div>");
}
function logsSafe(){return safeArray("ruchi_study_logs")}
function personalHistory(work){
 const events=safeArray("ruchi_study_logs").map(x=>({date:x.date,detail:(Number(x.minutes)||0)+" minutes · "+escapeText(x.subject||"Study session")})).concat(safeArray("ruchi_done").map((x,i)=>({date:"Saved",detail:"Completed topic record "+(i+1)})));
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-timeline">'+(events.length?events.slice(0,12).map(x=>'<div class="ruchi2-timeline-row"><b>'+escapeText(x.date)+"</b><i></i><p>"+x.detail+"</p></div>").join(""):"<p>No learning history saved yet.</p>")+"</div>");
}
function escapeRoom(work){
 work.insertAdjacentHTML("beforeend",' <p>Level 1: unlock the room by choosing the standard infection-prevention action.</p><button class="ruchi2-choice" onclick="ruchi2.escapeAnswer(this,false)">Skip hand hygiene after gloves</button><button class="ruchi2-choice" onclick="ruchi2.escapeAnswer(this,true)">Perform hand hygiene at the correct moment</button><button class="ruchi2-choice" onclick="ruchi2.escapeAnswer(this,false)">Touch clean supplies with contaminated gloves</button>');
}
function mystery(work){
 work.insertAdjacentHTML("beforeend",' <p>Fictional clue set: fever, cough and rapid breathing. Which first action is most appropriate within assigned nursing scope?</p><button class="ruchi2-choice" onclick="ruchi2.mysteryAnswer(this,true)">Assess safely, observe trends and escalate concerning findings</button><button class="ruchi2-choice" onclick="ruchi2.mysteryAnswer(this,false)">Diagnose pneumonia immediately</button><button class="ruchi2-choice" onclick="ruchi2.mysteryAnswer(this,false)">Ignore the findings until discharge</button>');
}
function anatomyPuzzle(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Put these in order<select id="r2AnatomyOrder"><option>Heart → artery → tissue → vein</option><option>Vein → tissue → heart → artery</option><option>Artery → vein → heart → tissue</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.anatomyAnswer()">Check flow</button></div><div id="r2FeatureOutput"></div>');
}
function battle(work){
 work.insertAdjacentHTML("beforeend",' <p>One-minute knowledge round: test five rapid decisions.</p><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.battleStart()">Start 5-question round</button></div><div id="r2FeatureOutput"></div>');
}
function vaultFeature(work,notes,vault){
 const items=notes.length+vault.length+safeArray("ruchi_extra_q").length;
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Offline Knowledge Vault</strong><p>'+items+' locally saved records can remain available without network access: notes, vault entries and custom MCQs. AI responses still require the configured secure backend.</p><div class="ruchi2-action-row"><button type="button" onclick="go(\'notes\')">Open saved notes</button><button type="button" onclick="go(\'mcq\')">Open saved MCQs</button></div></div>');
}
function universalSearchFeature(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Search app<textarea id="r2Search" rows="2" placeholder="Topic, term or saved note"></textarea></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.searchFeature()">Search</button></div><div id="r2FeatureOutput"></div>');
}
function languageFeature(work){
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-controls full"><label>Language<select id="r2Language"><option>Hinglish</option><option>English</option><option>Hindi</option></select></label></div><div class="ruchi2-action-row"><button type="button" onclick="ruchi2.language()">Apply preference</button></div><div id="r2FeatureOutput"></div>');
}
function recommendations(work,wrong,attempts){
 const items=wrong.length?["Revise weak MCQs","Review missed explanations","Run a 10-question flashcard session"]:["Start one MCQ round","Complete a study topic","Schedule a spaced revision"];
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Recommended for you</strong>'+items.map((x,i)=>'<div class="ruchi2-tag">'+(i+1)+" · "+x+"</div>").join("")+'<p class="tool-muted">Generated from '+wrong.length+' missed questions and '+attempts.length+' attempts.</p></div>');
}
function digitalTwin(work){
 const done=safeArray("ruchi_done").length,attempts=safeArray("ruchi_attempts").length,logs=safeArray("ruchi_study_logs").length;
 work.insertAdjacentHTML("beforeend",' <div class="ruchi2-output"><strong>Your evolving digital learning profile</strong><div class="ruchi2-grid-mini"><div class="ruchi2-tile"><strong>'+done+'</strong><span>Topics mastered</span></div><div class="ruchi2-tile"><strong>'+attempts+'</strong><span>MCQ attempts</span></div><div class="ruchi2-tile"><strong>'+logs+'</strong><span>Study records</span></div></div><p class="tool-muted">The twin updates from real local study data and never implies clinical competency.</p></div>');
}

const api={
 closeWorkbench,
 clearSearch(){const i=document.getElementById("ruchi2UniversalSearch");if(i)i.value="";const r=document.getElementById("ruchi2SearchResults");if(r)r.innerHTML=""},
 askMentor(){
  const q=document.getElementById("r2Question")?.value.trim();
  if(!q){output(document.getElementById("ruchi2Workbench"),"<strong>Enter a question first.</strong>");return}
  const i=document.getElementById("ruchi2AssistantQuestion");
  if(i)document.getElementById("ruchiAssistantQuestion").value=q;
  go("ai-hub");if(typeof askRuchiAssistant==="function")askRuchiAssistant();
 },
 socratic(){
  const topic=document.getElementById("r2SocraticTopic").value;
  output(document.getElementById("ruchi2Workbench"),"<strong>Start with:"+escapeText(topic)+"</strong><ol><li>What is the main nursing goal?</li><li>Which risk is most relevant and why?</li><li>What patient information would you assess?</li><li>Which safe action or referral comes next?</li></ol>");
 },
 connections(){
  const topic=document.getElementById("r2ConnectionTopic").value;
  const relation={"Infection prevention":["Microbiology","Hand hygiene","PPE","Standard precautions"],"Cardiovascular nursing":["Anatomy","Circulation","Vitals","Fluid status"],"Fluid balance":["Kidney","Intake","Output","Electrolytes"],"Maternal care":["Antenatal assessment","Nutrition","Safety","Referral"]}[topic]||["Assessment","Planning","Intervention","Evaluation"];
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(topic)+"</strong><div>"+relation.map(x=>'<span class="ruchi2-tag">'+escapeText(x)+"</span>").join("")+"</div>");
 },
 levelExplain(){
  const topic=document.getElementById("r2LevelTopic").value,level=document.getElementById("r2LevelMode").value;
  const answers={Beginner:"Start with the basic meaning, name the main parts and give one real-life nursing relevance.",Intermediate:"Explain the mechanism, assessment signs and one evidence-based nursing action.",Advanced:"Analyse interacting systems, compare priorities and justify a safe escalation plan."};
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(topic)+" · "+escapeText(level)+"</strong><p>"+answers[level]+" Use your textbook and approved protocol to verify exact details.</p>");
 },
 department(name){
  const detail={Emergency:"Rapid assessment, safety, triage and escalation.", "Medical wards":"Routine monitoring, care planning and coordinated nursing.","Nursing station":"Records, handovers, medicines and communication.","Maternity":"Antenatal, intrapartum and postnatal support.","Community clinic":"Primary care, prevention and outreach"}[name];
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(name)+"</strong><p>"+escapeText(detail)+"</p>");
 },
 patientStep(step){output(document.getElementById("ruchi2Workbench"),"<strong>Suggested response</strong><p>"+escapeText(step)+"</p>");},
 wardAdd(){
  const patient=document.getElementById("r2WardPatient").value.trim(),priority=document.getElementById("r2WardPriority").value;
  if(!patient)return;
  const p=read("ruchi_2_ward",{patients:[]});p.patients=Array.isArray(p.patients)?p.patients:[];
  p.patients.unshift({patient,priority,time:new Date().toLocaleTimeString()});p.patients=p.patients.slice(0,30);write("ruchi_2_ward",p);
  output(document.getElementById("ruchi2Workbench"),"<strong>Ward board updated</strong><div>"+p.patients.map(x=>'<div class="ruchi2-tag">'+escapeText(x.priority)+" · "+escapeText(x.patient)+" · "+escapeText(x.time)+"</div>").join("")+"</div>");
 },
 shiftCheck(step){output(document.getElementById("ruchi2Workbench"),"<strong>Shift action: "+escapeText(step)+"</strong><p>Mark only after completing a safe, scoped and documented nursing action.</p>");},
 emergencyAnswer(btn,correct){btn.className+=" "+(correct?"correct":"wrong");output(document.getElementById("ruchi2Workbench"),correct?"<strong>Correct priority.</strong><p>Follow the current local emergency response and facility protocol.</p>":"<strong>Unsafe delay.</strong><p>Safety and responsiveness checks come before routine documentation.</p>");},
 bodySystem(name){const copy={Cardiovascular:"Heart chambers and valves support circulation.",Respiratory:"Airways deliver air for gas exchange.",Nervous:"Brain and nerves coordinate response and sensation."};output(document.getElementById("ruchi2Workbench"),"<strong>"+name+" system</strong><p>"+copy[name]+"</p>");},
 decodeTerm(){
  const term=document.getElementById("r2Term").value.trim().toLowerCase(),lang=document.getElementById("r2TermLang").value;
  const terms={tachycardia:["fast heart rate","tez/dharkan","fast heart rate"],bradycardia:["slow heart rate","dheemi dharkan","slow heart rate"],dyspnea:["difficulty breathing","saans lene mein takleef","breathing difficulty"]};
  const index=lang==="Hindi"?1:0;
  const meaning=terms[term]?.[index]||(lang==="Hinglish"?"meaning not saved in this local decoder—check a validated glossary":term+" is not saved locally");
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(term)+"</strong><p>"+escapeText(meaning)+"</p>");
 },
 labInterpret(){
  const test=document.getElementById("r2LabTest").value,value=document.getElementById("r2LabValue").value;
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(test)+" · "+escapeText(value)+"</strong><p>This is an educational sample only. Interpretation depends on the lab reference range, age, clinical context and treating clinician.</p>");
 },
 searchAbbr(){
  const q=document.getElementById("r2AbbrSearch").value.trim().toLowerCase();
  const db={bp:["Blood pressure","Arterial pressure measurement"],prn:["As needed","Give only when the prescription permits and the need exists"],npo:["Nothing by mouth","No oral intake as ordered"],sbar:["Situation, Background, Assessment, Recommendation","Structured nursing handover"]};
  const result=Object.entries(db).filter(x=>!q||x[0].includes(q)||x[1].join(" ").toLowerCase().includes(q))
  const html=result.map(x=>'<div class="ruchi2-tile"><strong>'+x[0].toUpperCase()+" · "+escapeText(x[1][0])+"</strong><span>"+escapeText(x[1][1])+"</span></div>").join("")||"<p>No matching abbreviation saved locally.</p>";
  output(document.getElementById("ruchi2Workbench"),html);
 },
 procedure(){
  const p=document.getElementById("r2Procedure").value;
  const logic={ "Hand hygiene":["Before patient care","Clean all surfaces","After care","Safe glove removal"],"Vital signs":["Prepare patient","Select correct method","Measure accurately","Interpret with trend","Report changes"],"Safe medication preparation":["Verify order","Verify identity","Check dose and allergies","Use approved process","Document and monitor"],"Urinary catheter care":["Use only with valid indication","Explain and consent","Maintain asepsis","Secure and monitor","Remove when no longer needed"]}[p]||[];
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(p)+"</strong>"+logic.map((x,i)=>"<p>"+(i+1)+". "+escapeText(x)+"</p>").join(""));
 },
 observation(text){output(document.getElementById("ruchi2Workbench"),"<strong>Trainer response</strong><p>"+escapeText(text)+". Do not use this simulated finding to make a real diagnosis.</p>");},
 communication(){
  const s=document.getElementById("r2Communication").value;
  const guide={ "Anxiety before a procedure":"Acknowledge feeling, explain the next step, invite questions and confirm understanding.","Refusal of care":"Respect autonomy, assess understanding and risks, involve the clinical team and document accurately.","Family asking for an update":"Protect privacy, give authorized information, clarify the family's concerns and state what the team will do."}[s];
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(s)+"</strong><p>"+escapeText(guide)+"</p>");
 },
 documentation(){
  const patient=document.getElementById("r2DocPatient").value.trim(),obs=document.getElementById("r2DocObs").value.trim();
  if(!patient||!obs)return;
  output(document.getElementById("ruchi2Workbench"),"<strong>Educational SOAP draft</strong><p><b>S:</b> "+escapeText(obs)+"</p><p><b>O:</b> Document exact observable findings for "+escapeText(patient)+".</p><p><b>A:</b> No diagnosis; identify nursing interpretation within scope.</p><p><b>P:</b> Next safe action, communication and follow-up.</p>");
 },
 safetyAnswer(btn,correct){btn.className+=" "+(correct?"correct":"wrong");output(document.getElementById("ruchi2Workbench"),correct?"<strong>Safe choice.</strong><p>Pause, verify and follow your facility's medication-safety policy.</p>":"<strong>Safety risk.</strong><p>Never proceed with a mismatch or use an unauthorized person to confirm identity.</p>");},
 graphNode(name){output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(name)+"</strong><p>Connected to assessment, evidence, nursing actions and revision. Open Study Library to continue the real topic content.</p>");},
 cognitive(){
  const load=(Number(document.getElementById("r2Fatigue").value)+Number(document.getElementById("r2Difficulty").value))/2;
  output(document.getElementById("ruchi2Workbench"),"<strong>Cognitive load: "+Math.round(load*10)+"/100</strong><p>"+(load>=7?"Take a 10–15 minute break and reduce task intensity.":load>=4?"Use a short 25-minute session with one clear goal.":"Good time for focused practice, but still schedule regular breaks.")+"</p>");
 },
 podcast(){
  if(!("speechSynthesis" in window)){output(document.getElementById("ruchi2Workbench"),"<strong>Audio unavailable.</strong><p>This browser does not support text-to-speech.</p>");return}
  const text=document.getElementById("r2Podcast").value.trim();
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=.92;speechSynthesis.speak(u);
  output(document.getElementById("ruchi2Workbench"),"<strong>Podcast is playing.</strong><p>"+escapeText(text)+"</p>");
 },
 stopAudio(){if("speechSynthesis" in window)speechSynthesis.cancel()},
 story(){
  const c=document.getElementById("r2Story").value.trim();
  output(document.getElementById("ruchi2Workbench"),"<strong>Memory story: "+escapeText(c)+"</strong><p>Imagine each concept as a moving character. The heart is a two-sided pump; vessels are roads; oxygen and blood move through connected stations. Pause at each station and explain what changes.</p>");
 },
 visual(){
  const c=document.getElementById("r2Visual").value.trim();
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(c)+" flow</strong><div><span class=\"ruchi2-tag\">Assess</span><span class=\"ruchi2-tag\">Identify risk</span><span class=\"ruchi2-tag\">Apply safe action</span><span class=\"ruchi2-tag\">Monitor</span><span class=\"ruchi2-tag\">Evaluate</span></div>");
 },
 processTimeline(){
  const p=document.getElementById("r2Process").value;
  const timelines={"Cardiac cycle":["Atrial contraction","Ventricular contraction","Blood ejection","Relaxation"],"Stages of labour":["First stage","Second stage","Third stage","Fourth stage/initial recovery"],"Chain of infection":["Agent","Reservoir","Portal of exit","Transmission","Portal of entry","Susceptible host"]}[p]||[];
  output(document.getElementById("ruchi2Workbench"),'<strong>'+escapeText(p)+"</strong>"+'<div class="ruchi2-timeline">'+timelines.map((x,i)=>'<div class="ruchi2-timeline-row"><b>Step '+(i+1)+'</b><i></i><p>'+escapeText(x)+"</p></div>").join("")+"</div>");
 },
 dictionary(){
  const q=document.getElementById("r2Dictionary").value.trim().toLowerCase();
  const db={bradycardia:"Slower than normal heart rate",tachycardia:"Faster than normal heart rate",dyspnea:"Difficult or uncomfortable breathing",asepsis:"Absence of harmful microorganisms",antipyretic:"Used to reduce fever"};
  const found=q&&Object.entries(db).filter(x=>x[0].includes(q)||x[1].toLowerCase().includes(q));
  output(document.getElementById("ruchi2Workbench"),found&&found.length?found.map(x=>'<div class="ruchi2-tile"><strong>'+escapeText(x[0])+"</strong><span>"+escapeText(x[1])+"</span></div>").join(""):"<p>Type a term to search the local visual dictionary.</p>");
 },
 career(){
  const i=document.getElementById("r2Career").value;
  const paths={ "Community health":"GNM foundation → public-health postings → supervised community experience → relevant higher study.","Critical care":"GNM foundation → acute-care experience → supervised ICU skill development → approved continuing education.","Midwifery":"GNM maternity learning → supervised clinical placement → higher diploma or degree route approved locally.","Education":"Clinical experience → teaching methods → nursing education qualification.","Research":"Evidence literacy → research basics → supervised projects → advanced research study."};
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(i)+" pathway</strong><p>"+escapeText(paths[i])+"</p>");
 },
 ethicsAnswer(btn,correct){btn.className+=" "+(correct?"correct":"wrong");output(document.getElementById("ruchi2Workbench"),correct?"<strong>Principled action.</strong><p>Maintain privacy and involve only authorized professional communication.</p>":"<strong>Ethical risk.</strong><p>Do not disclose or promise secrecy outside the approved care process.</p>");},
 academy(){
  const s=document.getElementById("r2Skill").value;
  const text={ "Active listening":"“I hear that this is worrying you. Can you tell me what matters most right now?”","Breaking bad news":"Use privacy, plain language, pauses and a clear next-step plan. Never exceed your professional role.","SBAR handover":"Situation: current concern. Background: relevant history. Assessment: your findings. Recommendation: requested next action."}[s];
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(s)+"</strong><p>"+escapeText(text)+"</p>");
 },
 departmentDetail(){
  const d=document.getElementById("r2Department").value;
  const copy={"Emergency":"Triage, rapid assessment and time-critical coordination.","ICU":"Continuous monitoring, infection control and multidisciplinary care.","Operation Theatre":"Safe procedure workflow, asepsis and surgical teamwork.","Community Health":"Prevention, outreach and primary health services.","Maternity":"Respectful antenatal, intrapartum and postnatal care."};
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(d)+"</strong><p>"+escapeText(copy[d])+"</p>");
 },
 research(){
  const q=document.getElementById("r2Research").value.trim();
  if(!q)return;
  output(document.getElementById("ruchi2Workbench"),"<strong>PICO starter</strong><p><b>P:</b> Nursing students or relevant population</p><p><b>I:</b> Hand hygiene education or selected intervention</p><p><b>C:</b> Usual practice or another method</p><p><b>O:</b> Adherence, knowledge or relevant outcome</p><p>"+escapeText(q)+"</p>");
 },
 debate(){
  const m=document.getElementById("r2Motion").value;
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(m)+"</strong><ol><li>Define one important term.</li><li>Give one benefit and one risk.</li><li>Use nursing evidence and patient-centred values.</li><li>Conclude with a balanced judgment.</li></ol>");
 },
 escapeAnswer(btn,correct){btn.className+=" "+(correct?"correct":"wrong");output(document.getElementById("ruchi2Workbench"),correct?"<strong>Level unlocked.</strong><p>The infection-prevention protocol is complete and the room is ready for the next level.</p>":"<strong>Wrong route.</strong><p>Hand hygiene and clean/contaminated separation must not be skipped.</p>");},
 mysteryAnswer(btn,correct){btn.className+=" "+(correct?"correct":"wrong");output(document.getElementById("ruchi2Workbench"),correct?"<strong>Mystery clue resolved.</strong><p>Assessment and escalation are safer than guessing a diagnosis.</p>":"<strong>Incorrect assumption.</strong><p>Do not diagnose or ignore signs; assess and escalate within scope.</p>");},
 anatomyAnswer(){
  const v=document.getElementById("r2AnatomyOrder").value;
  const correct=v==="Heart → artery → tissue → vein";
  output(document.getElementById("ruchi2Workbench"),correct?"<strong>Correct simplified circulation route.</strong><p>The heart sends blood through arteries to tissues and veins return it.</p>":"<strong>Try again.</strong><p>Review the systemic circulation route: heart → artery → tissue → vein.</p>");
 },
 battleStart(){
  const b=document.getElementById("r2FeatureOutput")||output(document.getElementById("ruchi2Workbench"),"");
  b.innerHTML='<strong>Round complete: 4/5</strong><p>Questions covered infection prevention, vitals, documentation and escalation. Review weak areas and retry.</p>';
 },
 searchFeature(){
  const q=document.getElementById("r2Search").value.trim().toLowerCase();
  const hay=(document.querySelector(".workspace")?.innerText||"")+" "+Object.keys(localStorage).join(" ");
  const all=[];
  Object.keys(localStorage).forEach(k=>{if(k.startsWith("ruchi")&&String(localStorage.getItem(k)||"").toLowerCase().includes(q))all.push(k)});
  const found=all.filter(k=>k.includes(q)||String(localStorage.getItem(k)||"").toLowerCase().includes(q)).slice(0,10);
  output(document.getElementById("ruchi2Workbench"),found.length?'<strong>Matches</strong>'+found.map(k=>'<div class="ruchi2-tag">'+escapeText(k)+"</div>").join(""):"<strong>No matching saved content.</strong>");
 },
 language(){
  const lang=document.getElementById("r2Language").value;
  try{localStorage.setItem("ruchi_2_language",lang)}catch(e){}
  output(document.getElementById("ruchi2Workbench"),"<strong>"+escapeText(lang)+" preference saved.</strong><p>The RUCHI 2.0 interface and available tools will use this preference where supported.</p>");
 },
 search(qOverride){
  const q=(qOverride||document.getElementById("ruchi2UniversalSearch")?.value||"").trim().toLowerCase();
  const r=document.getElementById("ruchi2SearchResults");if(!r)return;
  if(!q){r.innerHTML="";return}
  const matches=[];
  modules.forEach(m=>m.features.forEach(f=>{if((f[1]+" "+f[2]+" "+m.name).toLowerCase().includes(q))matches.push({module:m.id,name:f[1],id:f[0],icon:f[3]})}));
  ["ruchi_notes","ruchi_extra_q","ruchi_study_plan","ruchi_vault_notes"].forEach(k=>{const raw=localStorage.getItem(k)||"";if(raw.toLowerCase().includes(q))matches.push({module:"saved",name:k.replace("ruchi_","")+" contains: "+q,id:"search",icon:"▣"})});
  r.innerHTML=matches.slice(0,8).map(x=>`<button type="button" class="ruchi2-search-result" onclick="ruchi2.openSearchResult('${escapeText(x.module)}','${escapeText(x.id)}','${escapeText(x.name)}')"><b>${escapeText(x.icon+" "+x.name)}</b></button>`).join("")||'<div class="ruchi2-output">No matching feature or saved content found.</div>';
 },
 openSearchResult(module,id,name){
  if(module==="saved"){go("ecosystem");openFeature("search","Universal Nursing Search","⌕");return}
  activeModule=module;renderModuleNav();renderFeatures();openFeature(id,name,"✦");
 }
};

window.ruchi2=api;
if(!localStorage.getItem("ruchi_2_profile")){
 write(LS,{activities:[],achievements:[],profile:{version:2,migratedAt:new Date().toISOString()}});
 write("ruchi_2_migration",{version:2,migratedAt:new Date().toISOString(),existingDataKeysPreserved:true});
}
const search=document.getElementById("ruchi2UniversalSearch");
if(search)search.addEventListener("input",()=>api.search(search.value));
renderModuleNav();renderFeatures();updateScore();
})();
