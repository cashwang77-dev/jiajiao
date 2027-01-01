/* 職場聽力測驗：五題，一分鐘。標題按鈕或網址加 ?quiz 進入，不用等 3D 載入，也不動遊戲進度。
   每題：[誰, 場面話, 真正的意思, 天真的錯答案, 想太多的錯答案, 變臉後接的那句] */
const QUIZ=(()=>{
  const Q=[
    ['man','大家都是自願留下來的。','誰敢先走，就走走看','這裡的人真的很愛工作','她打算發加班費','門又沒有鎖。只是誰先走，他的背影我會記得很清楚。'],
    ['viv','你要不要先去吃飯？','東西還沒交，你還想吃飯','她怕你餓壞了','她想吃你的便當','真羨慕你，還吃得下。我欠人家東西的時候，連水都不敢喝。'],
    ['yi','你的想法很有意思。','這個想法到此為止','她想升你當主管','她要拿去當自己的想法','有意思，沒意義。下一位。'],
    ['gao','我對事不對人。','他要罵的就是你這個人','他會先把事情查清楚','他兩個都不打算罵','事情，本席還沒看。人，本席看很久了。'],
    ['man','都是一家人，有話直說。','誰說了，誰就不是家人','她真的想聽','她要你去說別人','說得真好。來，把他的椅子搬走，他喜歡站著說。'],
    ['bo','年輕人，不要太計較。','接下來要少給你錢','人生很長，慢慢來','他想把計算機借走','計較傷身體。這四百二，我替你計較掉了。'],
    ['viv','沒關係，我來處理。','功勞她的，麻煩你的','她要幫你收尾','她要去幫你求情','處理好了。我跟老闆說，是你弄的。'],
    ['yi','這次，給你一個機會。','一個沒人敢接的爛攤子','你終於被看見了','她會在旁邊教你','上一個人也很珍惜。他的東西還在抽屜裡，你可以直接用。'],
    ['ye','結果我們會再通知你喔！','不會有人通知你','最慢這個禮拜就有消息','要等主管開完會','已經通知囉，就是剛剛那一句。'],
    ['gao','這是夫人的意思。','夫人根本不知道這件事','夫人親口交代的','夫人不好意思自己講','夫人還不知道她有這個意思。本席先替她有。'],
    ['bo','我尊重你的選擇。','選完了，照他的做','你可以自己決定','他已經忘記有哪些選項','選得很好。那我們就照原來的辦。'],
    ['man','談薪水，多傷感情。','錢沒有，感情有','她怕你誤會她小氣','她打算私下再給你','感情你儘管拿，要多少有多少。拿的時候記得簽收。'],
    ['viv','你等一下有空嗎？','你從現在開始沒空了','她想約你喝咖啡','她的電腦又當機了','沒有也沒關係，你的行事曆我幫你清好了。你請的那天假，也一起清了。'],
    ['yi','我們很重視年輕人的聲音。','誰抱怨，都會被記下來','歡迎你多提意見','公司要辦卡拉OK','所以茶水間裝了收音。昨天三點十分那聲嘆氣，是你吧？'],
    ['ye','離職面談很保密，放心講。','講完全公司都會知道','真的只有她聽得到','她根本不會記','我嘴巴很緊的，從來不用說的。我都用群組傳。'],
    ['gao','本席只是給你一個建議。','這是命令，出事算你的','聽不聽都可以','他想聽你的看法','不採納也行。不採納的表格在人事室，上面印著「離職申請」。'],
  ];
  const G5=[
    ['公司最喜歡的人','man','s','每一句你都信了。這樣的孩子，我要十個。'],
    ['剛報到的新人','ye','h','你人真好。好到我有一點不忍心，只有一點。'],
    ['試用期第三個月','viv','j','開始聽得懂了呢。沒關係，還來得及裝作聽不懂。'],
    ['茶水間常客','gao','s','聽懂一半的人，本席最放心。剩下那一半，本席會幫你解釋。'],
    ['資深受害者','yi','s','聽得懂，還沒走。我很好奇，你在等什麼？'],
    ['你就是主管吧','man','j','一題都沒錯。這種話，你平常自己也在說吧？'],
  ];
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},zz=ms=>new Promise(r=>setTimeout(r,ms)),
    img=(id,f)=>ART.face(id,f),gs=e=>window.GSTAT&&GSTAT(e);
  let box,left=[],busy=0;
  // 連考幾次都先出沒看過的題目；同一份考卷盡量不同人
  const draw=()=>{if(left.length<5)left=mix(Q);const o=[];for(const q of [...left]){if(o.length<5&&o.filter(x=>x[0]===q[0]).length<1)o.push(q);}for(const q of left)if(o.length<5&&!o.includes(q))o.push(q);left=left.filter(q=>!o.includes(q));return mix(o);};
  async function type(el,t,id){el.textContent='';const cs=[...t];let skip=0;const f=()=>{skip=1;};box.addEventListener('pointerdown',f);for(let i=0;i<cs.length&&!skip;i++){el.textContent+=cs[i];if(i%3===1)SND.blip(id);await zz(30);}el.textContent=t;box?.removeEventListener('pointerdown',f);}
  const close=()=>{box?.remove();box=null;busy=0;};
  function open(){if(busy)return;busy=1;box=document.createElement('div');box.id='quiz';box.setAttribute('role','dialog');box.setAttribute('aria-label','職場聽力測驗');
    for(const k of ['keydown','keyup'])box.addEventListener(k,e=>e.stopPropagation());document.body.append(box);for(const r of Q)for(const f of 'hjs')new Image().src=img(r[0],f);
    box.innerHTML=`<div class="qz"><p class="qh"><b>幸福企業　新進同仁</b><span>共 5 題</span></p><h2>職場聽力測驗</h2><p class="qi">他們說的每個字你都聽得懂。<br>請選出<b>真正的意思</b>。</p><div class="qf">${['man','yi','bo','gao','viv'].map(i=>`<img src="${img(i,'h')}" alt="${CAST[i].name}" style="background:${FACEBG[i]}">`).join('')}</div><div class="row"><button class="big" data-a="go">開始作答</button><button class="big b2" data-a="x">回標題</button></div></div>`;
    box.querySelector('[data-a=go]').focus({preventScroll:true});box.onclick=e=>{const a=e.target.dataset?.a;if(a==='x')close();if(a==='go'){SND.init();gs('a4-4');play();}};}
  async function play(){
    const qs=draw();let ok=0;const log=[];
    for(let n=0;n<5;n++){const [id,say,yes,no1,no2,turn]=qs[n],me=box,op=mix([yes,no1,no2]);
      box.innerHTML=`<div class="qz"><p class="qh"><b>第 ${n+1} 題</b><span>${qs.map((_,i)=>`<i class="${i<n?(log[i].ok?'y':'n'):i===n?'c':''}"></i>`).join('')}</span></p><div class="qs"><div class="qp" style="background:${FACEBG[id]}"><img src="${img(id,'h')}" alt=""></div><div><p class="qn">${CAST[id].name}<small>${CAST[id].role}</small></p><p class="qt" aria-live="polite"></p></div></div><p class="qq">這句話的意思是：</p><div class="qo">${op.map((t,i)=>`<button data-i="${i}" disabled><em>${'ABC'[i]}</em><span>${t}</span></button>`).join('')}</div><div class="row"><button class="big" id="qx" hidden>${n<4?'下一題':'看成績'}</button></div></div>`;
      box.scrollTop=0;const el=box.querySelector('.qt'),bs=[...box.querySelectorAll('.qo button')],im=box.querySelector('.qp img');
      await type(el,`「${say}」`,id);if(box!==me)return;bs.forEach(b=>b.disabled=false);
      const pick=await new Promise(r=>bs.forEach(b=>b.onclick=()=>r(+b.dataset.i)));const hit=op[pick]===yes;ok+=hit;log.push({id,say,yes,ok:hit});
      bs.forEach((b,i)=>{b.disabled=true;b.classList.add(op[i]===yes?'y':i===pick?'n':'z');});
      SND.cut(2.4);SND.fx('cold');await zz(260);if(box!==me)return;
      box.classList.add('cold');im.src=img(id,'j');im.parentNode.classList.add('in');const st=document.createElement('strong');st.className='qm '+(hit?'y':'n');st.textContent=hit?'聽懂了':'太善良';box.querySelector('.qs').append(st);SND.fx('stamp');
      await type(el,`「${turn}」`,id);if(box!==me)return;
      const x=box.querySelector('#qx');x.hidden=false;x.focus({preventScroll:true});x.scrollIntoView({block:'nearest'});await new Promise(r=>x.onclick=r);SND.tick();box.classList.remove('cold');}
    gs('a4-14');gs('a5-'+ok);result(ok,log);}
  function result(ok,log){const [t,id,f,c]=G5[ok];SND.fx(ok>2?'stamp':'sad');
    box.innerHTML=`<div class="qz"><p class="qh"><b>成績單</b><span>職場聽力測驗</span></p><div class="qr"><div class="qp in" style="background:${FACEBG[id]}"><img src="${img(id,f)}" alt="${CAST[id].name}"></div><div><p class="qg">${ok*20}<small>分</small></p><h2>${t}</h2></div></div><p class="qc"><b>${CAST[id].name}評語</b>${c}</p><ul class="ql">${log.map(l=>`<li class="${l.ok?'y':'n'}"><span>${l.say}</span><b>${l.yes}</b></li>`).join('')}</ul><div class="row"><button class="big go" data-a="job">去這間公司上班</button><button class="big b2" data-a="s">存成績單給同事看</button><button class="big b2" data-a="re">再考五題</button><button class="big b2" data-a="x">回標題</button></div></div>`;box.scrollTop=0;
    box.onclick=e=>{const a=e.target.dataset?.a;if(a==='x')close();if(a==='re')play();if(a==='s')share(ok,log);if(a==='job'){gs('a4-5');close();($('#go2')||$('#go'))?.click();}};}
  const im=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
  async function card(ok,log){const [t,id,f,cm]=G5[ok],W=1080,H=1350,c=document.createElement('canvas'),g=c.getContext('2d'),F='"Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';c.width=W;c.height=H;
    const tx=(s,x,y,w,sz,col,mw)=>{g.font=`${w} ${sz}px ${F}`;g.fillStyle=col;g.fillText(s,x,y,mw);};
    g.fillStyle='#d8322a';g.fillRect(0,0,W,H);g.fillStyle='#cb2a23';for(let x=0;x<W;x+=96)g.fillRect(x,0,48,H);
    g.fillStyle='rgba(28,20,32,.35)';g.fillRect(74,74,W-120,H-190);g.fillStyle='#fffdf6';g.fillRect(60,60,W-120,H-190);
    tx('職場聽力測驗',110,150,900,58,'#1c1420');tx('成績單',110,200,700,32,'#5b4e62');
    g.fillStyle=FACEBG[id];g.fillRect(W-370,104,260,260);const p=await im(img(id,f));if(p){g.imageSmoothingEnabled=p.naturalWidth>100;g.drawImage(p,W-370,104,260,260);}
    tx(String(ok*20),104,350,900,150,'#c9251f');const sw=g.measureText(String(ok*20)).width;tx('分',116+sw,346,900,46,'#1c1420');
    tx(t,110,440,900,62,'#1c1420',860);g.strokeStyle='#1c1420';g.lineWidth=5;g.beginPath();g.moveTo(110,474);g.lineTo(W-110,474);g.stroke();
    let y=532;for(const l of log){tx((l.ok?'○':'✕'),110,y+22,900,44,l.ok?'#176b56':'#c9251f');tx(`「${l.say}」`,166,y,500,29,'#5b4e62',800);tx(l.yes,180,y+44,900,36,'#1c1420',790);y+=106;}
    g.fillStyle='#f1ebdf';g.fillRect(110,y-26,W-220,118);tx(`${CAST[id].name}評語`,134,y+14,800,26,'#7d1f45');
    g.font=`600 28px ${F}`;const ls=[''];for(const ch of cm){if(g.measureText(ls.at(-1)+ch).width>W-270&&!'，。、！？'.includes(ch))ls.push('');ls[ls.length-1]+=ch;}ls.slice(0,2).forEach((s,i)=>tx(s,134,y+(ls.length>1?46:54)+i*34,600,28,'#1c1420'));
    g.textAlign='center';tx('你聽得懂幾句？一分鐘考完',W/2,H-72,800,38,'#fff');tx('cashwang77-dev.github.io/jiajiao/quiz',W/2,H-28,600,30,'#fff');return c;}
  const url='https://cashwang77-dev.github.io/jiajiao/quiz/?from=share';
  async function share(ok,log){const c=await card(ok,log),b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],'職場聽力測驗成績單.png',{type:'image/png'}),u=URL.createObjectURL(b),can=!!navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches;SND.fx('print');
    const d=document.createElement('dialog');d.id='shr';d.innerHTML=`<div><h2>成績單印好了</h2><img src="${u}" alt="職場聽力測驗成績單，${ok*20} 分，${G5[ok][0]}"><p role="status">傳給同事之前，先確認群組裡沒有主管。</p><div class="row">${can?'<button class="big" data-a="s">分享</button>':''}<a class="big${can?' b2':''}" download="${f.name}" href="${u}">存圖片</a><button class="big b2" data-a="c">複製測驗連結</button><button class="big b2" data-a="x">關閉</button></div></div>`;
    document.body.append(d);d.addEventListener('keydown',e=>e.stopPropagation());d.onclose=()=>{d.remove();URL.revokeObjectURL(u);};const m=d.querySelector('[role=status]');
    d.onclick=async e=>{e.stopPropagation();const a=e.target.dataset?.a;if(a==='x'||e.target===d)d.close();if(a==='c'){try{await navigator.clipboard.writeText(url);m.textContent='連結複製好了。';}catch(x){m.textContent=url;}}if(a==='s')navigator.share({files:[f],text:`職場聽力測驗，我考 ${ok*20} 分：${G5[ok][0]}。`,url}).catch(()=>{});};
    d.showModal();}
  return{open,close,card,Q,G5,want:()=>/[?&]quiz\b/.test(location.search)};
})();
