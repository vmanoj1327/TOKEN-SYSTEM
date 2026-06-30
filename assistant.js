(function(){
  const btn = document.createElement('button');
  btn.textContent = '🎤';
  Object.assign(btn.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:9999,background:'#8B0000',color:'#fff',border:'0',borderRadius:'999px',width:'52px',height:'52px',fontSize:'22px',cursor:'pointer',boxShadow:'0 6px 14px rgba(139,0,0,.3)'});
  document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(btn));

  const synth = window.speechSynthesis;
  const speak = (t)=>{ try{ const u = new SpeechSynthesisUtterance(t); u.lang='en-IN'; synth.speak(u); }catch{} };

  let rec; let listening=false;
  function ensureRec(){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if(!SR) return null;
    if(!rec){ rec = new SR(); rec.lang='en-IN'; rec.interimResults=false; rec.maxAlternatives=1; }
    return rec;
  }

  function route(cmd){
    const c = cmd.toLowerCase();
    if(/home/.test(c)) location.href='index.html';
    else if(/help|link/.test(c)) location.href='help.html';
    else if(/court/.test(c)) location.href='courts.html';
    else if(/chat|assistant/.test(c)) location.href='chat.html';
    else if(/news|update/.test(c)) location.href='news.html';
    else if(/constitution|article|part/.test(c)) location.href='constitution.html';
    else if(/quiz|test/.test(c)) location.href='quiz.html';
    else speak('Say: open help, courts, chat, news, constitution, or quiz.');
  }

  btn.addEventListener('click',()=>{
    const r = ensureRec();
    if(!r){ speak('Voice features not supported in this browser.'); return; }
    if(listening){ r.stop(); listening=false; btn.style.opacity='1'; return; }
    speak('Listening. Say for example: Open Courts.');
    r.start(); listening=true; btn.style.opacity='0.7';
    r.onresult = (e)=>{ const t = e.results[0][0].transcript; speak('You said ' + t); route(t); };
    r.onend = ()=>{ listening=false; btn.style.opacity='1'; };
  });
})();
