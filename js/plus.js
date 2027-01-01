/* 進化版加的東西：三個新小遊戲、變臉演出、配樂切換、薪資單分享圖。要放在 ui.js 後面、ch1.js 前面 */
/* ── 變臉：音樂驟停、鏡頭推近、顏色退掉。撐 n 句對白後自動恢復 ── */
let COLD=0;
const cold=(n=1)=>{COLD=n+1;SND.cut(2.2);SND.fx('cold');document.body.classList.add('cold');};
const warm=()=>{if(!COLD)return;COLD=0;document.body.classList.remove('cold');};
/* 錄影中的紅燈 */
const rec=v=>{document.querySelector('#rec')?.remove();if(!v)return;const e=document.createElement('div');e.id='rec';e.innerHTML='<b>●</b> 錄影中';document.body.append(e);};
/* ── 配樂：看場景標題和時鐘 ── */
const MUS={base:'office',
  set(m){this.base=m;if(document.querySelector('#panel .lau'))return;SND.mood(m);},
  hour(t){const m=/(\d\d):\d\d/.exec(t||'');if(!m)return;const h=+m[1];this.set(h>=18||h<6?'night':h<9?'lobby':'office');this.h=this.base;},
  scene(t){const s=t.replace(/<[^>]+>/g,' ');this.lock=/對質|檢討會|主管會議|協調會|處理小組|簽名|人事令/.test(s)?'tense':/發表會|直播|擂台|抽籤|開票|彩排|大廳/.test(s)?'show':'';if(this.lock)this.set(this.lock);}
};
{const say=UI.say,fade=UI.fade,clock=UI.clock,open=UI.open,shut=UI.shut,close=UI.close,goal=UI.goal;
  const FX=[[/電話響|手機響/,'phone'],[/鼓掌|掌聲/,'clap'],[/蓋章|蓋了章|蓋的是/,'stamp'],[/門(開|關|被)|敲門|推開門/,'door'],[/影印機|印表機/,'print'],[/撕|抽走|翻開/,'paper'],[/快門|拍了一張/,'snap'],[/骨頭/,'bone']];
  UI.say=async(id,t,f)=>{if(COLD&&id&&--COLD<=0)warm();if(!id&&!UI.fast()){const x=FX.find(r=>r[0].test(t));if(x)SND.fx(x[1]);}return say(id,t,f);};
  UI.close=()=>{warm();close();};
  UI.fade=(on,t='')=>{if(on){warm();rec(0);if(t)MUS.scene(t);}return fade(on,t);};
  UI.clock=t=>{clock(t);if(!MUS.lock)MUS.hour(t);};
  UI.goal=(t,ids)=>{goal(t,ids);if(t&&!MUS.lock)SND.mood(MUS.base==='night'?'night':'sneak');else if(!t)SND.mood(MUS.base);};
  UI.open=(h,c='')=>{const p=open(h,c);if(/\blau\b/.test(c))SND.mood('game');else if(h.includes('class="endt"')){MUS.lock='';SND.mood('night');}return p;};
  UI.shut=()=>{shut();SND.mood(MUS.base);};
}
/* ── 小遊戲 ── */
const PRESS=(b,dn,up)=>{ // 按住：滑鼠、觸控、空白鍵。回傳解除函式
  const D=e=>{if(e.type==='keydown'&&e.key!==' ')return;e.preventDefault();if(e.repeat)return;b.classList.add('on');dn();},U=e=>{if(e.type==='keyup'&&e.key!==' ')return;if(!b.classList.contains('on'))return;b.classList.remove('on');up&&up();};
  b.addEventListener('pointerdown',D);addEventListener('pointerup',U);addEventListener('pointercancel',U);addEventListener('keydown',D);addEventListener('keyup',U);
  return()=>{removeEventListener('pointerup',U);removeEventListener('pointercancel',U);removeEventListener('keydown',D);removeEventListener('keyup',U);};};
