/* 第一章：咖啡有點酸（劇本＋流程）。改台詞改這個檔就好 */
const EV={
  gate:['門禁紀錄','策略長今天 10:52 才刷卡進公司'],
  po:['抹茶請購單','上週五就送件。Vivian 簽名，廠商聯絡人也姓白'],
  vin:['白醋空瓶','字條寫著：「已親自除垢。博文」'],
  page:['冊子殘頁','「夫人：咖啡有點酸。（解讀：震怒。建議：撤機。）」'],
  wei:['魏叔的情報','大老闆昨晚在茶水間實踐第七章「親手勞動」'],
  yi:['若頤的證詞','抹茶不是她的主意，撤椅子才是']
};
const ORD=[
  {k:'A',by:'高正宇',id:'gao',t:'夫人震怒，咖啡機立即撤除。',pure:90,why:'夫人只說了「有點酸」。震怒是高特助自己代墊的。'},
  {k:'B',by:'Vivian',id:'viv',t:'策略長決定：全公司改喝抹茶，每人月扣 300 元，視同自願。',pure:100,why:'策略長當時還在睡，廠商倒是上週就醒了。'},
  {k:'C',by:'高正宇',id:'gao',t:'喝抹茶須填三聯單，經特助室核准。口渴請提前三天。',pure:100,why:'沒有任何老闆知道。高特助只是想讓人排隊求他。'},
  {k:'D',by:'便利貼，沒有署名',id:null,t:'茶水間椅子全部撤掉。坐著的人不會思考。',pure:0,why:'最離譜的這道是真的。若頤昨晚親筆寫的，坐著寫的。'}
];
const say=UI.say,nar=(t)=>UI.say(null,t);
const C={};for(const id in CAST)C[id]=(t,f)=>UI.say(id,t,f);
const {man,yi,bo,gao,viv,jiang,qiu,ye,wei,fang,you,pao,ai,zhe,du}=C;
const NM={mo:'士氣',bo:'爸爸信任',ma:'媽媽信任',yi:'女兒信任',sa:'理智'};
function st(ch){for(const k in ch){G.s[k]=Math.max(0,Math.min(100,G.s[k]+ch[k]));UI.float(`${NM[k]} ${ch[k]>0?'+':'−'}${Math.abs(ch[k])}`,ch[k]<0?'neg':'');}if(Object.values(ch).some(v=>v<0))SND.hit();UI.stats(ch);}
function got(k){if(G.ev.includes(k))return;G.ev.push(k);SND.get();UI.float('收進收藏冊：'+EV[k][0],'got');UI.stats();}
async function scene(t,sub,cast,at){UI.close();UI.goal('');OFF.free(false);OFF.mark([]);await UI.fade(true,`<div>${t}<small>${sub||''}</small></div>`);OFF.cast(cast);if(at)OFF.look(...at,0);await UI.fade(false);}
// 自由走動直到和指定對象互動
function roam(goal,ids,main=true){UI.close();UI.goal(goal);OFF.mark(ids,main);OFF.free(true);return new Promise(r=>{UI.onAct=async id=>{UI.onAct=null;OFF.free(false);r(id);};});}
async function until(goal,id,bark){for(;;){const n=await roam(goal,[id]);if(n===id){UI.goal('');OFF.mark([]);return;}await chat(n,bark);}}
/* 閒聊 */
const BARK={
  gao:['「此處是給有前途的人站的。你站遠一點，前途會怕。」'],viv:['「你好努力喔。我以前養過一隻倉鼠，牠到死都以為自己有在前進。」'],
  jiang:['「那張沙發禁止坐臥，一張十二萬。你坐壞它，要賠四個月的自己。」','「上任助理走那天，我幫他搬箱子。箱子是空的，他說能拿的早就被罵光了。」'],
  qiu:['「你剛才這句問候，換算時薪，公司付了一塊四。下次想好再開口。」','「去年道歉禮盒四十二萬，員工加薪零元。你自己看，誰比較值得道歉。」'],
  ye:['「離職單我印好了，日期也幫你填了。用鉛筆，我很有彈性。」','「員工滿意度百分之百喔。不滿意的，都已經不是員工了。」'],
  wei:['「書腰寫著『感動百萬家庭』。作者自己家，不在統計範圍。」'],
  pao:['「客戶問我們憑什麼教禮貌。我請他跟我老闆聊五分鐘，他當場簽約，說這門課太急了。」','「我上個月賣出三百堂『尊重』。公司自己一堂都沒買，嫌貴。」'],
  ai:['「夫人說，海報上的家庭要看起來幸福。我問能不能用他們的全家福，她說：找演員。」','「母女各改十七版，最後選了第一版，然後問我為什麼拖這麼久。」'],
  zhe:['「夫人的密碼是女兒生日。她輸錯三次，帳號鎖了，叫我來修系統。」','「策略長要我寫一個 AI 替她開會。我寫好了，它只會說 vision。三週了，沒人發現。」'],
  du:['「微笑，露八顆牙。剩下的，半夜拿來磨。」','「鞠躬十五度是問候，三十度是道歉。想在這裡領到年終，要會前滾翻。」'],
  yi:['「在看書架？那些是擺飾。跟你一樣，差別是它們有人挑過。」'],man:['「背挺直。你的薪水已經很低了，人就不要再矮下去。」'],bo:['「你來修影印機？什麼，你在這裡上班？喔……那你辛苦了。」'],fang:['「我花四千八來學做人。看完這一家，我決定先回去對我太太好一點。」'],
  ex:['「噓，我在假裝工作。公司也在假裝有付我薪水，很公平。」','「新來的？先別告訴我名字。離職卡片一張三十，我這個月已經買四張了。」','「這份報告昨天是對的。後來策略長醒了。」','「主管請假那週，業績最好。他回來開了三小時的會，檢討原因。」','「醫生問我壓力來源，我給他看公司官網。他開了雙倍的藥。」','「公司說把這裡當家。難怪做到死，也沒人說謝謝。」'],
  machine:['咖啡機亮著綠燈。這層樓有十幾位主管，按下去會有反應的，就這台。']
};
const bi={};
async function chat(id,map){const key=id.startsWith('ex')?'ex':id,l=(map&&map[key])||BARK[key]||BARK.ex;const n=bi[key]=(bi[key]===undefined?(id.length>2&&key==='ex'?+id.slice(2)%l.length:0):bi[key]+1);const t=l[n%l.length];
  if(id==='machine')return nar(t);OFF.face(id,facing(id));await say(id,t.replace(/^「|」$/g,''),'d');UI.close();}
