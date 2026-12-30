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
    // 人物：後排老闆、前排特助與你
    const P=(id,f,x,y,s=1,fl)=>{const im=ART.portrait(id,f);g.save();g.translate(Math.round(x),Math.round(y));if(fl)g.scale(-1,1);g.drawImage(im,-20*s,-40*s,40*s,40*s);g.restore();};
    if(b<100)g.fillStyle='#d8322a',g.fillRect(0,0,w,b-24);const u=Math.min(46,w/5.3);
    P('man','h',m-u*1.15,b-24);P('bo','h',m,b-28);P('yi','h',m+u*1.15,b-24);
    R(0,b-24,w,24,'#7a3b2a');R(0,b-24,w,2,'#a85a42');
    P('gao','h',m-u*1.55,b+4,1.25);P('viv','h',m+u*1.55,b+4,1.25,true);P('you','n',m,b+2,1.1);
    g.setTransform(1,0,0,1,0,0);
  };return [c,wall];
}
function title(){
  const t=$('#title'),sv=SAVE.get();t.hidden=false;UI.hud(false);UI.goal('');
  t.innerHTML=`<div id="plq">在這裡，都是一家人。</div><div id="tt"><div><h1>幸福企業</h1><p>恭喜錄取。大家都很期待認識你。</p></div><div class="row">${sv&&(sv.ph||sv.ch>1)?'<button class="big" id="go2">繼續上班</button><button class="big b2" style="outline:2px solid #fff" id="go">重新報到</button>':'<button class="big" id="go">第一天報到</button>'}<button class="big b2" style="outline:2px solid #fff" id="c2">第二章</button><button class="big b2" style="outline:2px solid #fff" id="c3">第三章</button><button class="big b2" style="outline:2px solid #fff" id="c4">第四章</button><button class="big b2" style="outline:2px solid #fff" id="c5">第五章</button><button class="big b2" style="outline:2px solid #fff" id="c6">最終章</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div><p class="foot">全劇六章，每章約 15 分鐘，進度自動儲存。後面的章節，會記得你前面做過的事。點畫面就會走過去，點人物可以說話；也可以用方向鍵或搖桿。人物與公司純屬虛構。</p></div>`;
  const [c,draw]=poster();t.prepend(c);draw();const rs=()=>{if(!t.hidden)draw();};addEventListener('resize',rs);
  const start=g=>{removeEventListener('resize',rs);SND.init();G=g;t.hidden=true;run();};
  $('#go').onclick=()=>start(fresh());$('#c2').onclick=()=>start(fresh2());$('#c3').onclick=()=>start(fresh3());$('#c4').onclick=()=>start(fresh4());$('#c5').onclick=()=>start(fresh5());$('#c6').onclick=()=>start(fresh6());if($('#go2'))$('#go2').onclick=()=>start({...fresh(),...sv});
}
async function run(){
  UI.hud(true);const st=e=>window.GSTAT&&GSTAT(e);st('start');
  for(;;){const L=G.ch===6?PH6:G.ch===5?PH5:G.ch===4?PH4:G.ch===3?PH3:G.ch===2?PH2:PH;CAST.jiang.role=G.ch>2?'外包廠商':'總務部';CAST.you.name=G.name&&G.name!=='新來的'?G.name:'你';let r;
    while(G.ph<L.length){ // first／clear 只計第一章，和舊資料才能比較
      if(G.ch===1){if(G.ph>=6)st('first');if(G.ph===L.length-1){st('clear');CARRY.put();}}
      if(G.ch===2&&G.ph===L.length-1)CARRY2.put();if(G.ch===3&&G.ph===L.length-1)CARRY3.put();if(G.ch===4&&G.ph===L.length-1)CARRY4.put();if(G.ch===5&&G.ph===L.length-1)CARRY5.put();
      SAVE.put();r=await L[G.ph]();await crackCheck();G.ph++;}
    SAVE.del();if(r!=='next')break;G=[fresh2,fresh3,fresh4,fresh5,fresh6][G.ch-1]();UI.stats();}
  title();}
OFF.boot();title();
