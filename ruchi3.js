(function(){
"use strict";
function mount(){
 const home=document.getElementById("home");
 if(!home||document.getElementById("ruchi3-command"))return;
 const old=document.getElementById("ruchi2HomeLaunch");
 if(old)old.style.display="none";
 const panel=document.createElement("section");
 panel.id="ruchi3-command";
 panel.setAttribute("aria-label","RUCHI GNM 3.0 command center");
 panel.innerHTML=`
 <style>
 #ruchi3-command{margin:14px 0 24px;color:#eef7ff}
 #ruchi3-command .r3-hero{position:relative;overflow:hidden;padding:clamp(20px,4vw,34px);border:1px solid rgba(81,224,255,.38);border-radius:24px;background:radial-gradient(circle at 88% 20%,rgba(27,210,255,.22),transparent 28%),linear-gradient(125deg,#102b4c,#111735 70%,#17234d);box-shadow:0 18px 50px rgba(0,0,0,.22)}
 #ruchi3-command .r3-kicker{font-size:11px;letter-spacing:3px;font-weight:800;color:#58e8ff}
 #ruchi3-command h2{font-size:clamp(25px,4vw,38px);margin:12px 0 8px;color:#fff}
 #ruchi3-command .r3-sub{max-width:650px;color:#c5d5ed;line-height:1.65;margin:0}
 #ruchi3-command .r3-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
 #ruchi3-command button{cursor:pointer}
 #ruchi3-command .r3-primary{border:0;border-radius:12px;padding:12px 17px;background:linear-gradient(90deg,#22c9e8,#5b9dff);color:#06182e;font-weight:800}
 #ruchi3-command .r3-secondary{border:1px solid #49658a;border-radius:12px;padding:11px 15px;background:#142544;color:#eaf5ff;font-weight:700}
 #ruchi3-command .r3-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:22px 2px 12px}
 #ruchi3-command .r3-head h3{margin:0;color:#eef7ff;font-size:18px}
 #ruchi3-command .r3-head span{font-size:12px;color:#9db6d7}
 #ruchi3-command .r3-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:11px}
 #ruchi3-command .r3-tile{min-height:112px;text-align:left;padding:16px;border:1px solid rgba(119,166,220,.28);border-radius:17px;background:linear-gradient(145deg,rgba(22,54,88,.94),rgba(14,27,55,.96));color:#edf7ff;transition:transform .18s,border-color .18s}
 #ruchi3-command .r3-tile:hover{transform:translateY(-2px);border-color:#45dff6}
 #ruchi3-command .r3-icon{display:block;font-size:25px;margin-bottom:10px}
 #ruchi3-command .r3-tile strong{display:block;font-size:14px}
 #ruchi3-command .r3-tile small{display:block;margin-top:5px;color:#a9bedb;line-height:1.4}
 #ruchi3-command .r3-note{margin:14px 2px 0;color:#8fa9ca;font-size:11px;line-height:1.5}
 @media(max-width:520px){#ruchi3-command .r3-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#ruchi3-command .r3-tile{padding:13px}}
 </style>
 <div class="r3-hero">
  <div class="r3-kicker">RUCHI GNM • VERSION 3.0 EXPERIENCE</div>
  <h2>Your Nursing Learning Command Center</h2>
  <p class="r3-sub">Study, practise, revise and track your progress from one place. Your existing notes, study records and learning sections remain available.</p>
  <div class="r3-actions">
   <button class="r3-primary" type="button" onclick="show('ecosystem',this)">Explore 50 Learning Tools ↗</button>
   <button class="r3-secondary" type="button" onclick="go('planner')">Open My Study Plan</button>
  </div>
 </div>
 <div class="r3-head"><h3>Launch a workspace</h3><span>Quick access</span></div>
 <div class="r3-grid">
  <button class="r3-tile" type="button" onclick="go('library')"><span class="r3-icon">📚</span><strong>Study Library</strong><small>Subjects, topics and learning material</small></button>
  <button class="r3-tile" type="button" onclick="go('mcq')"><span class="r3-icon">🧠</span><strong>MCQ Practice</strong><small>Test knowledge and review answers</small></button>
  <button class="r3-tile" type="button" onclick="go('reader')"><span class="r3-icon">📖</span><strong>Chapter Reader</strong><small>Continue chapter-based learning</small></button>
  <button class="r3-tile" type="button" onclick="go('clinical')"><span class="r3-icon">🩺</span><strong>Clinical Learning</strong><small>Educational skills and patient safety</small></button>
  <button class="r3-tile" type="button" onclick="go('flashcards')"><span class="r3-icon">🃏</span><strong>Flashcards</strong><small>Quick recall and revision</small></button>
  <button class="r3-tile" type="button" onclick="go('viva')"><span class="r3-icon">🎤</span><strong>Viva Practice</strong><small>Prepare oral answers</small></button>
  <button class="r3-tile" type="button" onclick="go('exam')"><span class="r3-icon">📝</span><strong>Mock Tests</strong><small>Timed exam-style practice</small></button>
  <button class="r3-tile" type="button" onclick="go('progress')"><span class="r3-icon">📈</span><strong>My Progress</strong><small>Review saved learning progress</small></button>
  <button class="r3-tile" type="button" onclick="go('notes')"><span class="r3-icon">🗒️</span><strong>My Notes</strong><small>Open your personal study notes</small></button>
  <button class="r3-tile" type="button" onclick="go('focus')"><span class="r3-icon">⏱️</span><strong>Focus Room</strong><small>Study sessions and focus timer</small></button>
 </div>
 <p class="r3-note">Version 3.0 dashboard refresh. Advanced learning tools are being developed in stages; clinical scenarios are for education and supervised practice only.</p>
 `;
 home.insertBefore(panel,home.firstChild);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
