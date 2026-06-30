(function(){
  const STORE = {
    selKey:'mhc_eseka_sel', // selected district & taluk
    tokenKey:'mhc_eseka_tokens', // array of tokens
    seqKey:'mhc_eseka_seq', // {date: 'YYYY-MM-DD', seq: n}
    authKey:'mhc_eseka_auth' // {logged:true}
  };
  function nowStr(){ return new Date().toISOString(); }
  function today(){ const d=new Date(); return d.toISOString().slice(0,10); }
  function load(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback }catch{ return fallback } }
  function save(key, val){ localStorage.setItem(key, JSON.stringify(val)); }
  function getSelection(){ return load(STORE.selKey, null); }
  function setSelection(dist, taluk){ save(STORE.selKey, {district:dist, taluk:taluk}); }
  function isMobileValid(v){
    // Accept formats: 10-digit starting 6-9, optional 0 or 91/+91 prefixes
    const d = v.replace(/\D/g, '');
    const n = (d.length===12 && d.startsWith('91')) ? d.slice(2)
            : (d.length===11 && d.startsWith('0')) ? d.slice(1)
            : d;
    return /^[6-9]\d{9}$/.test(n);
  }
  function getSeq(){ let s=load(STORE.seqKey,{date:today(),seq:0}); if(s.date!==today()){ s={date:today(),seq:0}; } return s; }
  function incSeq(){ let s=getSeq(); s.seq++; save(STORE.seqKey,s); return s.seq; }
  function tokenId(n){ return `T-${String(n).padStart(3,'0')}`; }
  function listTokens(){ return load(STORE.tokenKey, []); }
  function saveTokens(arr){ save(STORE.tokenKey, arr); }
  function addToken(tok){ const arr=listTokens(); arr.push(tok); saveTokens(arr); }
  function updateToken(id, patch){ const arr=listTokens(); const i=arr.findIndex(t=>t.id===id); if(i>-1){ arr[i]={...arr[i],...patch}; saveTokens(arr);} }
  function tokensByStatus(){ const arr=listTokens(); return {
    pending: arr.filter(t=>t.status==='pending'),
    serving: arr.filter(t=>t.status==='serving'),
    completed: arr.filter(t=>t.status==='completed'),
    cancelled: arr.filter(t=>t.status==='cancelled')
  }; }
  function requireAuth(){ const a=load(STORE.authKey,{logged:false}); if(!a.logged){ location.href='login.html'; } }
  function login(u,p){ if(u==='yuvaraj' && p==='yuvaraj123'){ save(STORE.authKey,{logged:true, at:nowStr()}); return true } return false; }
  function logout(){ localStorage.removeItem(STORE.authKey); location.href='login.html'; }
  function printable(el){ const w=window.open('','PRINT','height=600,width=400'); w.document.write('<html><head><title>Print</title><link rel="stylesheet" href="styles.css"></head><body>'); w.document.write('<div class="printable">'+el.innerHTML+'</div>'); w.document.write('</body></html>'); w.document.close(); w.focus(); w.print(); w.close(); }
  async function sendEmail(subject, message, to){
    try{
      const cfg = window.CONFIG?.emailjs;
      const toEmail = to || window.CONFIG?.adminEmail;
      if(!cfg || !cfg.publicKey || !cfg.serviceId || !cfg.templateId){
        console.warn('EmailJS not configured. Skipping send.');
        return {ok:false, error:'EmailJS not configured'};
      }
      if(window.emailjs && emailjs.init){ emailjs.init(cfg.publicKey); }
      const params = { subject, message, to_email: toEmail };
      const res = await emailjs.send(cfg.serviceId, cfg.templateId, params);
      return {ok:true, res};
    }catch(e){ console.error(e); return {ok:false, error:String(e)} }
  }

  window.App = {STORE, nowStr, today, getSelection, setSelection, isMobileValid, getSeq, incSeq, tokenId, listTokens, saveTokens, addToken, updateToken, tokensByStatus, requireAuth, login, logout, printable, sendEmail};
})();
