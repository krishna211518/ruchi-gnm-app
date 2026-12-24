(function(){
"use strict";
function mount(){
 document.body.classList.add("ruchi-v3-theme");
 const home=document.getElementById("home");
 if(!home||document.getElementById("ruchi3-command"))return;
 const old=document.getElementById("ruchi2HomeLaunch");
 if(old)old.style.display="none";
 const legacy=home.querySelector(".ref-dashboard");
 if(legacy)legacy.style.display="none";
 const panel=document.createElement("section");
 panel.id="ruchi3-command";
 panel.setAttribute("aria-label","RUCHI GNM 3.0 command center");
 panel.innerHTML=`
 <style>
 #ruchi3-command{margin:0 0 28px;color:#f1f2f5}
 #ruchi3-command .r3-topline{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:4px 0 22px}
 #ruchi3-command .r3-breadcrumb{color:#9298a5;font-size:13px;display:flex;align-items:center;gap:10px}
 #ruchi3-command .r3-breadcrumb b{color:#f4f5f7;font-weight:600}
 #ruchi3-command .r3-search{width:min(280px,45%);background:#15171d;border:1px solid #2b2e37;border-radius:12px;padding:11px 14px;color:#f3f4f6}
 #ruchi3-command .r3-ticker{display:flex;align-items:center;gap:26px;overflow:hidden;white-space:nowrap;padding:13px 16px;margin-bottom:25px;border:1px solid #292c34;border-radius:14px;background:#111318;color:#aeb3bd;font-size:12px}
 #ruchi3-command .r3-ticker strong{color:#f4f5f7;font-size:13px;margin-left:6px}
 #ruchi3-command .r3-ticker .live{color:#6bd7a7}
 #ruchi3-command .r3-intro{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin:4px 0 20px}
 #ruchi3-command .r3-kicker{font-size:11px;letter-spacing:2px;font-weight:800;color:#aeb4c0}
 #ruchi3-command h2{font-size:clamp(28px,4vw,40px);line-height:1.1;letter-spacing:-1.5px;margin:9px 0;color:#f5f6f8}
 #ruchi3-command .r3-sub{max-width:620px;color:#9da3af;line-height:1.6;margin:0}
 #ruchi3-command .r3-primary{border:1px solid #e0e2e7;border-radius:12px;padding:12px 17px;background:linear-gradient(120deg,#e0e2e7,#a5abb6);color:#111318;font-weight:800;white-space:nowrap}
 #ruchi3-command .r3-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px 2px 12px}
 #ruchi3-command .r3-section-head h3{margin:0;color:#f1f2f5;font-size:17px}
 #ruchi3-command .r3-section-head span{font-size:12px;color:#9298a5}
 #ruchi3-command .r3-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
 #ruchi3-command .r3-stat{padding:17px;border:1px solid #292d35;border-radius:16px;background:linear-gradient(145deg,#17191f,#111318);min-width:0}
 #ruchi3-command .r3-stat small{display:block;color:#9298a5;font-size:12px}
 #ruchi3-command .r3-stat strong{display:block;color:#f5f6f8;font-size:25px;margin:7px 0 3px}
 #ruchi3-command .r3-main-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(260px,.85fr);gap:14px}
 #ruchi3-command .r3-feature{position:relative;overflow:hidden;min-height:220px;padding:22px;border:1px solid #30343d;border-radius:19px;background:radial-gradient(circle at 95% 8%,#ffffff12,transparent 35%),linear-gradient(135deg,#20232b,#121419)}
 #ruchi3-command .r3-feature .r3-feature-icon{font-size:27px}
 #ruchi3-command .r3-feature h3{font-size:22px;margin:13px 0 7px;color:#f5f6f8}
 #ruchi3-command .r3-feature p{max-width:430px;color:#a2a8b3;font-size:13px;line-height:1.6}
 #ruchi3-command .r3-feature button{margin-top:10px}
 #ruchi3-command .r3-side-stack{display:grid;gap:14px}
 #ruchi3-command .r3-mini{padding:18px;border:1px solid #2c3039;border-radius:17px;background:#14161b}
 #ruchi3-command .r3-mini h4{margin:0 0 6px;color:#f0f2f5;font-size:15px}
 #ruchi3-command .r3-mini p{margin:0;color:#9ca2ae;font-size:12px;line-height:1.5}
 #ruchi3-command .r3-launch-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:11px}
 #ruchi3-command .r3-tile{min-height:125px;text-align:left;padding:15px;border:1px solid #2c3039;border-radius:16px;background:linear-gradient(145deg,#191b21,#111318);color:#edf0f4;transition:transform .18s,border-color .18s}
 #ruchi3-command .r3-tile:hover{transform:translateY(-3px);border-color:#777e8b}
 #ruchi3-command .r3-icon{display:block;font-size:23px;margin-bottom:12px}
 #ruchi3-command .r3-tile strong{display:block;font-size:13px}
 #ruchi3-command .r3-tile small{display:block;margin-top:5px;color:#969daa;font-size:11px;line-height:1.4}
 #ruchi3-command .r3-activity{width:100%;border-collapse:collapse;border:1px solid #292d35;border-radius:15px;overflow:hidden;background:#111318}
 #ruchi3-command .r3-activity th,#ruchi3-command .r3-activity td{padding:14px 16px;text-align:left;border-bottom:1px solid #252831;font-size:12px}
 #ruchi3-command .r3-activity th{color:#9298a5;font-weight:500;background:#17191f}
 #ruchi3-command .r3-activity td{color:#e2e5ea}
 #ruchi3-command .r3-tag{display:inline-block;padding:4px 8px;border-radius:20px;background:#252a31;color:#cbd0d9;font-size:10px}
 @media(max-width:900px){#ruchi3-command .r3-launch-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:650px){#ruchi3-command .r3-topline{align-items:flex-start;flex-direction:column}#ruchi3-command .r3-search{width:100%}#ruchi3-command .r3-intro{align-items:flex-start;flex-direction:column}#ruchi3-command .r3-stats{grid-template-columns:repeat(2,minmax(0,1fr))}#ruchi3-command .r3-main-grid{grid-template-columns:1fr}#ruchi3-command .r3-launch-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#ruchi3-command .r3-activity{min-width:540px}#ruchi3-command .r3-table-wrap{overflow-x:auto}}
 </style>
 <div class="r3-topline">
  <div class="r3-breadcrumb">⌂ <span>Overview</span> / <b>Dashboard</b></div>
  <input class="r3-search" type="search" placeholder="Search nursing topics..." aria-label="Search nursing topics" onkeydown="if(event.key==='Enter'){document.getElementById('searchTopic').value=this.value;go('library');renderLibrary()}">
 </div>
 <div class="r3-ticker"><span class="live">● LIVE STUDY HUB</span><span>GNM <strong>Learning</strong></span><span>Practice <strong>MCQs</strong></span><span>Revision <strong>Flashcards</strong></span><span>Clinical <strong>Skills</strong></span><span>AI <strong>Study Mentor</strong></span></div>
 <div class="r3-intro"><div><div class="r3-kicker">RUCHI GNM • PERSONAL LEARNING SPACE</div><h2>Welcome back, Future Nurse</h2><p class="r3-sub">Your nursing study workspace. Pick up where you left off, practise key concepts and keep your learning on track.</p></div><button class="r3-primary" type="button" onclick="go('ai-hub')">✦ Open AI Assistant</button></div>
 <div class="r3-section-head"><h3>Learning overview</h3><span>Your saved study activity</span></div>
 <div class="r3-stats">
  <div class="r3-stat"><small>Questions attempted</small><strong id="totalQ">0</strong><small>From your practice sessions</small></div>
  <div class="r3-stat"><small>Accuracy</small><strong id="accuracy">0%</strong><small>Your MCQ performance</small></div>
  <div class="r3-stat"><small>Topics completed</small><strong id="completed">0</strong><small>Learning progress</small></div>
  <div class="r3-stat"><small>Study time today</small><strong id="dashTodayMinutes">0 min</strong><small>Recorded study time</small></div>
 </div>
 <div class="r3-section-head"><h3>Continue your learning</h3><span>Featured workspaces</span></div>
 <div class="r3-main-grid">
  <div class="r3-feature"><span class="r3-feature-icon">📚</span><h3>Study Library</h3><p>Browse GNM subjects and topics, then continue learning with structured study material.</p><button class="r3-primary" type="button" onclick="go('library')">Open Study Library ↗</button></div>
  <div class="r3-side-stack">
   <div class="r3-mini"><h4>🤖 RUCHI AI Assistant</h4><p>Ask nursing questions, understand concepts and prepare exam-style answers.</p><button class="r3-primary" type="button" onclick="go('ai-hub')">Start a chat</button></div>
   <div class="r3-mini"><h4>🎯 Today's Smart Mission</h4><p>Build a focused study session from your current learning goals.</p><button class="r3-primary" type="button" onclick="startSmartMission()">Start mission</button></div>
  </div>
 </div>
 <div class="r3-section-head"><h3>Learning workspaces</h3><span>Quick launch</span></div>
 <div class="r3-launch-grid">
  <button class="r3-tile" type="button" onclick="go('mcq')"><span class="r3-icon">🧠</span><strong>MCQ Practice</strong><small>Test your nursing knowledge</small></button>
  <button class="r3-tile" type="button" onclick="go('reader')"><span class="r3-icon">📖</span><strong>Chapter Reader</strong><small>Continue chapter learning</small></button>
  <button class="r3-tile" type="button" onclick="go('clinical')"><span class="r3-icon">🩺</span><strong>Clinical Learning</strong><small>Skills and patient safety</small></button>
  <button class="r3-tile" type="button" onclick="go('flashcards')"><span class="r3-icon">🃏</span><strong>Flashcards</strong><small>Quick recall and revision</small></button>
  <button class="r3-tile" type="button" onclick="go('viva')"><span class="r3-icon">🎤</span><strong>Viva Practice</strong><small>Prepare oral answers</small></button>
  <button class="r3-tile" type="button" onclick="go('exam')"><span class="r3-icon">📝</span><strong>Mock Tests</strong><small>Timed exam practice</small></button>
  <button class="r3-tile" type="button" onclick="go('progress')"><span class="r3-icon">📈</span><strong>My Progress</strong><small>Review learning records</small></button>
  <button class="r3-tile" type="button" onclick="go('planner')"><span class="r3-icon">🗓️</span><strong>Study Plan</strong><small>Organise your week</small></button>
  <button class="r3-tile" type="button" onclick="go('notes')"><span class="r3-icon">🗒️</span><strong>My Notes</strong><small>Your personal notes</small></button>
  <button class="r3-tile" type="button" onclick="go('focus')"><span class="r3-icon">⏱️</span><strong>Focus Room</strong><small>Focused study sessions</small></button>
 </div>
 <div class="r3-section-head"><h3>Study snapshot</h3><span>Personal records</span></div>
 <div class="r3-stats">
  <div class="r3-stat"><small>This week's study time</small><strong id="dashWeekMinutes">0 min</strong></div>
  <div class="r3-stat"><small>Pending assignments</small><strong id="dashPendingTasks">0</strong></div>
  <div class="r3-stat"><small>Topics to practise</small><strong id="dashWeakTopics">0</strong></div>
  <div class="r3-stat"><small>Saved personal notes</small><strong id="dashNotesCount">0</strong></div>
 </div>
 <div class="r3-section-head"><h3>Upcoming study focus</h3><span id="dashNextExamDate">Upcoming exam</span></div>
 <div class="r3-mini"><h4 id="dashNextExam">No exam saved</h4><p id="dashStudyNudge">Log a study session to start building your snapshot.</p></div>
 <p style="color:#777e8b;font-size:11px;margin:18px 2px 0">RUCHI GNM • Your nursing learning workspace</p>
 `;

 home.insertBefore(panel,home.firstChild);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
