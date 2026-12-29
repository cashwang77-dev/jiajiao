/* 介面：對話、選項、數值、面板 */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FACEBG={man:'#e79ab0',yi:'#c9b8e8',bo:'#d9bd8c',gao:'#8f9ad0',viv:'#8fd8c2',you:'#ffc93c',jiang:'#9cc4dd',qiu:'#a9bbe0',ye:'#ffe08a',wei:'#c7cfb4',fang:'#ffb37a'};
const STATS=[['mo','士氣','#ffc93c'],['bo','爸爸','#d9bd8c'],['ma','媽媽','#f07b9c'],['yi','女兒','#b79af0'],['sa','理智','#46c7a2']];
const wait=ms=>new Promise(r=>setTimeout(r,UI.fast()?Math.min(ms,60):ms));
const UI=(()=>{
  let fast=false,adv=null,typing=null;
  const dlg=$('#dlg'),txt=$('#txt'),opts=$('#opts'),panel=$('#panel');
  function press(){if(typing){typing();return;}if(adv){const a=adv;adv=null;a();}}
  dlg.addEventListener('click',e=>{if(!e.target.closest('#opts'))press();});
  addEventListener('keydown',e=>{
    if(e.repeat&&!fast)return;
    const ok=[' ','Enter','e','E','z','Z'].includes(e.key);
    if(!dlg.hidden&&panel.hidden){
      if(opts.children.length){const n=+e.key;if(n&&opts.children[n-1])opts.children[n-1].click();
        else if(['ArrowDown','ArrowUp'].includes(e.key)){const b=[...opts.children],i=b.indexOf(document.activeElement);b[(i+(e.key==='ArrowDown'?1:b.length-1)+(i<0&&e.key==='ArrowUp'?1:0))%b.length].focus();e.preventDefault();}
        return;}
      if(ok){e.preventDefault();press();}
    }else if(ok&&OFF.isFree()&&panel.hidden&&OFF.near()&&!(document.activeElement&&document.activeElement.closest('#hud')&&e.key!=='e')){e.preventDefault();api.onAct&&api.onAct(OFF.near());}
  });
  $('#act').onclick=()=>OFF.near()&&api.onAct&&api.onAct(OFF.near());
  $('#bFast').onclick=e=>{fast=!fast;e.currentTarget.setAttribute('aria-pressed',fast);e.currentTarget.blur();if(fast)press();};
  $('#bMute').onclick=e=>{const m=SND.mute();e.currentTarget.textContent=m?'靜音中':'聲音';e.currentTarget.blur();};
  if(SND.muted())$('#bMute').textContent='靜音中';
  $('#bBook').onclick=e=>{e.currentTarget.blur();if(panel.hidden)api.book();};
  addEventListener('pointerdown',()=>SND.init());addEventListener('keydown',()=>SND.init());
  // 虛擬搖桿
  const st=$('#stick'),kn=st.firstElementChild;let sid=null;
  const mv=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left-62)/48,y=(e.clientY-r.top-62)/48;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m;}OFF.joy.x=x;OFF.joy.y=y;kn.style.transform=`translate(${x*36}px,${y*36}px)`;};
  const up=()=>{sid=null;OFF.joy.x=OFF.joy.y=0;kn.style.transform='';};
  st.addEventListener('pointerdown',e=>{sid=e.pointerId;st.setPointerCapture(sid);mv(e);});st.addEventListener('pointermove',e=>{if(e.pointerId===sid)mv(e);});st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
  function type(id,t){return new Promise(r=>{txt.textContent='';if(fast){txt.textContent=t;r();return;}const cs=[...t];let i=0;const done=()=>{clearInterval(iv);typing=null;txt.textContent=t;r();};const iv=setInterval(()=>{txt.textContent+=cs[i++];if(i%3===1)SND.blip(id);if(i>=cs.length)done();},28);typing=done;});}
  const api={
    fast:()=>fast,onAct:null,
    async say(id,t,f='n'){
      opts.innerHTML='';dlg.hidden=false;$('#next').hidden=true;dlg.classList.toggle('nar',!id);
      if(id){const c=CAST[id];$('#who').innerHTML=`${esc(c.name)}<small>${esc(c.role)}</small>`;const im=$('#face');im.src=ART.face(id,f);im.alt=c.name;im.style.setProperty('--bg',FACEBG[id]||'#cfd3de');im.classList.remove('sh');if(f==='a'||f==='o'){void im.offsetWidth;im.classList.add('sh');}
        OFF.talk(id);if(f==='o')OFF.emote(id,'！');if(f==='a')OFF.emote(id,'＃');if(f==='d')OFF.emote(id,'……');}
      await type(id,t);$('#next').hidden=false;
      await(fast?wait(60):new Promise(r=>adv=r));
    },
    async ask(q,list,id=null,f='n'){ // list: [文字, 小字]，回傳索引
      dlg.hidden=false;dlg.classList.toggle('nar',!id);$('#next').hidden=true;opts.innerHTML='';
      if(id){$('#who').innerHTML=esc(CAST[id].name);$('#face').src=ART.face(id,f);$('#face').style.setProperty('--bg',FACEBG[id]||'#cfd3de');}
      txt.textContent=q;
      return new Promise(r=>{list.forEach((o,i)=>{const b=document.createElement('button');b.innerHTML=esc(o[0])+(o[1]?`<small>${esc(o[1])}</small>`:'');b.onclick=e=>{e.stopPropagation();SND.tick();opts.innerHTML='';b.blur();r(i);};opts.append(b);});});
    },
    close(){dlg.hidden=true;},
    hud(v){$('#hud').hidden=!v;if(v)api.stats();},
    stats(ch={}){$('#stats').innerHTML=STATS.map(([k,n,c])=>`<div class="st${ch[k]<0?' hit':''}" style="--c:${c}">${n}<b>${G.s[k]}</b><i><u style="width:${G.s[k]}%"></u></i></div>`).join('');$('#bn').textContent=G.ev.length;},
    float(t,c=''){const b=document.createElement('b');b.className=c;b.textContent=t;$('#floats').append(b);setTimeout(()=>b.remove(),c==='got'?3000:2100);},
    clock(t){$('#clock').textContent=t;$('#clock').hidden=!t;},
    goal(t){$('#goal').hidden=!t;$('#goal').textContent=t||'';},
    near(id){const a=$('#act'),show=!!id&&OFF.isFree()&&dlg.hidden&&panel.hidden;a.hidden=!show;if(show){const t=(id==='machine'?'查看':'和'+(CAST[id].name)+'說話')+(touch?'':'（E）');if(a.textContent!==t)a.textContent=t;}st.hidden=!(touch&&OFF.isFree()&&panel.hidden);},
    open(html,cls=''){panel.innerHTML=`<div class="pn ${cls}">${html}</div>`;panel.hidden=false;panel.scrollTop=0;return panel.firstChild;},
    shut(){panel.hidden=true;panel.innerHTML='';},
    evs(btn){return G.ev.map(k=>{const e=EV[k];return btn?`<button class="ev" data-e="${k}"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></button>`:`<div class="ev"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>`;}).join('');},
    book(){const was=OFF.isFree();if(was)OFF.free(false);const p=api.open(`<h2>雞毛收藏冊</h2><p>${G.ev.length?'開會時，這些會派上用場。':'還是空的。去各單位走走，大家都很想聊。'}</p><div class="cards one">${api.evs(false)}</div><div class="row"><button class="big b2" id="x">闔上</button></div>`);p.querySelector('#x').onclick=()=>{api.shut();if(was)OFF.free(true);};},
    pick(who,line,face){return new Promise(r=>{const p=api.open(`<div class="quote"><img src="${ART.face(who,face||'s')}" alt=""><span>${esc(line)}</span></div><h2>拿出哪一樣？</h2><p>拿對了，當場拆穿；拿錯了，扣理智。</p><div class="cards">${api.evs(true)}<button class="ev none" data-e=""><b>什麼都不拿</b><span>低頭，假裝在做會議紀錄</span></button></div>`);
      p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{SND.tick();api.shut();r(b.dataset.e);});});},
    async fade(on,t=''){const f=$('#fade');if(t)f.innerHTML=t;else if(on)f.innerHTML='';f.classList.toggle('on',on);await wait(on&&t?1500:330);},
    /* 憋笑：按住忍笑，氣會用完 */
    laugh(lines){return new Promise(r=>{
      const p=api.open(`<h2>憋笑</h2><p>按住按鈕忍笑（也可按住空白鍵）。笑意滿了會破功，氣用完也會破功。撐過去！</p><img src="${ART.face('you','n')}" alt=""><div class="ln"></div><div class="bar">笑意<i><u></u></i></div><div class="bar air">氣<i><u></u></i></div><button class="big hold">開始</button>`,'lau');
      const im=p.querySelector('img'),ln=p.querySelector('.ln'),[lu,au]=p.querySelectorAll('u'),b=p.querySelector('.hold');let L=25,A=100,h=false,t0=0,last=0,li=-1,run=false,fc='';
      const dn=e=>{if(e.type==='keydown'&&e.key!==' ')return;e.preventDefault();if(!run){run=true;b.textContent='按住忍笑';t0=last=performance.now();requestAnimationFrame(tick);return;}h=true;b.classList.add('on');},upf=e=>{if(e.type==='keyup'&&e.key!==' ')return;h=false;b.classList.remove('on');};
      b.addEventListener('pointerdown',dn);addEventListener('pointerup',upf);addEventListener('pointercancel',upf);addEventListener('keydown',dn);addEventListener('keyup',upf);
      const end=w=>{removeEventListener('pointerup',upf);removeEventListener('pointercancel',upf);removeEventListener('keydown',dn);removeEventListener('keyup',upf);api.shut();r(w);};
      function tick(n){const dt=Math.min(.05,(n-last)/1000),t=(n-t0)/1000;last=n;const i=Math.min(lines.length-1,Math.floor(t/2.6));if(i!==li){li=i;ln.textContent=lines[i];L+=13;SND.blip('gao');}
        L+=(h?-34:21)*dt;A+=(h?-31:27)*dt;L=Math.max(0,L);A=Math.min(100,A);lu.style.width=Math.min(100,L)+'%';au.style.width=Math.max(0,A)+'%';
        const f=L>70?'h':h?'o':'n';if(f!==fc){fc=f;im.src=ART.face('you',f);}
        if(L>=100||A<=0)return end(false);if(t>lines.length*2.6)return end(true);requestAnimationFrame(tick);}
    });}
  };
  return api;
})();