// 微笑打卡機：按住嘴角上揚，把微笑留在綠色範圍裡，累積三秒
UI.smile=()=>new Promise(r=>{
  const p=UI.open(`<h2>微笑打卡機</h2><p>按住，嘴角上揚；放開，嘴角下垂。讓指針留在綠色範圍，累積三秒。</p><div class="cam"><img src="${ART.face('you','n')}" alt=""><i></i><b>對準鏡頭</b></div><div class="ln">請微笑</div><div class="sm"><i></i><u></u></div><div class="bar air">打卡<i><u style="width:0"></u></i></div><button class="big hold">按住微笑</button>`,'lau smi');
  const im=p.querySelector('img'),tag=p.querySelector('.cam b'),ln=p.querySelector('.ln'),z=p.querySelector('.sm i'),u=p.querySelector('.sm u'),g=p.querySelector('.bar u'),W=24;
  let x=8,v=0,h=0,ok=0,t=0,zx=50,last=0,run=1,fc='',st='',lv=0;const face=f=>{if(f!==fc){fc=f;im.src=ART.face('you',f);}},tell=(s,a)=>{if(st!==s){st=s;ln.textContent=a;}};
  const off=PRESS(p.querySelector('.hold'),()=>{h=1;},()=>{h=0;}),end=w=>{run=0;off();w?SND.fx('snap'):SND.bad();UI.shut();r(w);};
  const put=()=>{z.style.left=zx+'%';z.style.width=W+'%';};put();
  requestAnimationFrame(function tick(n){if(!run)return;const dt=last?Math.min(.05,(n-last)/1000):0;last=n;t+=dt;
    v+=((h?62:-52)-v)*Math.min(1,dt*7);x+=v*dt;if(x<0){x=0;v=0;}if(x>100){x=100;v=0;}
    if(!lv&&ok>1.3){lv=1;zx=64;put();z.classList.add('mv');SND.tick();}
    const d=x<zx?-1:x>zx+W?1:0;if(!d)ok+=dt;u.style.left=x+'%';g.style.width=Math.min(100,ok/3*100)+'%';
    face(x<22?'d':x>zx-4?'h':'n');tag.textContent=d?'不合格':'合格';tag.className=d?'':'ok';
    if(t>.5)d<0?tell('l'+lv,x<20?'偵測到情緒，請收好':lv?'標準已調高，其他家人都做得到':'再快樂一點'):d>0?tell('h','太真誠了，請收斂'):tell('k'+lv,lv?'很好。請保持到下班':'對，就是這樣，不要想事情');
    if(ok>=3)return end(true);if(t>16)return end(false);requestAnimationFrame(tick);});});
// 鞠躬：按住往下彎，到指定角度放開。list: [[對象, 角度, 註解]…]
UI.bow=list=>new Promise(r=>{
  const p=UI.open(`<h2>鞠躬練習</h2><p>按住往下彎，到綠色角度就放開。三次對兩次就過關。</p><div class="bw"><svg viewBox="0 -18 256 206" aria-hidden="true"><path class="arc"/><g class="leg"><path d="M104 184V112h12v72zM124 184V112h12v72z"/></g><g class="tor"><path d="M100 118V62q0-10 10-10h20q10 0 10 10v56z"/><path d="M112 66q-20 18-16 46l10 2q0-24 14-40z" class="arm"/><clipPath id="bwc"><circle cx="120" cy="32" r="23"/></clipPath><image href="${ART.face('you','d')}" x="95" y="7" width="50" height="50" clip-path="url(#bwc)"/><circle class="hd" cx="120" cy="32" r="23"/><path class="tie" d="M137 60h4v34h-4z"/></g></svg><b></b></div><div class="ln"></div><button class="big hold">按住鞠躬</button>`,'lau');
  const tor=p.querySelector('.tor'),arc=p.querySelector('.arc'),num=p.querySelector('.bw b'),ln=p.querySelector('.ln'),T=11,X=120,Y=114,R=118;
  let i=0,a=0,h=0,w=0,hit=0,last=0,run=1;const pt=q=>{const k=(q-90)*Math.PI/180;return[X+Math.cos(k)*R,Y+Math.sin(k)*R];};
  const put=()=>{const q=list[i][1],A=pt(q-T),B=pt(q+T);arc.setAttribute('d',`M${A}A${R} ${R} 0 0 1 ${B}`);ln.textContent=`${i+1}／3　${list[i][0]}：${list[i][1]} 度`;ln.className='ln';};put();
  const off=PRESS(p.querySelector('.hold'),()=>{if(!w)h=1;},()=>{if(!h)return;h=0;const g=Math.abs(a-list[i][1])<=T;g?(hit++,SND.ok()):SND.bad();SND.fx('bone');w=1.25;ln.textContent=`${Math.round(a)} 度。${g?list[i][2]:a<list[i][1]?'這叫點頭。你在跟誰平起平坐？':'太低了。他會以為你在找東西。'}`;ln.className='ln '+(g?'yes':'no');});
  requestAnimationFrame(function tick(n){if(!run)return;const dt=last?Math.min(.05,(n-last)/1000):0;last=n;
    if(h)a=Math.min(125,a+(48+i*16)*dt);else if(w>0){w-=dt;if(w<.5)a+=(0-a)*Math.min(1,dt*12);if(w<=0){w=0;a=0;if(++i>=list.length){run=0;off();UI.shut();return r(hit>1);}put();}}
    tor.setAttribute('transform',`rotate(${a} ${X} ${Y})`);num.textContent=Math.round(a)+'°';requestAnimationFrame(tick);});});