function facing(id){const a=OFF.A[id].s,p=OFF.A.you.s,x=p.x-a.x,y=p.y-a.y;return Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):(y>0?'d':'u');}
const STAFF={pao:[30,29.6,'d'],ai:[38.8,29.4,'d'],zhe:[40,18.9,'d'],du:[6,29,'d']};
const HOME={...STAFF,jiang:[36.2,17.2,'d'],qiu:[12.9,17,'d'],ye:[30.2,17,'d'],wei:[5,17,'d'],gao:[11.3,5.2,'d'],viv:[16.3,5.2,'d']};

async function crackCheck(){if(G.s.sa>0)return;G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。嘴巴不再向大腦請示。');
  await you('我入職不到一天，被叫過「喂」、「那個」和「新來的」。你們一堂課收四千八，教別人怎麼尊重人。那筆錢，是詐騙所得。','a');
  await nar('整層樓安靜了五秒。接著有人小聲鼓掌，又很快假裝在打蚊子。');
  st({mo:10,bo:-5,ma:-10,yi:-10});G.s.sa=30;UI.stats();UI.close();}

const PH=[
/* 0 大廳報到 */
async()=>{
  OFF.machine(true);OFF.stools(3);UI.clock('08:40');
  await UI.fade(true,'<div>第一章　咖啡有點酸<small>有禮文化股份有限公司，週一早上</small></div>');
  OFF.cast({...HOME,you:[18.5,31.4,'u'],ye:[18.5,28.6,'d'],gao:[24.6,17.6,'l'],man:[22.9,17.2,'u']});OFF.look(18.5,29,0);await UI.fade(false);
  await nar('大廳的金句寫著：「教養，是讓別人舒服。」底下的沙發貼著：「禁止坐臥，違者自重。」');
  await until('走過去，跟人資小葉報到','ye');
  await ye('歡迎！這是識別證。照片先別貼，上一位的膠還沒乾。緊急聯絡人要填喔，我們真的會打。','h');
  await you('上一位做了多久？');
  await ye('十九天，破紀錄喔！公司本來要頒獎給他，可是他用跑的。','h');
  await you('那面試時談的薪水……');
  await ye('那個數字呀？那是激勵用的，不是發放用的。','h');
  await nar('你打開分配到的抽屜。裡面只有一張紙條：「不要幫他們翻譯。」');
  await you('這是什麼意思？','o');
  await ye('交接文件呀。很完整了，再上一位只在桌角留下一排牙印。');
  await ye('先去茶水間見夫人。她誇你的時候，記得摸一下自己，看有沒有流血。','h');
},
/* 1 茶水間 */
async()=>{
  OFF.machine(true);UI.clock('08:50');
  OFF.cast({...HOME,ye:[18.5,28.6,'d'],you:[18.5,29.8,'u'],gao:[24.6,17.6,'l'],man:[22.9,17.2,'u']});
  await until('往上走，去茶水間找夫人','man');
  OFF.look(23.5,17);OFF.face('man','u');OFF.face('gao','l');
  await man('（喝一口）這咖啡有點酸。');
  await gao('夫人這條舌頭，堪為全國度量衡！','h');
  await man('小郭，你的舌頭也很辛苦，一大早就來擦我的鞋。','s');OFF.face('man','d');
  await man('新來的？長得真乾淨，像免洗筷。放心，我會用到最後一刻才丟。','s');
  await gao('夫人今日的腳步聲，有開國氣象。','h');
  await man('那是鞋跟鬆了。','d');
  await gao('鬆得好！它自知不配。','h');
  await man('你的腰也鬆得很好。六年沒直過，連修都省了。','s');
  await gao('謝夫人記得臣的年資！','h');UI.close();
  await OFF.path('man',[24,18.4],[24,12]);OFF.hide('man');
  await nar('夫人走了。高正宇對著空氣又鞠了十秒的躬，才翻開小冊子，寫了整整一頁。');
  OFF.face('gao','l');
  await you('她只說了六個字。');
  await gao('所以你只配當助理。你聽見六個字，我聽見六個人該死。名單，本席來擬。','s');
},
/* 2 令箭 */
async()=>{
  OFF.machine(true);
  await scene('特助室','09:10',{...HOME,gao:[12.6,6.6,'r'],viv:[15.4,6.6,'l'],you:[14,7.6,'u']},[14,6]);UI.clock('09:10');
  await viv('高特助還在用紙本呀？真替你開心，哪天被開除，一個信封就裝得完。','h');
  await gao('白特助自稱策略長心腹，訊息卻被設成靜音。古時候的奏摺，也是這樣爛在宮裡的。','s');
  await viv('謝謝關心。夫人叫你小郭叫了六年，你要不要乾脆去改姓？戶政事務所我幫你查好了，走路五分鐘。','h');
  OFF.face('gao','d');OFF.face('viv','d');
  await gao('新來的，中午前辦好。成了，是夫人英明、本席督導；敗了，史書會留你的全名。','s');
  await viv('別緊張，把這裡當自己家。你在家也是沒人問你吃飽沒，對吧？','h');
  await you('我家人很關心我。','d');
  await viv('那就好。他們知道你來這裡上班嗎？還是你先瞞著，怕媽媽哭？','h');UI.close();
  OFF.burst('you',10);await wait(500);
  await new Promise(r=>{const p=UI.open(`<h2>四道令箭，砸在你桌上</h2><p>有些真的來自老闆，有些只是雞毛。先記住內容，再去查。</p><div class="cards">${ORD.map(o=>`<div class="ord"><img src="${ART.img('feather')}" alt=""><b>令箭 ${o.k}</b><p>${o.t}</p><small>${o.by}</small></div>`).join('')}</div><div class="row"><button class="big" id="x">收下，出去查</button></div>`);p.querySelector('#x').onclick=()=>{UI.shut();r();};});
  await nar('中午前，你有 5 點行動點，可是有 6 個地方能查，一定會漏掉一個。公司說這叫考驗，因為「人手不足」要花錢解決。');
},
/* 3 調查 */
async()=>{
  const place=()=>{const o={...HOME,you:[14,7.6,'d']};if(tm()>=652)o.yi=[4.5,5.4,'d'];OFF.cast(o);};
  const tm=()=>570+28*G.seen.length,ck=()=>{const m=tm();UI.clock(String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));};
  OFF.machine(true);place();ck();
  const SPOT={
    jiang:async()=>{await jiang('咖啡機我修過九次，每次都修得好。因為它壞了會亮燈，不會說是別人害的。');await you('策略長九點就下了抹茶的命令，她今天很早到？');await jiang('門禁是我管的。她十點五十二分才刷卡，卡片拿反，刷錯三次。然後寫信給我，說那扇門態度不好。','s');got('gate');await jiang('人沒到，命令先到。她這輩子，就這次早到。','d');},
    qiu:async()=>{await qiu('抹茶請購單，上週五下午四點十二分送件。市價一公斤一千八，她報四千二。');await you('可是咖啡今天早上才酸。');await qiu('對。她要不是會算命，就是以為我不會算數。','s');got('po');await qiu('廠商聯絡人姓白，電話跟她的緊急聯絡人同一支。一公斤貪兩千四，捨不得花三百辦新門號。這種格局，連賊都做不大。','s');},
    machine:async()=>{await nar('水箱飄出一股刺鼻的味道。豆子是無辜的，有人在這裡做過好事。');await nar('咖啡機旁邊有個空醋瓶，壓著一張字條：「已親自除垢。博文」');got('vin');await you('三百頁的書教人「負責到底」。……他沒有沖水。','o');},
    ye:async()=>{await ye('你來得正好。高特助影印時掉了一頁，我本來要還他的。','h');await ye('可是他上次說，我的工作猴子都能做。','h');await ye('所以我就去請教猴子。猴子說，等他最得意的時候，再拿出來。','h');got('page');},
    wei:async()=>{await wei('沈老師那本書談傾聽。我當面報告錯字，講了二十分鐘。他抬頭問我：「你什麼時候進來的？」','d');await you('他昨晚有加班嗎？');await wei('他在茶水間實踐第七章，「親手勞動」。擦了三分鐘，叫我幫他拍照，拍了四十分鐘。說要當新書封面。','s');got('wei');await wei('第七章我熟，熟到會背。畢竟……算了，喝茶。茶包也是我自己帶的。');},
    yi:async()=>{await yi('你沒敲門。','a');await you('門開著。');await yi('那是通風，不是歡迎。','s');await you('請問抹茶政策，是您決定的嗎？');await yi('我爸花六百萬送我出國，是讓我回來賣抹茶的？','a');await yi('椅子才是我寫的。Standing culture。沒聽過？也對，你念的學校應該有椅子。','s');await yi('還有事？你多站一分鐘，我這間的坪效就掉一點。','d');got('yi');st({sa:-10});}
  };
  const AFTER={jiang:['「剩下的不能講。等我退休那天，用全棟廣播講。」'],qiu:['「我只給一次。第二次要收諮詢費，照策略長的行情，一句廢話八千。」'],ye:['「我什麼都沒給你喔。監視器那段，我也洗掉了。」'],wei:['「剛才那些話，你就當作是沈老師說的。大家都這樣當，當很多年了。」'],yi:['「怎麼還是你？公司就派不出更貴的人來浪費我時間？」'],machine:['醋味還在。這層樓難得有東西，酸得這麼光明正大。']};
  while(G.ap>0){
    const left=Object.keys(SPOT).filter(k=>!G.seen.includes(k)&&(k!=='yi'||tm()>=652));
    const id=await roam(`打聽令箭真假：剩 ${G.ap} 點行動點（有箭頭的都可以查）`,left,false);
    if(!left.includes(id)){await chat(id,AFTER);continue;}
    if(id!=='machine')OFF.face(id,facing(id));
    const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);
    const nm={jiang:'老江，總務部',qiu:'邱姐，財務部',machine:'茶水間的咖啡機',ye:'小葉，人資部',wei:'魏叔，編輯部',yi:'若頤，策略長室'}[id];
    if(await UI.ask(`${nm}。要在這裡花 1 點嗎？（剩 ${G.ap} 點）`,[['查'],['先不要']])===1){UI.close();continue;}
    await SPOT[id]();UI.close();G.seen.push(id);G.ap--;ck();SAVE.put();
    await crackCheck();
    if(tm()>=652&&!OFF.A.yi?.s.visible){OFF.add('yi',4.5,5.4,'d');await nar('走廊傳來高跟鞋聲。整排同仁同時開始打字，有幾位連螢幕都沒開。策略長進公司了，現在也可以去問她。');UI.close();}
  }
  UI.goal('');OFF.mark([]);await nar('中午了。公司有一小時午休，全體自願放棄。你沒查到的事，下午會自己來找你。');UI.close();
},
/* 4 驗令箭 */
async()=>{
  await new Promise(r=>{const draw=()=>{const p=UI.open(`<h2>驗令箭</h2><p>依你查到的線索，替每道令箭蓋章。結果在下班時揭曉。</p><div class="cards">${ORD.map(o=>`<div class="ord" style="animation:none"><b>令箭 ${o.k}　${o.by}</b><p>${o.t}</p><div class="seg"><button data-k="${o.k}" data-v="1" class="${G.judge[o.k]===1?'on':''}">是真的</button><button data-k="${o.k}" data-v="0" class="${G.judge[o.k]===0?'on':''}">是雞毛</button></div></div>`).join('')}</div><div class="row"><button class="big" id="x" ${Object.keys(G.judge).length<4?'disabled':''}>蓋好了</button><button class="big b2" id="bk">看收藏冊</button></div><div id="evs" class="cards one" style="margin-top:14px" hidden>${UI.evs(false)}</div>`);
    p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{G.judge[b.dataset.k]=+b.dataset.v;SND.tick();draw();});p.querySelector('#bk').onclick=()=>{const e=p.querySelector('#evs');e.hidden=!e.hidden;};p.querySelector('#x').onclick=()=>{UI.shut();r();};};draw();});
},
/* 5 傳話 */
async()=>{
  OFF.machine(true);OFF.stools(3);UI.clock('12:00');
  // 一、咖啡機
  await scene('傳話','第一件：咖啡機',{...HOME,jiang:[24.4,17.4,'l'],you:[23,17.4,'r'],man:[22.8,5.4,'d']},[23.6,17]);
  await jiang('要拔這台？拔了，茶水間就沒有會做事的了。你說吧，怎麼辦。');
  let a=await UI.ask('夫人那句「有點酸」，你怎麼傳？',[['照傳','「夫人震怒，咖啡機立即撤除。」'],['美化','「它辛苦了，送去保養幾天。」'],['求證','先去夫人室，當面問她本人']]);G.d.A=a;
  if(a===2){
    UI.close();await UI.fade(true);OFF.add('you',22.8,7.4,'u');OFF.look(22.8,6,0);await UI.fade(false);
    await you('夫人，請問您真的要撤掉咖啡機嗎？');
    await man('我說它酸，沒說要它死。原來在你們心裡，我喝口咖啡都要見血？','a');
    await man('你敢來問，真有勇氣。通常要窮到你這個程度，才會有這種勇氣。','s');st({ma:5,sa:-10});
    await nar('咖啡機留了下來。它的工作，目前比你的穩。');
  }else{
    if(a===0){await jiang('震怒？行，你敢傳，我就敢搬。等一下她找凶手的時候，記得站直，比較好認。','d');st({mo:-10});}
    else{await jiang('送保養啊。小時候我家的狗老了，我爸也說，送去鄉下玩。','s');st({mo:5});}
    UI.close();OFF.shake();OFF.machine(false);OFF.emote('jiang','嘿咻');await wait(700);await nar('咖啡機離開了。檯面上剩一圈咖啡漬，不知道是誰，在旁邊放了一朵白花。');
  }
  // 二、抹茶
  await scene('傳話','第二件：抹茶與三聯單',{...HOME,you:[30,24,'u'],pao:[31.6,23.2,'l'],ai:[28.4,23.2,'r'],du:[30,22.9,'d'],gao:[13,5.6,'r'],viv:[15.4,5.6,'l']},[30,23]);
  await ai('每人扣三百改喝抹茶，標題還要我寫成「員工福利全面升級」。我打字的時候，手在抖。','d');
  a=await UI.ask('全公司都在等你開口。',[['照傳','「抹茶政策即日生效。」'],['讓令箭互撞','「要喝抹茶，請 Vivian 先向高特助填三聯單。」'],['偽造一道','「策略長剛剛喊停了。」（她沒有）']]);G.d.B=a;
  if(a===0){await pao('扣三百，叫我喝草？牛吃草，人家還幫牠按摩！','a');await du('請各位保持優雅。問候他全家的時候，記得用「您」。','d');st({mo:-15});}
  if(a===1){
    UI.close();await UI.fade(true);OFF.add('you',14.2,7.6,'u');OFF.look(14.2,5.8,0);await UI.fade(false);
    await viv('我買的抹茶，我泡的抹茶，我現在要喝，還得跟你申請？','a');
    await gao('第二聯未用印，第三聯字跡輕浮。大膽，退件。','s');
    await viv('那是列印的。','a');
    await gao('印表機輕浮，是主人管教無方。','s');OFF.burst('gao',8);OFF.burst('viv',8);OFF.shake();
    await nar('兩道雞毛當場互咬。抹茶政策死於流程，得年三小時。');st({mo:10,sa:5});
  }
  if(a===2){await pao('真的？策略長萬歲！她上任以來最好的政策，就是收回她的政策！','h');G.fe++;st({mo:10});
    await nar('沒有人求證，沒有人懷疑。在這間公司，撒謊比請假容易核准。');OFF.burst('you',3);await you('（就這一次。）……高正宇的第一次，大概也是這樣想的。','s');}
  // 三、椅子
  await scene('傳話','第三件：椅子',{...HOME,you:[23.8,17.8,'d'],du:[22.4,17.6,'r']},[23.6,17.2]);
  await du('椅子要撤？我下午的課叫「優雅入座」。請問，入哪裡？');
  a=await UI.ask('便利貼上寫著：「坐著的人不會思考。」',[['照傳','「椅子全部撤掉。」'],['美化','「這是站立體驗週。」'],['反問策略長','「客戶來的時候，坐哪？」']]);G.d.D=a;
  if(a===0){await du('好，課名改成「優雅靜脈曲張」。學費照收，彈性襪另計。','d');OFF.stools(0);st({yi:10,mo:-10});}
  if(a===1){await du('你把罰站講得像度假。照這樣講下去，特助室遲早是你的。','s');OFF.stools(0);st({yi:5,mo:-5});}
  if(a===2){
    UI.close();await UI.fade(true);OFF.add('yi',4.5,5.4,'d');OFF.add('you',4.5,7.5,'u');OFF.look(4.5,6,0);await UI.fade(false);
    await you('請問客戶來的時候，坐哪？');
    await yi('…………','d');
    await yi('留兩張。我早就想到了，我在等，看你們要笨到幾點。','n');OFF.stools(2);st({yi:5,mo:5});
  }
},
/* 6 客戶來訪＋憋笑 */
async()=>{
  const has=G.d.A===2;OFF.machine(has);OFF.stools([0,0,2][G.d.D]??3);
  await scene('客戶來訪','14:00',{...HOME,fang:[23.4,17.6,'u'],man:[21.8,17.6,'r'],yi:[25.1,17.6,'l'],gao:[21.4,18.9,'r'],viv:[25.9,18.9,'l'],you:[23.4,19.2,'u']},[23.6,17.6]);UI.clock('14:00');
  OFF.face('fang','d');
  await fang('久仰貴公司的禮儀課，一堂四千八。有咖啡嗎？','h');
  if(!has){
    OFF.face('man','u');await man('咖啡機呢？誰這麼沒教養，把它搬走了？','o');
    OFF.face('gao','r');OFF.face('viv','l');OFF.shake();OFF.emote('gao','☞');OFF.emote('viv','☜');
    await nar('兩位特助同時指向你。角度、速度、無辜的表情，完全一致。');st({ma:-10});
  }else{await nar('方董喝了一口，五官往中間集合。');await fang('這杯咖啡……是在招待我，還是在跟我求償？','o');}
  if(G.d.D<2){await fang('請問，有椅子嗎？','d');await yi('貴公司平常都坐著？難怪業績站不起來。','s');}
  await yi(has?'媽，這豆子妳選的？過期這麼久還硬要上檯面，很像妳。':'媽，客人來了連杯咖啡都沒有。妳那個節目，當年也是這樣收掉的？','s');
  await man('寶貝，妳回國那天，我在機場都哭了。六百萬，就換回這個。','s');
  await yi('妳哭，是因為旁邊有攝影機。','d');
  await man('是啊，可惜沒拍到妳。導播說，畫面要好看。','h');
  await yi('也對，妳鏡頭前比較溫柔。我小時候是看電視，才知道妳會笑。','d');
  await man('那個有通告費。妳在家看到的，是免費的。','s');
  await nar('沒有人接話。高正宇以為是金句，用力鼓了掌。你感覺嘴角正在脫離公司的管轄。');UI.close();
  const w=await UI.laugh(['方董：「你們……是教禮儀的吧？」','高正宇：「此乃反面教材，由創辦人家族親自示範！」','沈博文（路過）：「一家人，就是要多聊天。」','Vivian：「方董別怕，她們感情很好，這個月還沒動手。」']);
  if(w){SND.ok();await nar('你忍住了。臉頰內側咬破一塊，不算職災。');st({sa:10});}
  else{SND.bad();OFF.face('man','r');await you('噗。','h');await man('笑得真好看。趁現在多笑一點，考績出來就沒機會了。','s');st({sa:-10,ma:-5});}
},
/* 7 馬屁擂台 */
async()=>{
  await scene('馬屁擂台','14:30，策略長室',{...HOME,yi:[4.5,5.4,'d'],gao:[3.1,6.9,'r'],viv:[5.9,6.9,'l'],you:[4.5,7.9,'u']},[4.5,6.2]);UI.clock('14:30');
  await gao('策略長這髮型，當載入本朝實錄！','h');
  await viv('Yi，我真的要唸妳。妳頂著這個頭走進來，有沒有想過別的女生還要不要活？','h');
  await yi('我三天沒洗頭。','d');
  await nar('空氣凝固。高正宇的筆停在「實錄」兩個字上。兩人同時用眼神向你求救。');
  const a=await UI.ask('你替誰圓場？',[['替高正宇圓','「他是說，改革的人都沒空洗頭。」'],['替 Vivian 圓','「她是說，別人洗了也沒這個效果。」'],['都不圓','「您要不要先休息一下？」']]);
  if(a===0){await gao('正是！大禹治水，三過家門而不洗！','h');await yi('大禹身邊要是有你，水會自己退，嫌髒。','s');st({ma:5});}
  if(a===1){await viv('你看，連助理都 feel 到了。','h');await yi('妳這麼會 feel，有沒有 feel 到我把妳靜音了？','d');st({yi:5});}
  if(a===2){await yi('……','o');await yi('……會議晚十分鐘開。你敢說出去，以後都不用開了。','n');st({yi:10});await nar('兩位特助瞪著你。他們拍了一整年，輸給一句人話。在這一行，這叫作弊。');}
},
/* 8 對質 */
async()=>{
  await scene('會議對質','15:00，會議室',{...HOME,man:[36.2,5.2,'r'],yi:[41.8,5.2,'l'],bo:[39,3.6,'d'],gao:[37.2,7.6,'r'],viv:[40.8,7.6,'l'],qiu:[42.2,7.6,'l'],ye:[35.8,7.6,'r'],you:[39,7.8,'u']},[39,5.2]);UI.clock('15:00');
  G.win=0;G.bonus=0;
  await man('都到了。聽說我今天發了好大的脾氣，下了好多命令。真精彩，我也想認識一下這位夫人。','s');
  const round=async(o)=>{ // 兩次機會
    await o.open();
    for(let i=0;i<2;i++){UI.close();const k=await UI.pick(o.who,o.line,o.face);
      if(o.ok.includes(k)){SND.ok();OFF.shake(.012,350);OFF.burst(o.who,20);OFF.emote(o.who,'！？',1800);G.win++;await nar(`你拿出「${EV[k][0]}」。`);await o.hit(k);return true;}
      if(!k){SND.bad();st({sa:-15});await o.none();return false;}
      SND.bad();st({sa:-15});await o.miss[i](EV[k][0]);
      if(G.s.sa<=0){await crackCheck();}
    }
    await o.none();return false;};
  await round({who:'gao',line:'撤機是夫人的明確指示，我一字未改。',ok:['page'],
    open:async()=>{await gao('撤機是夫人的明確指示，我一字未改。','s');},
    hit:async()=>{await man('「震怒」？寫得真生動。我生若頤的時候都沒有震怒，雖然現在想想，應該要的。','s');await yi('那天我也不太滿意。','s');await gao('臣……我是體察上意。','o');await man('體察到我頭上來了。小郭，坐下。','a');await gao('夫人，我姓高。跟了您六年。','d');await man('六年了，真不容易。小葉，幫他印張名牌，字大一點，我不想走近。','s');st({ma:5});},
    miss:[async n=>gao(`${n}？這種東西也敢呈上朝堂。`,'s'),async()=>gao('夫人明鑑，此人連誣告都沒有文采。','s')],
    none:async()=>{await gao('無人異議，足見民心所向。','h');await man('我只記得喝了一口咖啡。照你們這個孝順法，我哪天打個噴嚏，靈堂都搭好了。','d');}});
  await round({who:'viv',line:'抹茶是策略長今早九點，當面交代我的。',ok:['gate','yi'],
    open:async()=>{await viv('抹茶是策略長今早九點，當面交代我的。截圖我有，不過那是我跟 Yi 的私房話，只能給大家看半秒。','h');},
    hit:async()=>{await yi('九點我還在床上。妳是進了我房間，還是進了我的夢？兩個都要報警。','a');await viv('Yi，我們不是說好，要當一輩子的姊妹……','o');await yi('我是獨生女。我媽生一個就後悔了。','d');await man('別亂說，寶貝。是還沒生完就後悔了。','s');st({yi:5});
      if(G.ev.includes('po')){UI.close();const a=await UI.ask('你手上還有那張請購單。',[['追加：抹茶請購單'],['點到為止']]);if(a===0){G.bonus=1;OFF.burst('viv',14);await qiu('上週五送件，廠商也姓白。一公斤多報兩千四，三十公斤，七萬二。我先幫妳加好，免得妳等一下哭，按錯計算機。','s');await viv('那是……供應鏈的信任基礎。','o');await yi('妳拿我的名字替親戚開店，連分紅都沒提。我氣的是後半句。','a');st({mo:5});}else{await qiu('（把請購單影本收進資料夾。標籤上寫著：「年終談判用」。）','s');}}
      if(G.fe>0){await yi('還有，中午是誰說我喊停的？','n');await nar('你開始研究桌面的木紋。木紋是貼皮的，底下是紙，跟這間公司差不多。');await yi('冒充我，還比我像樣。這筆，我先記著。','s');}},
    miss:[async n=>viv(`${n}？好可愛，像小朋友撿到石頭，說是恐龍蛋。`,'h'),async()=>viv('沒關係，你盡力了。真的，看得出來你的極限就在這裡。','s')],
    none:async()=>{await viv('那就 align 囉，謝謝大家的信任。','h');await yi('我有說過嗎？……應該有。聽起來滿聰明的。','n');}});
  OFF.face('bo','d');
  const r3=await round({who:'man',face:'n',line:'所以，咖啡到底為什麼酸？',ok:['vin','wei'],
    open:async()=>{await man('最後一件事。所以，咖啡到底為什麼酸？');},
    hit:async()=>{await nar('全場轉向沈博文。他正在讀自己的書，讀到第七章，還點了點頭。');await bo('我清的。書上說，父母要以身作則。這本寫得真好，你們都該看看。','h');st({bo:5});},
    miss:[async n=>man(`${n}？真有創意。我問的是咖啡，你交的是遺書。`,'s'),async()=>man('勇氣可嘉。那一壺，等一下你喝完再走。','a')],
    none:async()=>{await nar('沒有人說話。然後，書本後面傳來一個聲音。');await bo('喔，那台機器嗎？昨晚我用醋洗過。不用謝我。','n');}});
  await yi('書上有說要沖水嗎？','d');
  await bo('……那是下一版的內容。','n');
  await viv('沈老師用醋，是在提醒我們，成長本來就會灼傷食道。','h');
  await gao('酸，乃五味之首！沈老師這是以身試法！','h');
  await bo('不是，我就是忘了沖水。','n');
  await gao('（振筆疾書）「忘」……好深。','h');
  await man('結婚三十年，你第一次做家事，就讓五十個人排隊上廁所。','a');
  await bo('（認真做筆記）「沖水」……請問這個步驟，平常都是誰在做？','n');
  await man('我。三十年了，你以為是誰？','d');
  await bo('我以為……它是自動的。','n');
  await nar('夫人沒有發脾氣。她只是把那杯酸咖啡，一口一口喝完了。這次，沒有人敢解讀。');
},
/* 9 下班 */
async()=>{
  OFF.machine(true);
  await scene('下班','18:30，茶水間',{...STAFF,yi:[22.4,17.2,'u'],you:[24.2,18,'l']},[23,17]);UI.clock('18:30');
  if(G.d.A<2)await nar('咖啡機被搬回來了，沒有人承認叫它走過。有人站在它前面，已經三分鐘沒動。');else await nar('有人站在咖啡機前面，已經三分鐘沒動。');
  await yi('這個……沖水，是按哪裡？','n');
  const a=await UI.ask('她沒有看你。',[['「左邊那顆。」'],['「您不是什麼都會嗎？」'],['默默替她按']]);G.d.E=a;
  if(a===0){await yi('我知道。我在測試你。勉強及格。','s');await nar('她按了左邊那顆，按得很輕，像怕被機器笑。');st({yi:10});}
  if(a===1){await yi('會。這種事，我是留給沒有其他專長的人做。','a');OFF.shake(.01,300);OFF.emote('yi','燙！');await nar('她按錯鍵，熱水噴了一袖子。她說這是設計。你說，很有 vision。');st({yi:-10,sa:15});}
  if(a===2){await yi('我沒請你幫忙。','n');await yi('……也沒叫你停。','n');st({yi:5,sa:-5});}
},
/* 10 結算 */
async()=>{
  UI.close();
  const acc=ORD.filter(o=>G.judge[o.k]===(o.pure<50?1:0)).length;
  const E=G.fe>0?['雞毛初長','gao','s','高正宇遞來一本全新的小冊子：「我看人很準。你跟我是同一種人，只是你還會臉紅。別擔心，這會好的。」']
    :G.win===3?['照妖鏡','viv','a','兩位特助首次合作，聯名寄出一封信。主旨：「關於新人的適任性」。信裡唯一的實話，是你的名字。']
    :G.win<=1?['背鍋俠','you','d','公告貼出來了：「咖啡機事鍵，係新人勾通不良所至。」公告有三個錯字，小葉笑著通知你，錯字也算你的。']
    :['苟活','jiang','n','老江請你喝罐裝咖啡：「恭喜，撐過第一天了。上一位的第一天，喝的也是這款。」'];
  const pt=acc+G.win*2+G.bonus,gr=pt>=10?'乙':pt>=6?'丙':'丁',s=G.s;
  const GN={乙:'本公司的最高分。甲等保留給姓沈的。',丙:'表現尚可。尚可的意思是，還沒找到人換你。',丁:'依規定，丁等須自費參加本公司的禮儀課。'}[gr];
  const RV=[['man',s.ma>=50?'「反應很快，臉也耐看。可惜了，在這裡上班。」':'「很有個性。這種個性，適合一個人在家發揮。」'],
    ['yi',s.yi>=55?'「還行。以你的起點來說，算是醫學奇蹟。」':'「哪一個？有這個人？」'],
    ['bo',s.bo>=55?'「很認真。影印機修得很好。」':'「我對每一位同仁都很滿意。他是哪一位？」']];
  // 薪資單：1200 起算，抹茶照扣（政策死了錢也不退）
  const PAY=[['日薪（試用期打八折後）',1200],[G.d.B===0?'抹茶福利，視同自願':'抹茶福利（政策已取消，款項不退）',-300],['午休一小時，自願放棄，仍算休息',-150],['識別證折舊，前手已使用十九天',-50],['旁聽負責人家務事，以親子講座計費',-480]];
  const net=PAY.reduce((n,r)=>n+r[1],0);
  await UI.fade(true);SND.ok();
  const TIP=G.fe>0?'沒有偽造命令時，會走向另外三種結尾。':G.win===3?'試試偽造一道令箭，看看自己會變成誰。':'對質拿對全部證據，會看到兩位特助第一次合作。';
  const p=UI.open(`<div class="endt"><img src="${ART.face(E[1],E[2])}" alt=""><div><p>第一章結尾</p><h2>${E[0]}</h2></div></div><p style="font-size:19px">${E[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">雞毛純度揭曉</h2><p>你驗對 ${acc}／4 道，會議拆穿 ${G.win}／3 回合。</p>${ORD.map(o=>`<div class="pur"><span>令箭 ${o.k}：${o.t}</span><b>${o.pure}%</b><i><u style="width:${o.pure}%"></u></i><small>${o.why}</small></div>`).join('')}<h2 style="font-size:21px">第一天薪資單</h2><div class="pay">${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>實領</span><b>${net}</b></p><small>公司備註：年輕人不要只看錢。尤其是這張。</small></div></div>
  <div><h2 style="font-size:21px">試用期第一天考績</h2><div class="grade"><b>${gr}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">紙條的背面</h2><p>你把那張「不要幫他們翻譯」翻過來。背面還有一行字：</p><div class="quote" style="font-size:24px">醋是我買的。</div><h2 style="font-size:21px">下一章：我在國外都這樣做</h2><p>若頤宣布取消所有部門，理由是「部門會造成隔閡」。她本人的辦公室，保留。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="x">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  await new Promise(r=>p.querySelector('#x').onclick=()=>{UI.shut();r();});
}
];
