/* ── v21：開場面試（三題，3D 與像素共用）。場景在背景載入，答案記在 G.d.iv，之後會被拿出來用 ── */
const HIRE=(()=>{
  // [誰, 問題, 變臉前表情, [[選項, 變臉表情, 反應, 履歷評語]…]]
  const Q=[
    ['ye','請坐！把這裡當自己家。對了，家裡有人在等你吃晚飯嗎？',[
      ['有，我媽媽','好可惜。沒關係，我們會請她慢慢習慣。','缺點：有人在等他'],
      ['我自己住，媽媽會送便當來','太好了！那你沒回家，就沒有人會發現了。','優點：失蹤不易察覺'],
      ['這跟工作有關嗎？','沒有呀。我只是想知道，要先跟誰道歉。','缺點：會問問題']]],
    ['gao','這杯水，是甜的。你喝喝看，再回答本席。',[
      ['「很甜。」','很好。那是洗毛筆的水。','優點：味覺服從'],
      ['「沒有味道。」','你的舌頭，沒有團隊精神。','缺點：舌頭不合群'],
      ['「您先請。」','……本席不渴。','優點：懂得禮讓長官']]],
    ['viv','最後一題，放輕鬆。你覺得自己是個單純的人嗎？',[
      ['是，我很單純','太好了！單純的人簽名，都不看日期的。','優點：好用'],
      ['看跟誰在一起','好會講喔。那我以後說你壞話，就不用先內疚了。','缺點：有腦'],
      ['為什麼問這個？','上一位也這樣問。他現在在家裡，很單純。','缺點：跟上一位很像']]]];
  const zz=ms=>new Promise(r=>setTimeout(r,ms)),img=(id,f)=>ART.face(id,f);
  let box;
  async function type(me,t,id){const el=me.querySelector('.qt'),cs=[...t];let sk=0;const f=()=>{sk=1;};me.addEventListener('pointerdown',f);el.textContent='';for(let i=0;i<cs.length&&!sk&&box===me;i++){el.textContent+=cs[i];if(i%3===1)SND.blip(id);await zz(28);}el.textContent=t;me.removeEventListener('pointerdown',f);}
  // 回傳三個答案；中途跳過，沒答的就是 undefined
  function open(){return new Promise(done=>{
    const me=box=document.createElement('div'),iv=[];box.id='quiz';box.className='hire';box.setAttribute('role','dialog');box.setAttribute('aria-label','面試');
    for(const k of ['keydown','keyup'])box.addEventListener(k,e=>e.stopPropagation());document.body.append(box);for(const q of Q)for(const f of 'hj')new Image().src=img(q[0],f);
    const end=()=>{if(box!==me)return;box=null;done({iv,off:()=>me.remove(),wait:()=>{me.classList.remove('cold');me.innerHTML='<div class="qz hw"><h2>電梯上樓中……</h2><p class="qi">請保持微笑，裡面有鏡頭。</p></div>';}});};
    (async()=>{
      for(let n=0;n<Q.length;n++){const [id,say,op]=Q[n];
        me.innerHTML=`<div class="qz"><p class="qh"><b>幸福企業　面試</b><span>${Q.map((_,i)=>`<i class="${i<n?'y':i===n?'c':''}"></i>`).join('')}<button data-a="skip" aria-label="跳過面試">跳過</button></span></p><div class="qs"><div class="qp" style="background:${FACEBG[id]}"><img src="${img(id,'h')}" alt=""></div><div><p class="qn">${CAST[id].name}<small>${CAST[id].role}</small></p><p class="qt" aria-live="polite"></p></div></div><div class="qo">${op.map((o,i)=>`<button data-i="${i}" disabled><em>${'ABC'[i]}</em><span>${o[0]}</span></button>`).join('')}</div><div class="row"><button class="big" id="qx" hidden>${n<2?'下一題':'聽結果'}</button></div></div>`;
        me.scrollTop=0;me.querySelector('[data-a=skip]').onclick=()=>{STEP(4,16);end();};const bs=[...me.querySelectorAll('.qo button')],im=me.querySelector('.qp img');
        await type(me,`「${say}」`,id);if(box!==me)return;bs.forEach(b=>b.disabled=false);
        const a=await new Promise(r=>bs.forEach(b=>b.onclick=()=>r(+b.dataset.i))),o=op[a];iv[n]=a;bs.forEach((b,i)=>{b.disabled=true;b.classList.add(i===a?'p':'z');});
        SND.cut(2);SND.fx('cold');await zz(240);if(box!==me)return;me.classList.add('cold');im.src=img(id,'j');im.parentNode.classList.add('in');
        await type(me,`「${o[1]}」`,id);if(box!==me)return;
        const s=document.createElement('strong');s.className='qm '+(o[2][0]==='優'?'y':'n');s.textContent=o[2];me.querySelector('.qs').append(s);SND.fx('stamp');
        const x=me.querySelector('#qx');x.hidden=false;x.focus({preventScroll:true});x.scrollIntoView({block:'nearest'});await new Promise(r=>x.onclick=r);if(box!==me)return;SND.tick();me.classList.remove('cold');}
      me.innerHTML=`<div class="qz"><p class="qh"><b>錄取通知書</b><span>幸福企業</span></p><strong class="qm y ok">錄取</strong><dl class="of"><dt>職稱</dt><dd>家人</dd><dt>月薪</dt><dd>42,000 元<sup>＊</sup></dd><dt>到職日</dt><dd>現在</dd><dt>面試評語</dt><dd><ul>${Q.map((q,n)=>`<li>${q[2][iv[n]][2]}</li>`).join('')}</ul></dd></dl><p class="fn">＊ 詳見合約第九條。合約第九條，請洽人資。人資，請洽合約。</p><div class="row"><button class="big go" id="qx">第一天報到</button></div></div>`;
      me.scrollTop=0;SND.fx('stamp');STEP(4,7);const x=me.querySelector('#qx');x.focus({preventScroll:true});x.onclick=()=>{SND.tick();end();};
    })();});}
  return{open,Q};
})();