// 接令箭：飄下來的令箭點掉就接住，混在裡面的東西不要碰。回傳接到幾道
UI.grab=(list,junk)=>new Promise(r=>{
  const q=[],J=[...junk].sort(()=>Math.random()-.5);list.forEach((o,i)=>{q.push([o.k,1]);if(J[i])q.push([J[i],0]);});q.splice(2,0,...q.splice(1,1));
  const p=UI.open(`<h2>接令箭</h2><p>點「令箭」接住，別的東西讓它掉。也可以按 A、B、C、D。</p><div class="gb"></div><div class="ln">抬頭</div>`,'lau');
  const box=p.querySelector('.gb'),ln=p.querySelector('.ln');let got=0,t=0,i=0,last=0,run=1;const L=[];
  const take=o=>{if(o.off||!run)return;o.off=1;if(o.ok){got++;SND.fx('paper');SND.tick();ln.textContent=`接住令箭 ${o.k}`;o.e.classList.add('got');}else{SND.hit();st({sa:-3});ln.textContent=`那是${o.k}`;o.e.classList.add('bad');}setTimeout(()=>o.e.remove(),260);};
  const key=e=>{const k=e.key.toUpperCase(),o=L.find(x=>!x.off&&x.ok&&x.k===k);if(o){e.preventDefault();take(o);}};addEventListener('keydown',key);
  requestAnimationFrame(function tick(n){if(!run)return;const dt=last?Math.min(.05,(n-last)/1000):0;last=n;t+=dt;const H=box.clientHeight;
    if(i<q.length&&t>.5+i*.78){const[k,ok]=q[i],e=document.createElement('button');e.type='button';e.className='fth'+(ok?'':' jk');e.innerHTML=ok?`<img src="${ART.img('feather')}" alt=""><b>令箭 ${k}</b>`:`<b>${k}</b>`;const o={k,ok,e,y:-70,x:[8,58,32,70,18,62,40,10][i%8],w:Math.random()*6};e.addEventListener('pointerdown',ev=>{ev.preventDefault();take(o);});e.onclick=()=>take(o);box.append(e);L.push(o);i++;SND.fx('whoosh');}
    for(const o of L){if(o.off)continue;o.y+=(H+70)/2.7*dt;const s=Math.sin(t*2.6+o.w);o.e.style.transform=`translate(${s*16}px,${o.y}px) rotate(${s*9}deg)`;o.e.style.left=o.x+'%';
      if(o.y>H-20){o.off=1;o.e.remove();if(o.ok){SND.hit();OFF.shake(.005,140);ln.textContent=`令箭 ${o.k} 砸在你頭上`;}}}
    if(i>=q.length&&L.every(o=>o.off)){run=0;removeEventListener('keydown',key);setTimeout(()=>{UI.shut();r(got);},500);return;}requestAnimationFrame(tick);});});
