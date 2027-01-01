/* 啟動、存檔、標題 */
let G;
const fresh=()=>({ch:1,name:'',tk:3,post:{},c1:null,ph:0,s:{mo:60,bo:50,ma:50,yi:50,sa:100},ev:[],fe:0,ap:5,seen:[],d:{},judge:{},win:0,bonus:0,crack:0,fv:[],fh:0,tr:{},hp:{},bl:'',dirt:0});
const SAVE={put(){try{localStorage.jj1=JSON.stringify(G);}catch(e){}},get(){try{return JSON.parse(localStorage.jj1||'null');}catch(e){return null;}},del(){try{localStorage.removeItem('jj1');}catch(e){}}};
// 第一章做過的事，帶進第二章；沒玩過第一章也能直接開始
const CARRY={put(){try{localStorage.jj_c1=JSON.stringify({name:G.name,s:G.s,d:G.d,dirt:G.dirt,fh:G.fh,bl:G.bl,fe:G.fe,win:G.win});}catch(e){}},get(){try{return JSON.parse(localStorage.jj_c1||'null');}catch(e){return null;}}};
const fresh2=()=>{const c=CARRY.get(),g={...fresh(),ch:2,c1:c};if(c){g.name=c.name;g.s={...g.s,...c.s,sa:Math.max(60,c.s.sa)};}return g;};
// 第二章做過的事，帶進第三章
const CARRY2={put(){try{localStorage.jj_c2=JSON.stringify({name:G.name,s:G.s,d:G.d,dirt:G.dirt,hp:G.hp,tr:G.tr,post:G.post,win:G.win});}catch(e){}},get(){try{return JSON.parse(localStorage.jj_c2||'null');}catch(e){return null;}}};
const fresh3=()=>{const c=CARRY2.get(),o=c||CARRY.get(),g={...fresh(),ch:3,c2:c};if(o){g.name=o.name;g.s={...g.s,...o.s,sa:Math.max(60,o.s.sa)};}return g;};
// 第三章做過的事，帶進第四章
const CARRY3={put(){try{localStorage.jj_c3=JSON.stringify({name:G.name,s:G.s,d:G.d,sd:G.sd,dirt:G.dirt,fh:G.fh,hp:G.hp,tr:G.tr,win:G.win});}catch(e){}},get(){try{return JSON.parse(localStorage.jj_c3||'null');}catch(e){return null;}}};
const fresh4=()=>{const c=CARRY3.get(),o=c||CARRY2.get()||CARRY.get(),g={...fresh(),ch:4,c3:c};if(o){g.name=o.name;g.s={...g.s,...o.s,sa:Math.max(60,o.s.sa)};}return g;};
// 第四章做過的事，帶進第五章
const CARRY4={put(){try{localStorage.jj_c4=JSON.stringify({name:G.name,s:G.s,d:G.d,dirt:G.dirt,fh:G.fh,hp:G.hp,tr:G.tr,win:G.win});}catch(e){}},get(){try{return JSON.parse(localStorage.jj_c4||'null');}catch(e){return null;}}};
const fresh5=()=>{const c=CARRY4.get(),o=c||CARRY3.get()||CARRY2.get()||CARRY.get(),g={...fresh(),ch:5,c4:c};if(o){g.name=o.name;g.s={...g.s,...o.s,sa:Math.max(60,o.s.sa)};}return g;};
// 第五章做過的事，帶進第六章
const CARRY5={put(){try{localStorage.jj_c5=JSON.stringify({name:G.name,s:G.s,d:G.d,dirt:G.dirt,fh:G.fh,hp:G.hp,tr:G.tr,win:G.win});}catch(e){}},get(){try{return JSON.parse(localStorage.jj_c5||'null');}catch(e){return null;}}};
const fresh6=()=>{const c=CARRY5.get(),o=c||CARRY4.get()||CARRY3.get()||CARRY2.get()||CARRY.get(),g={...fresh(),ch:6,c5:c};if(o){g.name=o.name;g.s={...g.s,...o.s,sa:Math.max(60,o.s.sa)};}return g;};
const KOFI='https://ko-fi.com/cash703856';
function poster(){ // 標題圖：掛著金句的牆前，全員微笑合照（刻意不點破）
  const c=document.createElement('canvas');const wall=()=>{
    const W=innerWidth,H=innerHeight,th=document.querySelector('#tt').offsetHeight,k=Math.max(2,Math.round(Math.min(W/270,(H-th)/115)));c.width=Math.ceil(W/k);c.height=Math.ceil(H/k);
    const g=c.getContext('2d'),w=c.width,b=Math.ceil((H-th)/k),R=(x,y,a,h,q)=>{g.fillStyle=q;g.fillRect(x,y,a,h);};g.imageSmoothingEnabled=false;
    R(0,0,w,c.height,'#d8322a');for(let x=0;x<w;x+=12)R(x,0,6,b,'#cb2a23');
    const m=Math.round(w/2);
    // 金句匾額
    const fw=Math.min(w-16,210);R(m-fw/2,8,fw,28,'#8a5a12');R(m-fw/2+1,9,fw-2,26,'#ffc93c');R(m-fw/2+4,12,fw-8,20,'#7d1f45');const q=document.querySelector('#plq');q.hidden=b<100;q.style.cssText=`left:${(m-fw/2+4)*k}px;top:${12*k}px;width:${(fw-8)*k}px;height:${20*k}px;font-size:${Math.min(10*k,(fw-20)*k/12.5)}px`;
    const sy=document.querySelector('#say');if(sy){const lo=(b<100?4:40)*k,hi=(b-68)*k;sy.hidden=false;const h=sy.offsetHeight;sy.hidden=hi-lo<h;sy.style.top=Math.round((lo+hi-h)/2)+'px';}
    // 人物：後排老闆、前排特助與你
    const P=(id,f,x,y,s=1,fl)=>{const im=ART.portrait(id,f);g.save();g.translate(Math.round(x),Math.round(y));if(fl)g.scale(-1,1);g.drawImage(im,-20*s,-40*s,40*s,40*s);g.restore();};
    if(b<100)g.fillStyle='#d8322a',g.fillRect(0,0,w,b-24);const u=Math.min(46,w/5.3);
    P('man','h',m-u*1.15,b-24);P('bo','h',m,b-28);P('yi','h',m+u*1.15,b-24);
    R(0,b-24,w,24,'#7a3b2a');R(0,b-24,w,2,'#a85a42');
    P('gao','h',m-u*1.55,b+4,1.25);P('viv','h',m+u*1.55,b+4,1.25,true);P('you','n',m,b+2,1.1);
    g.setTransform(1,0,0,1,0,0);
  };return [c,wall];
}
// 3D 版：合照由 OFF.title 拍，這裡只排對白框
function poster3(){$('#plq').hidden=true;const e=$('#say'),b=innerHeight-$('#tt').offsetHeight;e.hidden=false;const h=e.offsetHeight;e.hidden=b<h+150;e.style.top=Math.round(Math.min(b*.05,40)+8)+'px';}
const CHN=[['第一章','咖啡有點酸'],['第二章','我在國外都這樣做'],['第三章','選邊站'],['第四章','爸，你根本不懂'],['第五章','那我們現在，要捧誰？'],['最終章','最後一堂課']];
const SAYS=[['man','把這裡當自己家。碗自己洗。'],['gao','夫人說得好！臣這就去洗！'],['viv','很棒耶。我剛剛也是這樣想的。'],['yi','誰在拍？我這邊不上相，重來。'],['bo','大家笑得很好。……今天是什麼日子？']];
// 結局收集：名字、頭像。看過的存在這台裝置
const ENDS={all:[
  [['照妖鏡','viv','a'],['青出於藍','viv','h'],['雞毛初長','gao','s'],['人情債','jiang','n'],['背鍋俠','you','d'],['苟活','jiang','n']],
  [['抽屜管理員','man','h'],['對號入座','qiu','s'],['共犯','yi','n'],['薪情慘淡','pao','o'],['白紙一張','ye','h']],
  [['膠帶上的人','qiu','s'],['雙面膠','viv','h'],['收信人','man','d'],['夫人的人','man','h'],['策略長的人','yi','s'],['兩邊都不是人','ye','h']],
  [['作者','wei','d'],['熱搜第一','viv','h'],['絕版','yi','d'],['此處停頓','bo','h'],['第八十七頁','yi','n'],['下一位作者','bo','h']],
  [['人人都有把柄','ye','h'],['我姓高','gao','n'],['郭安','guo','h'],['借過','you','d'],['謝謝你，小郭','man','h'],['換了一張椅子','guo','s']],
  [['體面收場','man','h'],['全部播出','ye','d'],['一起下班','du','h'],['一個人下班','you','n'],['我不會，請教我','yi','n'],['還差一顆','yi','d'],['你也變了','you','s']]],
  get(){try{const a=JSON.parse(localStorage.jj_end||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}},
  n(ch){const a=this.get();return this.all[ch-1].filter(e=>a.includes(ch+e[0])).length;},
  sum(){return this.all.reduce((s,_,i)=>s+this.n(i+1),0);},
  mark(p){const n=p.querySelector('.endt h2').textContent,a=this.get(),nw=!a.includes(G.ch+n);if(nw){a.push(G.ch+n);try{localStorage.jj_end=JSON.stringify(a);}catch(e){}}
    const b=document.createElement('p');b.className='got';b.textContent=`${nw?'新結局！':'這個看過了。'}本章已收集 ${this.n(G.ch)}／${this.all[G.ch-1].length}`;p.querySelector('.endt h2').after(b);STEP(3,G.ch);SHARE.add(p);
    if(window.PZ&&PZ.on()){const N=this.all[G.ch-1].map(e=>e[0]),i=N.indexOf(n);if(i>=0){const c=document.createElement('button');c.className='big b2 shr';c.textContent='看大家走到哪個結局';c.onclick=()=>PZ.end(G.ch,i,N,N.map((x,j)=>a.includes(G.ch+x)?j:-1));(p.querySelector('.shr')||b).after(c);}}}
};
function chapters(sv,go){
  const a=ENDS.get(),p=UI.open(`<div class="chh"><h2>章節與結局</h2><button class="big b2" id="x">關閉</button></div><p>每一章都能直接玩。照順序玩，後面的人會記得你做過的事。</p>${CHN.map(([k,n],i)=>`<section class="chp"><div><b>${k}　${n}</b><span>結局 ${ENDS.n(i+1)}／${ENDS.all[i].length}</span><button class="big" data-ch="${i+1}" aria-label="玩${k}">${i?'開始':'從頭玩'}</button></div><ul>${ENDS.all[i].map(e=>a.includes(i+1+e[0])?`<li class="on"><img src="${ART.face(e[1],e[2])}" alt="">${e[0]}</li>`:'<li>？？？</li>').join('')}</ul></section>`).join('')}`);
  p.querySelector('#x').onclick=UI.shut;
  p.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const n=+b.dataset.ch,run=()=>{UI.shut();go(n);};if(!sv)return run();
    const q=UI.open(`<h2>要放棄目前的進度嗎？</h2><p>你正在玩${CHN[sv.ch-1][0]}「${CHN[sv.ch-1][1]}」。開始${CHN[n-1][0]}，這份進度會被蓋掉。收集到的結局會留著。</p><div class="row"><button class="big" id="k">留著進度</button><button class="big b2" id="y">蓋掉，開始${CHN[n-1][0]}</button></div>`);
    q.querySelector('#k').onclick=()=>chapters(sv,go);q.querySelector('#y').onclick=run;});
}
// 中途離開的人回來時，提醒他停在哪裡
const HOOK=['','夫人還在茶水間等你，咖啡越來越酸。','兩位特助正在吵，誰才是一人之下。','四道令箭壓在你桌上，有幾道是假的。','證據到手了，該驗令箭了。','話要怎麼傳，還等你決定。','客戶快到了。','會議室坐滿了，只缺你。','夫人要開口了。','下班時間到了，有人還沒走。','薪資單印好了，你最好坐著看。'];
function title(){
  const t=$('#title'),sv=SAVE.get();t.hidden=false;UI.hud(false);UI.goal('');
  const on=sv&&(sv.ph||sv.ch>1);
  t.innerHTML=`<div id="plq">在這裡，都是一家人。</div><div id="say" aria-hidden="true"><b></b><span></span></div><div id="tt"><div><h1>幸福企業</h1><p>${on?`${CHN[sv.ch-1][0]}「${CHN[sv.ch-1][1]}」，${sv.ch===1&&HOOK[sv.ph]||'你的位子還留著。'}`:'誠徵家人。不看學歷，不看經驗，進門先笑。'}</p></div><div class="row"><div class="vw" role="group" aria-label="選擇畫面"><button data-v="3d" aria-pressed="${VIEW.now==='3d'}"${VIEW.can?'':' disabled'}>3D 版<small>${VIEW.can?(VIEW.fail?'剛才載入失敗，可再試':'立體辦公室'):'這台裝置不支援'}</small></button><button data-v="2d" aria-pressed="${VIEW.now==='2d'}">像素版<small>復古點陣</small></button></div><button class="big go" id="${on?'go2':'go'}">${on?'繼續上班':'進去面試'}</button><button class="big ln2" id="bQz">先考職場聽力（1 分鐘）</button><button class="big ln2" id="bCh">章節與結局　${ENDS.sum()}／36</button>${window.PZ&&PZ.on()?'<button class="big ln2" id="bBox">匿名意見箱</button>':''}<a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div><p class="foot">免費玩到結局，全劇六章，每章約 15 分鐘，進度自動儲存。點畫面走路，點人物說話，也可以用方向鍵或搖桿。人物與公司純屬虛構。</p></div>`;
  const D3=OFF.is3d,[c,draw]=D3?[null,poster3]:poster();if(D3)OFF.title(true);else t.prepend(c);draw();const rs=()=>{if(!t.hidden)draw();};addEventListener('resize',rs);
  let gone;const start=g=>{if(gone)return;gone=1;SND.init();const b=$('#go2')||$('#go');b.disabled=true;b.textContent='辦公室開門中……';const nw=g.ch===1&&!g.ph&&!g.name;if(nw)STEP(4,6);(nw?HIRE.open():Promise.resolve()).then(async h=>{if(h){g.d.iv=h.iv;h.wait();}await OFF.readyP;removeEventListener('resize',rs);G=g;t.hidden=true;h?.off();if(D3){OFF.title(false);if(nw)await OFF.intro(1);}run();});}; // 場景還沒建好就開演會卡住，先等
  if($('#go'))$('#go').onclick=()=>start(fresh());if($('#go2'))$('#go2').onclick=()=>start({...fresh(),...sv});
  t.querySelectorAll('.vw button').forEach(b=>b.onclick=()=>{if(gone||b.dataset.v===VIEW.now)return;gone=1;t.querySelectorAll('.vw button').forEach(x=>x.setAttribute('aria-pressed',x===b));const g=$('#go2')||$('#go');g.disabled=true;g.textContent='換畫面中……';VIEW.set(b.dataset.v);}); // 進度兩版共用
  $('#bCh').onclick=()=>chapters(on?sv:null,n=>start([fresh,fresh2,fresh3,fresh4,fresh5,fresh6][n-1]()));
  if($('#bBox'))$('#bBox').onclick=()=>PZ.box();
  $('#bQz').onclick=()=>{SND.init();QUIZ.open();};if(QUIZ.want()&&!QUIZ.did){QUIZ.did=1;QUIZ.open();}
  // 合照上的人輪流說一句
  const say=$('#say');let i=0;const talk=()=>{if(!say.isConnected||t.hidden)return clearInterval(tm);const [id,x]=SAYS[i++%SAYS.length];say.children[0].textContent=CAST[id].name;say.children[1].textContent=x;say.classList.remove('in');void say.offsetWidth;say.classList.add('in');if(D3)OFF.tick(id,2.2);};
  const tm=setInterval(talk,3600);talk();
}
async function run(){
  UI.hud(true);const st=e=>window.GSTAT&&GSTAT(e);st('start');
  for(;;){const L=G.ch===6?PH6:G.ch===5?PH5:G.ch===4?PH4:G.ch===3?PH3:G.ch===2?PH2:PH;CAST.jiang.role=G.ch>2?'外包廠商':'總務部';CAST.you.name=G.name&&G.name!=='新來的'?G.name:'你';let r;
    while(G.ph<L.length){ // first／clear 只計第一章，和舊資料才能比較
      if(G.ch===1){if(G.ph>=6)st('first');if(G.ph===L.length-1){st('clear');CARRY.put();}}
      if(G.ch===2&&G.ph===L.length-1)CARRY2.put();if(G.ch===3&&G.ph===L.length-1)CARRY3.put();if(G.ch===4&&G.ph===L.length-1)CARRY4.put();if(G.ch===5&&G.ph===L.length-1)CARRY5.put();
      G.ch===1?STEP(1,G.ph):G.ph||STEP(2,G.ch);SAVE.put();r=await L[G.ph]();await crackCheck();G.ph++;}
    SAVE.del();if(r!=='next')break;G=[fresh2,fresh3,fresh4,fresh5,fresh6][G.ch-1]();UI.stats();}
  SND.mood('lobby');MUS.lock='';MUS.base='lobby';title();}
OFF.boot();title();
