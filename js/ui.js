/* 介面：對話、選項、數值、面板 */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FACEBG={man:'#e79ab0',yi:'#c9b8e8',bo:'#d9bd8c',gao:'#8f9ad0',viv:'#8fd8c2',mom:'#f3d9b8',you:'#ffc93c',jiang:'#9cc4dd',qiu:'#a9bbe0',ye:'#ffe08a',wei:'#c7cfb4',fang:'#ffb37a',kid:'#e8dcc0',sao:'#b9d3cb',guo:'#e6ddd0'};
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
  let slyT=0;
  const api={
    fast:()=>fast,onAct:null,
    async say(id,t,f='n'){
      opts.innerHTML='';dlg.hidden=false;$('#next').hidden=true;dlg.classList.toggle('nar',!id);
      if(id){const c=CAST[id];$('#who').innerHTML=`${esc(c.name)}<small>${esc(c.role)}</small>`;const im=$('#face');im.src=ART.face(id,f==='j'&&!fast?'h':f);im.classList.remove('sly');clearTimeout(slyT);if(f==='s'||f==='j'){new Image().src=ART.face(id,f);slyT=setTimeout(()=>{if(im.dataset.who!==id)return;im.src=ART.face(id,f);im.classList.add('sly');},f==='s'||fast?0:Math.min(2400,[...t].length*28*.55+120));}im.dataset.who=id;im.alt=c.name;im.style.setProperty('--bg',FACEBG[id]||'#cfd3de');im.classList.remove('sh');if(f==='a'||f==='o'){void im.offsetWidth;im.classList.add('sh');}
        OFF.talk(id,f,t);if(f==='o')OFF.emote(id,'！');if(f==='a')OFF.emote(id,'＃');if(f==='d')OFF.emote(id,'……');}
      await type(id,t);const nx=$('#next'),f1=G.ph===0&&!G.tip;nx.classList.toggle('first',f1);nx.textContent=f1?'點一下繼續 ▼':'▼';G.tip=1;nx.hidden=false;
      await(fast?wait(60):new Promise(r=>adv=r));
    },
    async ask(q,list,id=null,f='n'){ // list: [文字, 小字]，回傳索引
      dlg.hidden=false;dlg.classList.toggle('nar',!id);$('#next').hidden=true;opts.innerHTML='';
      if(id){clearTimeout(slyT);$('#face').classList.remove('sly');$('#who').innerHTML=esc(CAST[id].name);$('#face').src=ART.face(id,f);$('#face').style.setProperty('--bg',FACEBG[id]||'#cfd3de');}
      txt.textContent=q;
      return new Promise(r=>{list.forEach((o,i)=>{const b=document.createElement('button');b.innerHTML=esc(o[0])+(o[1]?`<small>${esc(o[1])}</small>`:'');b.onclick=e=>{e.stopPropagation();SND.tick();opts.innerHTML='';b.blur();r(i);};opts.append(b);});});
    },
    close(){dlg.hidden=true;},
    hud(v){$('#hud').hidden=!v;if(v)api.stats();},
    stats(ch={}){$('#stats').innerHTML=STATS.map(([k,n,c])=>`<div class="st${ch[k]<0?' hit':''}" style="--c:${c}">${n}<b>${G.s[k]}</b><i><u style="width:${G.s[k]}%"></u></i></div>`).join('');$('#bn').textContent=G.ev.length;},
    float(t,c=''){const b=document.createElement('b');b.className=c;b.textContent=t;$('#floats').append(b);setTimeout(()=>b.remove(),c==='got'?3000:2100);},
    clock(t){const e=$('#clock'),m=/^(\d\d):(\d\d)$/.exec(t),n=m?1110-m[1]*60-m[2]:0;e.textContent=t;e.hidden=!t;/* 第一天：底線越長，越接近下班 */e.classList.toggle('dy',!!m);if(m){e.style.setProperty('--d',Math.max(0,Math.min(100,100-n/6))+'%');const s=document.createElement('small');s.textContent=n>0?`離下班 ${n/60|0} 小時${n%60?` ${n%60} 分`:''}`:'下班';e.append(s);}},
    // 只寫文字：多個對象時列出人在哪裡，不放按鈕（要自己走過去）
    goal(t,ids=[]){const g=$('#goal');g.hidden=!t;g.textContent=t||'';if(ids.length<2)return;
      const w=document.createElement('div');w.className='go';w.textContent=ids.map(id=>id==='machine'?'咖啡機（茶水間）':`${CAST[id].name}（${OFF.roomOf(id)}）`).join('、');g.append(w);},
    near(id){const a=$('#act'),show=!!id&&OFF.isFree()&&dlg.hidden&&panel.hidden;a.hidden=!show;if(show){const t=(id==='machine'?'查看':'和'+(CAST[id].name)+'說話')+(touch?'':'（E）');if(a.textContent!==t)a.textContent=t;}st.hidden=!(touch&&OFF.isFree()&&panel.hidden);},
    open(html,cls=''){panel.innerHTML=`<div class="pn ${cls}">${html}</div>`;panel.hidden=false;panel.scrollTop=0;if(html.includes('class="endt"'))ENDS.mark(panel.firstChild);return panel.firstChild;},
    shut(){panel.hidden=true;panel.innerHTML='';},
    evs(btn){return G.ev.map(k=>{const e=EV[k];return btn?`<button class="ev" data-e="${k}"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></button>`:`<div class="ev"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>`;}).join('');},
    book(){const was=OFF.isFree();if(was)OFF.free(false);const p=api.open(`<h2>雞毛收藏冊</h2><p>${G.ev.length?'開會時，這些會派上用場。':'還是空的。去各單位走走，大家都很想聊。'}</p><div class="cards one">${api.evs(false)}</div><div class="row"><button class="big b2" id="x">闔上</button></div>`);p.querySelector('#x').onclick=()=>{api.shut();if(was)OFF.free(true);};},
    pick(who,line,face,need,hint){return new Promise(r=>{const p=api.open(`<div class="quote"><img src="${ART.face(who,face||'s')}" alt=""><span>${esc(line)}</span></div><h2>拿出哪一樣？</h2><p>你要${need}。${hint?'<b>有人偷偷幫你，發亮的那張才對。</b>':'拿對了當場拆穿，拿錯了扣理智。'}</p><div class="cards">${api.evs(true)}<button class="ev none" data-e=""><b>什麼都不拿</b><span>低頭，假裝在做會議紀錄</span></button></div>`);
      p.querySelectorAll('[data-e]').forEach(b=>{if(hint&&hint.includes(b.dataset.e))b.classList.add('hint');b.onclick=()=>{SND.tick();api.shut();r(b.dataset.e);};});});},
    async fade(on,t=''){const f=$('#fade');if(t)f.innerHTML=t;else if(on)f.innerHTML='';f.classList.toggle('on',on);await wait(on&&t?1500:330);},
    /* 小遊戲共用：每個都回傳成功與否 */
    // 抓準時機：指針進綠區就按，中三次過關，失誤三次失敗
    timing(h,tip,label){return new Promise(r=>{const p=api.open(`<h2>${h}</h2><p>${tip}</p><div class="tm"><i></i><u></u></div><p class="ln"></p><button class="big hold">${label}</button>`,'lau');
      const z=p.querySelector('.tm i'),u=p.querySelector('.tm u'),ln=p.querySelector('.ln');let ok=0,no=0,zx=40,x=0,run=true;const t0=performance.now(),W=20;
      const put=()=>{zx=8+Math.random()*(84-W);z.style.left=zx+'%';z.style.width=W+'%';ln.textContent=`成功 ${ok}／3　失誤 ${no}／3`;};put();
      const tick=n=>{if(!run)return;const c=((n-t0)/1000*(.55+ok*.12))%2;x=(c<1?c:2-c)*100;u.style.left=x+'%';requestAnimationFrame(tick);};requestAnimationFrame(tick);
      const hit=e=>{if(e.type==='keydown'&&(e.key!==' '||e.repeat))return;e.preventDefault();if(x>=zx&&x<=zx+W){ok++;SND.ok();}else{no++;SND.bad();}put();if(ok>2||no>2){run=false;removeEventListener('keydown',hit);api.shut();r(ok>2);}};
      p.querySelector('.hold').addEventListener('pointerdown',hit);addEventListener('keydown',hit);});},
    // 趁他不注意：對方沒在看時按住，轉頭前放開
    stealth(who,h,tip){return new Promise(r=>{const p=api.open(`<h2>${h}</h2><p>${tip}</p><img src="${ART.face(who,'n')}" alt=""><div class="ln eye"></div><div class="bar">進度<i><u></u></i></div><button class="big hold">按住動手</button>`,'lau');
      const im=p.querySelector('img'),ln=p.querySelector('.ln'),u=p.querySelector('u'),b=p.querySelector('.hold');let hold=false,g=0,ph=0,left=1.6,last=performance.now(),run=true;
      const show=()=>{ln.textContent=['他沒在看','他好像要轉頭了……','他在看你！放手！'][ph].replace(/他/g,['viv','yi','man','qiu','ye','ai','du'].includes(who)?'她':'他');ln.dataset.p=ph;im.src=ART.face(who,['n','d','a'][ph]);};show();
      const dn=e=>{if(e.type==='keydown'&&e.key!==' ')return;e.preventDefault();hold=true;b.classList.add('on');},upf=e=>{if(e.type==='keyup'&&e.key!==' ')return;hold=false;b.classList.remove('on');};
      b.addEventListener('pointerdown',dn);addEventListener('pointerup',upf);addEventListener('pointercancel',upf);addEventListener('keydown',dn);addEventListener('keyup',upf);
      const end=w=>{run=false;removeEventListener('pointerup',upf);removeEventListener('pointercancel',upf);removeEventListener('keydown',dn);removeEventListener('keyup',upf);w?SND.ok():SND.bad();api.shut();r(w);};
      const tick=n=>{if(!run)return;const dt=Math.min(.05,(n-last)/1000);last=n;left-=dt;if(left<=0){ph=(ph+1)%3;left=ph===0?1+Math.random()*1.2:ph===1?.55:.9;show();if(ph===1)SND.tick();}
        if(hold){if(ph===2&&left<.7)return end(false);g+=dt/3.2;}u.style.width=Math.min(100,g*100)+'%';if(g>=1)return end(true);requestAnimationFrame(tick);};requestAnimationFrame(tick);});},
    // 找出那一個：只有一次機會
    spot(h,tip,items,ok,cls=''){return new Promise(r=>{const p=api.open(`<h2>${h}</h2><p>${tip}</p><div class="${cls||'cards'}">${items.map((t,i)=>`<button class="ev" data-i="${i}">${esc(t)}</button>`).join('')}</div>`);p.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const w=+b.dataset.i===ok;w?SND.ok():SND.bad();api.shut();r(w);});});},
    // 快速分類：限時選左或右，list: [句子, 0 左 / 1 右]
    sort(h,tip,L,R,list,need){return new Promise(r=>{let i=0,ok=0,run=true,t0=performance.now();const S=5;const p=api.open(`<h2>${h}</h2><p>${tip}</p><div class="ln"></div><div class="bar air">時間<i><u></u></i></div><div class="row"><button class="big" data-v="0">${L}</button><button class="big b2" data-v="1">${R}</button></div>`,'lau');
      const ln=p.querySelector('.ln'),u=p.querySelector('u');const show=()=>{ln.textContent=`${i+1}／${list.length}　${list[i][0]}`;t0=performance.now();};show();
      const ans=v=>{if(v===list[i][1]){ok++;SND.ok();}else SND.bad();if(++i>=list.length){run=false;api.shut();r(ok>=need);}else show();};
      p.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>ans(+b.dataset.v));
      const tick=n=>{if(!run)return;const k=1-(n-t0)/1000/S;u.style.width=Math.max(0,k*100)+'%';if(k<=0)ans(-1);if(run)requestAnimationFrame(tick);};requestAnimationFrame(tick);});},
    // 拼句子：每欄選一段，回傳 {i:[..], t:整句}
    combo(h,tip,cols){return new Promise(r=>{const v=[];const draw=()=>{const p=api.open(`<h2>${h}</h2><p>${tip}</p><div class="quote"><span>${cols.map((c,i)=>v[i]===undefined?'＿＿＿':esc(c[v[i]])).join('')}</span></div><div class="combo">${cols.map((c,i)=>`<div>${c.map((t,j)=>`<button class="ev${v[i]===j?' hint':''}" data-c="${i}" data-j="${j}">${esc(t)}</button>`).join('')}</div>`).join('')}</div><div class="row"><button class="big" id="x" ${cols.some((_,i)=>v[i]===undefined)?'disabled':''}>就說這句</button></div>`);
      p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{v[+b.dataset.c]=+b.dataset.j;SND.tick();draw();});p.querySelector('#x').onclick=()=>{api.shut();r({i:[...v],t:cols.map((c,i)=>c[v[i]]).join('')});};};draw();});},
    // 填名字：最多 8 個字，留白回傳空字串
    name(){return new Promise(r=>{const p=api.open(`<h2>家人資料卡</h2><p>請用正楷填寫。寫錯沒關係，反正不會有人叫。</p><div class="card"><img src="${ART.face('you','n')}" alt=""><label>姓名<input id="nm" maxlength="8" autocomplete="off" enterkeyhint="done" placeholder="你的名字"></label></div><div class="row"><button class="big" id="x">填好了</button></div>`);const i=p.querySelector('#nm'),go=()=>{const v=i.value.trim();i.blur();SND.ok();api.shut();r(v);};p.querySelector('#x').onclick=go;i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing)go();});i.focus();});},
    /* 憋笑：按住忍笑，氣會用完 */
    laugh(lines){return new Promise(r=>{
      const p=api.open(`<h2>憋笑</h2><p>笑意快滿了就按住，氣快沒了就放開。撐十秒就過關（也可用空白鍵）。</p><img src="${ART.face('you','n')}" alt=""><div class="ln"></div><div class="bar">笑意<i><u></u></i></div><div class="bar air">氣<i><u></u></i></div><button class="big hold">開始</button>`,'lau');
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