/* ── 薪資單分享圖：六章共用，直接讀結算頁上的字 ── */
const SHARE={url:'https://cashwang77-dev.github.io/jiajiao/?from=share',
  add(p){const pay=p.querySelector('.pay');if(!pay)return;const b=document.createElement('button');b.className='big shr';b.textContent='把薪資單存成圖片';b.onclick=()=>this.open(p);pay.after(b);},
  async draw(p){
    const W=1080,rows=[...p.querySelectorAll('.pay p:not(.net)')].map(e=>[e.children[0].textContent,e.children[1]?.textContent||'']),net=p.querySelector('.pay .net b').textContent,nl=p.querySelector('.pay .net span').textContent,note=p.querySelector('.pay small')?.textContent||'',end=p.querySelector('.endt h2').textContent;if(rows[0][0].startsWith('姓名'))rows[0][0]='姓名：（公司沒有記）';const im=p.querySelector('.endt img');
    const c=document.createElement('canvas'),g=c.getContext('2d'),F='"Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
    const wrap=(t,w,f)=>{g.font=f;const o=[''];for(const ch of t){if(g.measureText(o.at(-1)+ch).width>w&&!'，。、！？」）'.includes(ch))o.push('');o[o.length-1]+=ch;}return o;};
    const L=rows.map(([t,n])=>[wrap(t,690,`500 32px ${F}`),n]),N=wrap(note,860,`400 27px ${F}`),hh=L.reduce((s,r)=>s+r[0].length*42+22,0),H=470+hh+120+N.length*38+190;c.width=W;c.height=Math.max(1350,H);const pad=Math.max(0,1350-H)/2;
    g.fillStyle='#d8322a';g.fillRect(0,0,W,c.height);g.fillStyle='#cb2a23';for(let x=0;x<W;x+=96)g.fillRect(x,0,48,c.height);
    g.save();g.translate(0,pad);g.fillStyle='rgba(28,20,32,.35)';g.fillRect(74,74,W-120,H-160);g.fillStyle='#fffdf6';g.fillRect(60,60,W-120,H-160);
    g.fillStyle='#1c1420';g.textBaseline='alphabetic';g.font=`900 64px ${F}`;g.fillText('幸福企業',110,160);g.font=`700 34px ${F}`;g.fillText(`${CHN[G.ch-1][0]}薪資單`,112,214);
    g.fillStyle='#ffc93c';g.fillRect(W-310,100,200,200);if(im)try{await im.decode();g.imageSmoothingEnabled=im.naturalWidth>100;g.drawImage(im,W-310,100,200,200);}catch(e){}
    g.fillStyle='#d8322a';g.font=`700 30px ${F}`;g.fillText('你的結局',112,286);g.font=`900 58px ${F}`;g.fillText(end,110,350,620);
    let y=420;g.strokeStyle='#1c1420';g.lineWidth=5;g.beginPath();g.moveTo(110,y-22);g.lineTo(W-110,y-22);g.stroke();
    for(const[t,n]of L){g.fillStyle='#1c1420';g.font=`500 32px ${F}`;t.forEach((s,i)=>g.fillText(s,112,y+26+i*42));g.textAlign='right';g.font=`800 34px ${F}`;g.fillStyle=n.startsWith('−')?'#c9251f':'#1c1420';g.fillText(n,W-112,y+26,230);g.textAlign='left';y+=t.length*42+10;g.strokeStyle='#cfc7d4';g.lineWidth=2;g.beginPath();g.moveTo(112,y);g.lineTo(W-112,y);g.stroke();y+=12;}
    y+=66;g.fillStyle='#1c1420';g.font=`900 44px ${F}`;g.fillText(nl,112,y);g.textAlign='right';g.fillStyle='#c9251f';g.font=`900 76px ${F}`;g.fillText(net,W-112,y+10);g.textAlign='left';y+=62;
    g.fillStyle='#5b4e62';g.font=`400 27px ${F}`;N.forEach((s,i)=>g.fillText(s,112,y+i*38));g.restore();
    g.fillStyle='#fff';g.textAlign='center';g.font=`800 38px ${F}`;g.fillText('免費遊玩，網頁直接開',W/2,c.height-pad-52);g.font=`600 30px ${F}`;g.fillText('cashwang77-dev.github.io/jiajiao',W/2,c.height-pad-12);
    return c;},
  async open(p){
    const c=await this.draw(p),b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],`幸福企業薪資單_${CHN[G.ch-1][0]}.png`,{type:'image/png'}),u=URL.createObjectURL(b),can=!!navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches;SND.fx('print');
    const d=document.createElement('dialog');d.id='shr';d.innerHTML=`<div><h2>薪資單印好了</h2><img src="${u}" alt="第${G.ch}章薪資單圖片"><p role="status">圖上沒有你填的名字。公司本來就沒有記。</p><div class="row">${can?'<button class="big" data-a="s">分享</button>':''}<a class="big${can?' b2':''}" download="${esc(f.name)}" href="${u}">存圖片</a><button class="big b2" data-a="c">複製遊戲連結</button><button class="big b2" data-a="x">關閉</button></div></div>`;
    document.body.append(d);d.addEventListener('keydown',e=>e.stopPropagation());const m=d.querySelector('[role=status]');d.onclose=()=>{d.remove();URL.revokeObjectURL(u);};
    d.onclick=async e=>{const a=e.target.dataset?.a;if(a==='x'||e.target===d)d.close();
      if(a==='c'){try{await navigator.clipboard.writeText(this.url);m.textContent='連結複製好了。';}catch(x){m.textContent=this.url;}}
      if(a==='s')navigator.share({files:[f],text:'我在幸福企業領到的薪水。',url:this.url}).catch(()=>{});};
    d.showModal();}
};
/* 逐步統計：只送「走到第幾步」。a1＝第一章第幾幕開始、a2＝各章開始、a3＝各章看到結局、a4＝小遊戲（1 微笑 2 鞠躬 3 令箭；過關才另外加 10） */
const STEP=(k,n)=>window.GSTAT&&GSTAT(`a${k}-${n}`);
