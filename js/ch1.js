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
function roam(goal,ids,main=true){UI.close();UI.goal(goal,ids);OFF.mark(ids,main);OFF.free(true);return new Promise(r=>{UI.onAct=async id=>{UI.onAct=null;OFF.free(false);r(id);};});}
async function until(goal,id,bark){for(;;){const n=await roam(goal,[id]);if(n===id){UI.goal('');OFF.mark([]);return;}await chat(n,bark);}}
/* 閒聊 */
const BARK={
  gao:['「此處是給有前途的人站的。你站遠一點，前途會怕。」','「你方才提到夫人，語氣有三分不敬。本席先記著，看你日後表現，再決定要不要聽錯。」'],viv:['「你好努力喔。我以前養過一隻倉鼠，牠到死都以為自己有在前進。」','「我跟大家說你很脆弱了。這樣你被罵的時候，他們就知道不用過來安慰。」'],
  jiang:['「那張沙發禁止坐臥，一張十二萬。你坐壞它，要賠四個月的自己。」','「上任助理走那天，我幫他搬箱子。箱子是空的，他說能拿的早就被罵光了。」'],
  qiu:['「你剛才這句問候，換算時薪，公司付了一塊四。下次想好再開口。」','「去年道歉禮盒四十二萬，員工加薪零元。你自己看，誰比較值得道歉。」'],
  ye:['「離職單我印好了，日期也幫你填了。用鉛筆，我很有彈性。」','「員工滿意度百分之百喔。不滿意的，都已經不是員工了。」'],
  wei:['「書腰寫著『感動百萬家庭』。作者自己家，不在統計範圍。」'],
  pao:['「客戶問我們憑什麼教禮貌。我請他跟我老闆聊五分鐘，他當場簽約，說這門課太急了。」','「我上個月賣出三百堂『尊重』。公司自己一堂都沒買，嫌貴。」'],
  ai:['「夫人說，海報上的家庭要看起來幸福。我問能不能用他們的全家福，她說：找演員。」','「母女各改十七版，最後選了第一版，然後問我為什麼拖這麼久。」'],
  zhe:['「夫人的密碼是女兒生日。她輸錯三次，帳號鎖了，叫我來修系統。」','「策略長要我寫一個 AI 替她開會。我寫好了，它只會說 vision。三週了，沒人發現。」'],
  du:['「微笑，露八顆牙。剩下的，半夜拿來磨。」','「客人往你臉上吐口水，要說謝謝。說得好，公司會再收他一次清潔費，你拿不到。」','「鞠躬十五度是問候，三十度是道歉。想在這裡領到年終，要會前滾翻。」'],
  yi:['「在看書架？那些是擺飾。跟你一樣，差別是它們有人挑過。」','「我記不住你的名字，是故意的。記住了，開除的時候會有畫面。」'],man:['「背挺直。你的薪水已經很低了，人就不要再矮下去。」','「我從來不罵人。我只是記得，每個人的房貸還剩幾年。」'],bo:['「你來修影印機？什麼，你在這裡上班？喔……那你辛苦了。」'],fang:['「我花四千八來學做人。看完這一家，我決定先回去對我太太好一點。」'],
  ex:['「那個對你最好的同事，離他遠一點。他上個月對我也最好，我現在坐在廁所旁邊。」','「我們部門很團結。有人要走，大家會先一起把他的椅子分好。」','「噓，我在假裝工作。公司也在假裝有付我薪水，很公平。」','「新來的？先別告訴我名字。離職卡片一張三十，我這個月已經買四張了。」','「這份報告昨天是對的。後來策略長醒了。」','「主管請假那週，業績最好。他回來開了三小時的會，檢討原因。」','「醫生問我壓力來源，我給他看公司官網。他開了雙倍的藥。」','「我爸住院那天，公司送了水果。水果是切好的，算我三百，切工另計。」','「尾牙我抽到頭獎，是一台冰箱。後來發現是茶水間那台，叫我認養，電費我出。」','「我請婚假，夫人批了半天。她說新娘那邊她問過了，早上不用我。」','「公司說把這裡當家。難怪做到死，也沒人說謝謝。」','「公司辦家庭日，規定不能帶家人。怕我們看了別人的家，會想辭職。」','「公司說要共體時艱。我體了三年，老闆換了三台車，說是替我們分擔。」','「年度目標是『幸福』。沒達標的人，週末要留下來寫檢討。」','「我請假照顧小孩，主管說他能體會。他也有小孩，在國外，他都看照片照顧。」'],
  machine:['咖啡機亮著綠燈。這層樓有十幾位主管，按下去會有反應的，就這台。']
};
const bi={};
async function chat(id,map){const key=id.startsWith('ex')?'ex':id,l=(map&&map[key])||BARK[key]||BARK.ex;const n=bi[key]=(bi[key]===undefined?(id.length>2&&key==='ex'?+id.slice(2)%l.length:0):bi[key]+1);const t=l[n%l.length];
  if(id==='machine')return nar(t);OFF.face(id,facing(id));await say(id,t.replace(/^「|」$/g,''),'d');UI.close();}
function facing(id){const a=OFF.A[id].s,p=OFF.A.you.s,x=p.x-a.x,y=p.y-a.y;return Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):(y>0?'d':'u');}
const STAFF={pao:[30,29.6,'d'],ai:[38.8,29.4,'d'],zhe:[40,18.9,'d'],du:[6,29,'d']};
const HOME={...STAFF,jiang:[36.2,17.2,'d'],qiu:[12.9,17,'d'],ye:[30.2,17,'d'],wei:[5,17,'d'],gao:[11.3,5.2,'d'],viv:[16.3,5.2,'d']};

function setName(v){G.name=v||'新來的';CAST.you.name=v||'你';}
async function crackCheck(){if(G.s.sa>0)return;if(G.ch===2)return crack2();G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。嘴巴不再向大腦請示。');
  await you('我入職不到一天，被叫過「喂」、「那個」和「新來的」。你們一堂課收四千八，教別人怎麼尊重人。那筆錢，是詐騙所得。','a');
  await nar('整層樓安靜了五秒。接著有人小聲鼓掌，又很快假裝在打蚊子。');
  st({mo:10,bo:-5,ma:-10,yi:-10});G.s.sa=30;UI.stats();UI.close();}

const PH=[
/* 0 大廳報到 */
async()=>{
  OFF.machine(true);OFF.stools(3);UI.clock('08:40');
  await UI.fade(true,'<div>第一章　咖啡有點酸<small>週一早上，你的第一天</small></div>');
  OFF.cast({...HOME,you:[18.5,31.4,'u'],ye:[18.5,28.6,'d'],gao:[24.6,17.6,'l'],man:[22.9,17.2,'u']});OFF.look(18.5,29,0);await UI.fade(false);
  await nar('大廳很亮，空氣裡有花香。牆上掛著「幸福企業」的獎牌，一連七年。每個經過的人，都對你笑了一下。');
  await until('走過去，跟人資小葉報到','ye');
  await ye('歡迎回家！我們這裡不叫同事，叫家人。來，識別證。照片先別貼，上一位家人的膠還沒乾。','h');
  await you('上一位做了多久？');
  await ye('十九天。他走得好急，只喊了一個「救」字。我們討論過了，應該是「就這樣」的就。','h');
  await you('那面試時談的薪水……');
  await ye('那個數字呀？那是激勵用的，不是發放用的。','h');
  await you('可是合約上寫的，也是那個數字。');
  await ye('合約第九條：「公司保留對數字的想像空間。」你簽的時候笑得好開心，我有拍照。以後勞工局來問，就給他們看那張。','h');
  await ye('廁所在左邊，衛生紙一次兩格。第三格開始算借支，月底從薪水扣。之前有人拉肚子，拉到倒貼公司。','h');
  await ye('對了，先填這張家人資料卡。名字寫清楚，以後扣錢才扣得到人。','h');UI.close();
  setName(await UI.name());
  if(G.name==='新來的')await ye('沒有名字呀？太好了，那就叫「新來的」。這張識別證可以一直傳下去，好環保。','h');
  else{await ye(`「${G.name}」。好好聽喔，好可惜。`,'h');await you('可惜什麼？');await ye('識別證早就印好了，上面寫「新來的」。改一個字三十五塊，你值不值三十五塊，要等考績出來才知道。','h');}
  await ye('來，識別證要簽收。簽這裡就好，不用看。會看的，就不像一家人了。','h');
  const a=await UI.ask('整張紙只露出簽名欄，其他的字，都壓在小葉的手底下。',[['直接簽','一家人，不計較'],['請他把手移開','看看底下寫了什麼'],['簽得誰也看不懂','替自己留條後路']]);G.d.N=a;
  if(a===0){await nar(`你簽下「${G.name}」。最後一筆還沒寫完，紙就被抽走了。`);await ye('好乖！這張我收好。平常沒有用，等你出事的那天，就會變得很有用。','h');st({ma:5});}
  if(a===1){await nar('底下寫著：「本人自願承擔一切已發生，及尚未發生之過失。」');await ye('你識字呀？履歷上沒寫，這算隱匿專長喔。','h');await ye('不簽也沒關係。你面試那天的簽到表，名字寫得好清楚，影印過來剛剛好。','h');st({sa:-5});}
  if(a===2){await you('我平常就這樣簽。');await ye('好聰明喔！再上一位也是。後來發薪水，我們說簽名不符，就不用發了。','h');st({sa:5});}
  await nar('你打開分配到的抽屜。裡面只有一張紙條：「不要幫他們翻譯。」');
  await you('這是什麼意思？','o');
  await ye('交接文件呀，很完整了。再上一位只在桌角留下一排牙印。');
  await ye('先去茶水間見夫人。她人很好的，尤其是對快要走的人。','h');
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
  await gao('謝夫人記得臣的年資！','h');
  await man('我不記得。是人資說你做滿六年該加薪，問我要不要先處理掉你。','s');
  await gao('夫人留臣一命，恩同再造！','h');
  await man('不是留。是算過了，資遣費比較貴。','s');
  await man('（把杯子塞進你手裡）來，員工福利。喝完再上班，別浪費。','h');
  const c=await UI.ask('那是她喝剩的半杯咖啡，杯緣有口紅印，裡面還泡著她剛吐的梅子籽。',[['喝掉','吃苦當吃補'],['倒進水槽','她正看著你'],['轉呈給高特助','有福同享']]);G.d.C=c;
  if(c===0){await nar('你喝了。籽在你舌頭上轉了一圈。');await man('真的喝了？我只是想看看，你底線在哪裡。原來沒有，那就好辦了。','s');st({ma:10,sa:-15});}
  if(c===1){await man('倒掉了？那杯我記你帳上。小葉說你家有房貸，我以為你會比較珍惜。','s');st({ma:-5,sa:5});}
  if(c===2){await gao('夫人御賜！臣，跪飲！','h');await nar('他真的跪了，一飲而盡，連籽都吞下去。然後他把杯子洗乾淨，用手帕包好，放進胸前的口袋。');await man('他家裡有一整櫃。我有一次感冒，他連衛生紙都想留。','d');st({ma:5,sa:-5});}
  await man('（靠近你）以後誰在背後說我什麼，你來告訴我。這不叫打小報告，叫關心同仁。一條五十。','h');
  await you('那如果沒有人說呢？');
  await man('那你就是第一個瞞著我的人。','s');
  await gao('夫人，臣這六年呈上的密報……','o');
  await man('有看呀。你告過的人，我全部升了官。會被你討厭，一定有點本事。','s');UI.close();
  await OFF.path('man',[24,18.4],[24,12]);OFF.hide('man');
  await nar('夫人走了。高正宇對著空氣又鞠了十秒的躬，才翻開小冊子，寫了整整一頁。');
  OFF.face('gao','l');
  await you('她只說咖啡有點酸。');
  await gao('所以你只配當助理。你聽見一句話，我聽見一份名單。誰該死她沒說，那就是讓本席挑。','s');
  await you('那「資遣費比較貴」那句，您聽見了什麼？');
  await gao('那叫……財政上的器重。','o');
  await gao('方才夫人給你一條五十？別高興。本席當年是一條三十，做到現在，倒欠她四千。','s');
},
/* 2 令箭 */
async()=>{
  OFF.machine(true);
  await scene('特助室','09:10',{...HOME,gao:[12.6,6.6,'r'],viv:[15.4,6.6,'l'],you:[14,7.6,'u']},[14,6]);UI.clock('09:10');
  await viv('高特助還在用紙本呀？真替你開心，哪天被開除，一個信封就裝得完。','h');
  await gao('白特助自稱策略長心腹，訊息卻被設成靜音。古時候的奏摺，也是這樣爛在宮裡的。','s');
  await viv('謝謝關心。夫人叫你小郭叫了六年，你要不要乾脆去改姓？戶政事務所我幫你查好了，走路五分鐘。','h');
  await gao('本席姓什麼不重要。夫人喊了，本席就是。','s');
  await viv('好感人。詐騙集團打來，你也都是這樣應的吧？','h');
  OFF.face('gao','d');OFF.face('viv','d');
  await gao('新來的，中午前辦好。成了，是夫人英明、本席督導；敗了，史書會留你的全名。','s');
  await viv('別緊張，把這裡當自己家。你在家也是沒人問你吃飽沒，對吧？','h');
  await you('我家人很關心我。','d');
  await viv('那就好。對了，冰箱那個便當是你的吧？我幫你吃掉了。你媽媽煮得有點鹹，我剛剛打電話跟她反映過了。','h');
  await you('……妳打給我媽？','o');
  await viv('緊急聯絡人不就是這樣用的嗎？我很急著想認識她呀。她一直跟我道歉，好可愛喔，我都捨不得掛。','h');
  await you('……她昨天晚上滷了一整晚。','d');
  await viv('難怪。滷蛋我有留一口給你，在垃圾桶最上面，還是溫的。','h');
  OFF.face('gao','l');await nar('高正宇轉身去接一通沒有響的電話。Vivian 立刻把椅子拉過來，聲音放得很軟。');
  await viv('這裡我只相信你。高特助這個人，你覺得怎麼樣？你說，我絕對不會講出去。','h');
  const v=await UI.ask('她笑得很真誠。手機蓋在桌上，邊緣亮著一顆小紅點。',[['「他有點煩。」','說實話，舒服一下'],['「高特助人很好。」','裝傻'],['「我想先聽妳說。」','反過來套她的話']]);G.d.V=v;
  if(v===0){await viv('我懂，我懂。你再說一次，靠近桌子一點，我耳朵不好。','h');st({sa:5});}
  if(v===1){await viv('好會裝喔。那我就跟他說，你講這句的時候，翻了白眼。','h');await you('我沒有翻。');await viv('現在沒有。等他來罵你的時候，你就會翻了。','h');st({sa:-5});}
  if(v===2){await viv('他喔，就是夫人養的……（看了一眼手機）哎呀，這支怎麼在錄音。','o');await you('沒關係，我這支也是。','s');await viv('……你面試的時候，不是說自己很單純嗎？','d');st({sa:5});}
  UI.close();
  OFF.burst('you',10);await wait(500);
  await new Promise(r=>{const p=UI.open(`<h2>四道令箭，砸在你桌上</h2><p>有些真的來自老闆，有些只是雞毛。先記住內容，再去查。</p><div class="cards">${ORD.map(o=>`<div class="ord"><img src="${ART.img('feather')}" alt=""><b>令箭 ${o.k}</b><p>${o.t}</p><small>${o.by}</small></div>`).join('')}</div><div class="row"><button class="big" id="x">收下，出去查</button></div>`);p.querySelector('#x').onclick=()=>{UI.shut();r();};});
  await nar('現在去打聽。你只夠跑 5 個地方。可以老實問，可以幫人換人情，也可以動點手腳。公司對手段沒有意見，只對收據有意見。');
},
/* 3 調查 */
async()=>{
  const place=()=>{const o={...HOME,you:[14,7.6,'d']};if(tm()>=652)o.yi=[4.5,5.4,'d'];OFF.cast(o);};
  const tm=()=>Math.min(718,570+28*G.seen.length),ck=()=>{const m=tm();UI.clock(String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));};
  OFF.machine(true);place();ck();
  const SPOT={
    jiang:async()=>{await jiang('咖啡機我修過九次，每次都修得好。因為它壞了會亮燈，不會說是別人害的。');await you('策略長九點就下了抹茶的命令，她今天很早到？');await jiang('門禁是我管的。她十點五十二分才刷卡，卡片拿反，刷錯三次。然後寫信給我，說那扇門態度不好。','s');got('gate');await jiang('人沒到，命令先到。她這輩子，就這次早到。','d');await you('這些話，您怎麼不當面跟她講？');await jiang('講過。我三年前的年終，就是那句話的價錢。','n');await jiang('後來我就不講了，我印。她三年的遲到紀錄，我每個月印兩份。一份歸檔，一份養老。','s');await jiang('對了，三樓那間廁所別用。夫人叫我把門拆了，說這樣大家會比較專心。','d');},
    qiu:async()=>{await qiu('抹茶請購單，上週五下午四點十二分送件。市價一公斤一千八，她報四千二。');await you('可是咖啡今天早上才酸。');await qiu('對。她要不是會算命，就是以為我不會算數。','s');got('po');await qiu('廠商聯絡人姓白，電話跟她的緊急聯絡人同一支。一公斤貪兩千四，捨不得花三百辦新門號。這種格局，連賊都做不大。','s');await qiu('她還替自己表哥報了喪葬補助。我昨天才跟她表哥通過電話，聲音很宏亮。','d');await you('您有往上報嗎？');await qiu('報了三次。第一次沒回，第二次叫我看大局，第三次送我一張禮儀課折價券，九五折。','d');await qiu('現在我不報了，我留著。別人存錢，我存人。你的檔案夾，今天早上也開好了。','s');},
    machine:async()=>{await nar('水箱飄出一股刺鼻的味道。豆子是無辜的，有人在這裡做過好事。');await nar('咖啡機旁邊有個空醋瓶，壓著一張字條：「已親自除垢。博文」');got('vin');await you('三百頁的書教人「負責到底」。……他沒有沖水。','o');await nar('字條背面還有一行小字：「此事不必張揚。拍照請拍左臉。」');},
    ye:async()=>{await ye('你來得正好。高特助影印時掉了一頁，我本來要還他的。','h');await ye('可是他上次說，我的工作猴子都能做。','h');await ye('所以我就去請教猴子。猴子說，等他最得意的時候，再拿出來。','h');got('page');await you('妳不怕他報復？');await ye('不怕呀。他的離職面談，我三年前就寫好了。他在裡面哭得很動人喔。','h');await ye('你的我也寫好了，還附遺憾。你只要負責出事就好。','h');},
    wei:async()=>{await wei('沈老師那本書談傾聽。我當面報告錯字，講了二十分鐘。他抬頭問我：「你什麼時候進來的？」','d');await you('他昨晚有加班嗎？');await wei('他在茶水間實踐第七章，「親手勞動」。擦了三分鐘，叫我幫他拍照，拍了四十分鐘。說要當新書封面。我拍了四十一張，交出去四十張。','s');got('wei');await you('少的那張呢？');await wei('那張有拍到他沒沖水。人老了，總要替自己留點紀念品。','s');await wei('第七章我熟，熟到會背。畢竟……算了，喝茶。茶包也是我自己帶的。');},
    yi:async()=>{await yi('手伸出來。','n');await nar('她把大衣掛在你手上，接著是包包，最後是一把還在滴水的傘。');await yi('不錯，比上一個衣架穩。上一個會喘氣，很干擾我。','s');await yi('等一下。你剛才沒敲門。','a');await you('門開著。');await yi('那是通風，不是歡迎。','s');await you('請問抹茶政策，是您決定的嗎？');await yi('我爸花六百萬送我出國，是讓我回來賣抹茶的？','a');await yi('椅子才是我寫的。Standing culture。沒聽過？也對，你念的學校應該有椅子。','s');await you('有。學費也比較便宜。');await yi('看得出來。便宜的東西，都很愛強調自己便宜。','a');await yi('抹茶的事先別去澄清。讓那兩個特助咬一個上午，我才知道該留哪一隻。','s');await yi('東西掛回架子上，傘的水用你的外套擦。別用我的地毯，那條比你先進公司。','d');got('yi');st({sa:-10});}
  };
  // 幫忙：成功就欠你一次人情，對質時會還
  const HELP={
    jiang:{q:'老江的門禁機又鬆了，螺絲掉了一地。要幫忙嗎？',o:['幫他鎖','抓準時機，鎖好三顆'],no:'祝他順利',play:()=>UI.timing('鎖螺絲','指針進到綠色區域，就按下去。鎖好三顆就成功。','鎖！'),
      ok:async()=>{await jiang('會用起子。這你履歷上別寫，寫了人家會真的叫你做事。','n');await jiang('我欠你一次。在這裡，有人欠你，比有人愛你可靠。','n');},ng:async()=>jiang('鎖歪了。沒事，這裡歪的東西都做得比較久，高特助就六年了。','d')},
    qiu:{q:'邱姐桌上有六張報帳單，只有一張會被退件。要幫忙挑嗎？',o:['幫她挑','找出會被退的那張'],no:'數字的事別找你',play:()=>UI.spot('哪一張會被退件？','只有一次機會。別管合不合理，想想是誰花的錢。',['沈宅貓砂，兩千四。科目：環境維護','夫人美容，三萬八。科目：企業門面','員工便當，一百零五元。科目：伙食費','策略長的貓慶生，一萬二。科目：客戶關係','沈宅水電，九千。科目：遠端辦公室','沈博文買自己的書三千本。科目：市場調查'],2),
      ok:async()=>{await qiu('對，便當。超過上限五塊錢，全公司開會檢討了四十分鐘。','d');await qiu('你看得懂這裡的帳了。我欠你一次，記在應付帳款。','n');},ng:async()=>qiu('錯。那張會過。你還在看合不合理，這裡只看姓什麼。','d')},
    ye:{q:'小葉在替主管的話分類，準備放進新人手冊。要幫忙嗎？',o:['幫他分','每句五秒，判斷真話還是場面話'],no:'你連自己的都分不清',play:()=>UI.sort('主管語錄分類','這句是真話，還是場面話？每句只有五秒，答對四句過關。','真話','場面話',[['「我們很重視你的意見。」',1],['「這個週末要來。」',0],['「我們沒有加班的文化。」',1],['「年終要看公司狀況。」',1],['「你的位子，下週有人要來看。」',0]],4),
      ok:async()=>{await ye('好厲害，你都聽得懂！聽得懂的人，通常做不久喔。','h');await ye('我欠你一次。你的離職單我幫你壓最下面，上面還有十一張。','h');},ng:async()=>ye('沒關係，聽不懂最幸福了。上一位就是聽懂了，才用跑的。','h')},
    wei:{q:'魏叔在校對沈老師的新書，眼睛花了。要幫忙抓錯字嗎？',o:['幫他抓','點出寫錯字的那一段'],no:'你不敢看',play:()=>UI.spot('抓錯字','沈博文新書第一章，有一段寫了錯字。點出來，只有一次機會。',['教養，就是','把家人放在心上。','再忙，我也會','先聽完妻子說話，','再陪女兒吃飯。','三十年來，','從不缺蓆。'],6,'words'),
      ok:async()=>{await wei('對，是「席」。其實整段都該改，但編輯部只准改字，不准改事實。','n');await wei('我欠你一次。你別學我，欠著欠著，連名字都沒了。','d');},ng:async()=>wei('那段沒有錯字，只是沒發生過。沒發生過的事，不歸編輯部管。','d')}
  };
  const lend=async id=>{const h=HELP[id];if(!h)return;if(await UI.ask(h.q,[h.o,[h.no]])===1)return;UI.close();if(await h.play()){G.fv.push(id);G.fh++;st({mo:5});UI.float(`${CAST[id].name}欠你一次人情`,'got');await h.ok();}else await h.ng();};
  // 兩位特助：幫他，或陰他
  const caught=async f=>{await f();st({sa:-10});};
  SPOT.gao=async()=>{
    const a=await UI.ask('高正宇正在小冊子上擬明天的讚美，卡在第三句。你打算？',[['幫他拼一句馬屁','成功的話，他會替你說一次話'],['趁他不注意，換掉冊子內頁','陷害他，開會時生效'],['離開','不花時間']]);UI.close();
    if(a===2)return false;
    if(a===0){const c=await UI.combo('替高正宇拼一句馬屁','三欄各選一段，要獻給夫人。小心，每欄都有一段會害他被開除。',[['夫人一進門，','夫人難得準時，','夫人光是站著，'],['連打卡鐘都','全公司的燈都','大家的年終都'],['慢慢變少了。','自覺多餘。','不敢出聲。']]);
      if(c.i[0]!==1&&c.i[1]!==2&&c.i[2]!==0){G.hp.gao=1;await gao(`「${c.t}」……妙！此句歸本席所有。你的名字會出現在……算了，不會出現。`,'h');await gao('本席欠你一次。上一個教我說話的人，現在在掃廁所，很乾淨。','s');}
      else await caught(()=>gao(`「${c.t}」？你這是要本席的命，還是要本席的位子？`,'a'));return;}
    if(await UI.stealth('gao','換掉冊子內頁','他沒在看時按住，他轉頭前放開。進度滿了就得手。')){G.tr.gao=1;G.dirt++;await nar('你模仿他的字跡，夾進一頁：「同一個故事，夫人今天講了三遍。忍。年終發了再說。」');await you('（他假造了六年，我只假造一頁。）……我剛剛是在算比例嗎？','d');st({sa:-5});}
    else await caught(async()=>{await gao('你在本席背後做什麼？','a');await you('學習。','o');await gao('偷師？可以。學費從你考績扣，發票沒有。','s');});};
  SPOT.viv=async()=>{
    const a=await UI.ask('Vivian 正對著鏡子補妝，手機在桌上震動，來電顯示「表哥（抹茶）」。你打算？',[['替她接，把人擋掉','成功的話，她會替你說一次話'],['拿她的手機動手腳','陷害她，開會時生效'],['離開','不花時間']]);UI.close();
    if(a===2)return false;
    if(a===0){const k=await UI.ask('電話那頭：「表妹，三十公斤的錢到底下來了沒？我車貸要繳了。」',[['「她在開會。」'],['「請問您是哪位表哥？」'],['「請款要填三聯單，找高特助。」']]);
      if(k!==1){G.hp.viv=1;await viv('你好會說謊喔！我還以為你家教很好。','h');await viv('我欠你一次。你放心，我欠人的都記得很清楚，只是沒有還過。','h');}
      else await caught(()=>viv('問這麼大聲，你是想入股嗎？我表哥都沒你關心我表哥。','a'));return;}
    if(await UI.stealth('viv','動她的手機','她沒在看時按住，她轉頭前放開。進度滿了就得手。')){G.tr.viv=1;G.dirt++;await nar('你找到若頤的號碼。她存的名稱是「提款機」。你在後面加了括號：（女兒）。');await you('（這不算陷害，算校對。）','s');st({sa:-5});}
    else await caught(async()=>{await viv('你喜歡我的手機呀？這支是你三個月的薪水，摸一下算你半天。','s');});};
  const AFTER={gao:['「又是你？本席很忙，正在忙著看起來很忙。」'],viv:['「還有事嗎？沒事的話，你可以去別的地方沒事。」'],jiang:['「剩下的不能講。等我退休那天，用全棟廣播講。」'],qiu:['「我只給一次。第二次要收諮詢費，照策略長的行情，一句廢話八千。」'],ye:['「我什麼都沒給你喔。監視器那段，我也洗掉了。」'],wei:['「剛才那些話，你就當作是沈老師說的。大家都這樣當，當很多年了。」'],yi:['「怎麼還是你？公司就派不出更貴的人來浪費我時間？」'],machine:['醋味還在。這層樓難得有東西，酸得這麼光明正大。']};
  while(G.ap>0){
    const left=Object.keys(SPOT).filter(k=>!G.seen.includes(k)&&(k!=='yi'||tm()>=652));
    const id=await roam(`中午前還能跑 ${G.ap} 個地方。頭上有箭頭的人，都可以談`,left,false);
    if(!left.includes(id)){await chat(id,AFTER);continue;}
    if(id!=='machine')OFF.face(id,facing(id));
    const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);
    if(await SPOT[id]()===false){UI.close();continue;}await lend(id);UI.close();G.seen.push(id);G.ap--;ck();SAVE.put();
    await crackCheck();
    if(tm()>=652&&!OFF.A.yi?.s.visible){OFF.add('yi',4.5,5.4,'d');await nar('走廊傳來高跟鞋聲。整排同仁同時開始打字，有幾位連螢幕都沒開。策略長進公司了，現在也可以去問她。');UI.close();}
  }
  UI.goal('');OFF.mark([]);await nar('中午了。公司有一小時午休，全體自願放棄。放棄同意書，是大家自願加班印的。');UI.close();
},
/* 4 驗令箭 */
async()=>{
  await new Promise(r=>{const draw=()=>{const p=UI.open(`<h2>驗令箭</h2><p>對照你查到的線索，判斷每道令箭是老闆說的，還是特助自己編的。結果在下班時揭曉。</p>${G.ev.length?`<details open><summary>你查到的線索</summary><div class="cards one">${UI.evs(false)}</div></details>`:''}<div class="cards">${ORD.map(o=>`<div class="ord" style="animation:none"><b>令箭 ${o.k}　${o.by}</b><p>${o.t}</p><div class="seg"><button data-k="${o.k}" data-v="1" class="${G.judge[o.k]===1?'on':''}">是真的</button><button data-k="${o.k}" data-v="0" class="${G.judge[o.k]===0?'on':''}">是雞毛</button></div></div>`).join('')}</div><div class="row"><button class="big" id="x" ${Object.keys(G.judge).length<4?'disabled':''}>蓋好了</button></div>`);
    p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{G.judge[b.dataset.k]=+b.dataset.v;SND.tick();draw();});p.querySelector('#x').onclick=()=>{UI.shut();r();};};draw();});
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
    await man('你敢來問，真有勇氣。通常要窮到你這個程度，才會有這種勇氣。','s');
    await you('所以，咖啡機留著？');
    await man('留著。它一台三萬六，你一個月多少？……那就對了，先留它。','s');st({ma:5,sa:-10});
    await nar('咖啡機留了下來。它的工作，目前比你的穩。');
  }else{
    if(a===0){await jiang('震怒？行。你先簽個字，我再搬。我不是不相信你，我是要讓她等一下找凶手的時候，比較好找。','d');st({mo:-10});}
    else{await jiang('送保養啊。小時候我家的狗老了，我爸也說，送去鄉下玩。','s');st({mo:5});}
    UI.close();OFF.shake();OFF.machine(false);OFF.emote('jiang','嘿咻');await wait(700);await nar('咖啡機離開了。檯面上剩一圈咖啡漬，不知道是誰，在旁邊放了一朵白花。');
  }
  // 二、抹茶
  await scene('傳話','第二件：抹茶與三聯單',{...HOME,you:[30,24,'u'],pao:[31.6,23.2,'l'],ai:[28.4,23.2,'r'],du:[30,22.9,'d'],gao:[13,5.6,'r'],viv:[15.4,5.6,'l']},[30,23]);
  await ai('每人扣三百改喝抹茶，標題還要我寫成「員工福利全面升級」。夫人退了三次，說「福利」兩個字太肉麻，怕你們當真。','d');
  await pao('去年取消三節獎金，標題是「告別物質，擁抱彼此」。結果過年，老闆一家自己去擁抱北海道。','a');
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
    await yi('留兩張。我早就想到了，我在等，看你們要笨到幾點。','n');
    await you('兩張夠嗎？');
    await yi('客戶一張，我一張。我媽站著，她說她還年輕。','s');OFF.stools(2);st({yi:5,mo:5});
  }
},
/* 6 客戶來訪＋憋笑 */
async()=>{
  const has=G.d.A===2;OFF.machine(has);OFF.stools([0,0,2][G.d.D]??3);
  await scene('客戶來訪','14:00',{...HOME,fang:[23.4,17.6,'u'],man:[21.8,17.6,'r'],yi:[25.1,17.6,'l'],gao:[21.4,18.9,'r'],viv:[25.9,18.9,'l'],jiang:[24.9,19.7,'l'],you:[23.4,19.2,'u']},[23.6,17.6]);UI.clock('14:00');
  OFF.face('fang','d');
  await fang('久仰。我兒子上完貴公司的課，現在罵我之前，都會先說「不好意思」。……有咖啡嗎？','h');
  if(!has){OFF.face('man','u');await man('咖啡機呢？誰這麼沒教養，把它搬走了？','o');}
  else{await nar('方董喝了一口，五官往中間集合。');await fang('這杯咖啡……是在招待我，還是在跟我求償？','o');await man('這麼難喝也敢端給客人？誰泡的，站出來讓我認識一下。','s');}
  OFF.face('gao','r');OFF.face('viv','l');
  if(G.hp.gao||G.hp.viv){
    if(G.hp.gao)await gao('與新人無關。闖這種禍需要職權，他沒有。','s');else await viv('不是他啦。他才來半天，連犯錯的權限都還沒開通。','h');
    await man('也對。那就先算在上一位助理頭上，他反正不會回來領。','s');await nar('這是全公司今天對你最好的一次，用的是貶低你的方式。');st({ma:5});
  }else{
    OFF.shake();OFF.emote('gao','☞');OFF.emote('viv','☜');await nar('兩位特助同時指向你。角度、速度、無辜的表情，完全一致。他們平常不說話，這個動作卻練過。');
    if(G.d.N===0){await man('不用吵，小葉早上就把簽收單傳給我了。「本人自願承擔一切過失」，字還滿漂亮的。','s');st({ma:-5});}
    const a=await UI.ask('兩根手指指著你。老江剛好提著工具箱經過。',[['自己扛','「是我，對不起。」'],['推給老江','「是總務處理的。」他聽得見'],['推給高正宇','「是高特助交代的。」']]);
    if(a===0){await man('道歉得真快。窮人家的孩子，就這點訓練有素。','s');await fang('……我覺得這孩子，比你們的課值錢。','n');st({ma:-10,mo:10});}
    if(a===1){G.bl='jiang';G.dirt++;await jiang('……對，是我。','d');await man('做了二十年還出錯？年終先扣兩千八，幫你加深印象。','s');await jiang('謝謝夫人。','n');await you('（他沒有看我。他要是瞪我一眼，我會好過很多。）','d');st({ma:5,mo:-15,sa:-10});}
    if(a===2){await gao('臣冤枉！臣向來只負責功勞！','o');await man('小郭，出了事就說是別人，領賞就說是自己。你比我女兒還像我生的。','s');await gao('（咬牙）此仇，本席用毛筆記下了。','a');st({ma:-5,sa:5});}
  }
  if(G.d.D<2){await fang('請問，有椅子嗎？','d');await yi('貴公司平常都坐著？難怪業績站不起來。','s');await fang('我們公司，是賣椅子的。','n');}
  await yi(has?'媽，這豆子妳選的？過期這麼久還硬要上檯面，很像妳。':'媽，客人來了連杯咖啡都沒有。妳那個節目，當年也是這樣收掉的？','s');
  await man('寶貝，妳回國那天，我在機場都哭了。六百萬，就換回這個。','s');
  await yi('妳哭，是因為旁邊有攝影機。','d');
  await man('是啊，可惜沒拍到妳。導播說，畫面要好看。','h');
  await yi('也對，妳鏡頭前比較溫柔。我小時候是看電視，才知道妳會笑。','d');
  await man('那個有通告費。妳在家看到的，是免費的。','s');
  await yi('免費的最貴。我後來飛了一萬公里，花四年去退貨。','d');
  await man('退得很徹底。連母親節都是妳助理傳的訊息，還寫錯，祝我退休快樂。','s');
  await yi('沒有寫錯。','n');
  await nar('沒有人接話。高正宇以為是金句，用力鼓了掌。你感覺嘴角正在脫離公司的管轄。');UI.close();
  const w=await UI.laugh(['方董：「你們……是教禮儀的吧？」','高正宇：「此乃反面教材，由創辦人家族親自示範！」','沈博文（路過）：「一家人，就是要多聊天。」','Vivian：「方董別怕，她們感情很好，這個月還沒動手。」']);
  if(w){SND.ok();await nar('你忍住了。臉頰內側咬破一塊，不算職災。');st({sa:10});}
  else{SND.bad();OFF.face('man','r');await you('噗。','h');await man('笑得真好看。趁現在多笑一點，考績出來就沒機會了。','s');st({sa:-10,ma:-5});}
  OFF.face('fang','u');await fang('課我買。價錢，打五折。','h');
  await man('方董真愛說笑，我們從來不打折的。員工的骨氣除外。','h');
  await fang('剛才妳們母女聊天，我手機不小心錄到了。整段，很清楚。','n');
  await yi('五折就五折。反正這門課，我們家自己也沒在用。','s');
  await nar('方董來上課之前，是個老實人。這是本公司開課以來，最快見效的一次。');
},
/* 7 馬屁擂台 */
async()=>{
  await scene('馬屁擂台','14:30，策略長室',{...HOME,yi:[4.5,5.4,'d'],gao:[3.1,6.9,'r'],viv:[5.9,6.9,'l'],you:[4.5,7.9,'u']},[4.5,6.2]);UI.clock('14:30');
  await gao('策略長這髮型，當載入本朝實錄！','h');
  await viv('Yi，我真的要唸妳。妳頂著這個頭走進來，有沒有想過別的女生還要不要活？','h');
  await yi('我三天沒洗頭。','d');
  await viv('對，高特助剛剛在門口就是這樣說妳的，我還幫妳罵他。','h');
  await gao('含血噴人！話是妳說的，臣只是點頭！','a');
  await yi('你們兩個，一年領公司兩百八十萬。我自己對著鏡子誇，不用錢，還比較有誠意。','s');
  await nar('空氣凝固。高正宇的筆停在「實錄」兩個字上。兩人同時用眼神向你求救。');
  const a=await UI.ask('你替誰圓場？',[['替高正宇圓','「他是說，改革的人都沒空洗頭。」'],['替 Vivian 圓','「她是說，別人洗了也沒這個效果。」'],['都不圓','「您要不要先休息一下？」'],['自己上場','親手拼一句馬屁，風險自負']]);
  if(a===3){UI.close();const c=await UI.combo('輪到你了','三欄各選一段，獻給若頤。小心，每欄都有一段會讓你去領離職單。',[['您沒洗頭，','您這個樣子，','您跟夫人一樣，'],['是把時間','連頭皮屑都','把洗髮精的預算'],['留給了公司。','省下來裁員。','比我們有上進心。']]);
    if(c.i[0]!==2&&c.i[1]!==1&&c.i[2]!==1){await yi(`「${c.t}」……再講一次，我要錄起來當鬧鐘。`,'s');await gao('（臉色發白）後生可畏，當除之。','o');await viv('你好有天分喔。我第一次看到有人這麼快就壞掉。','h');st({yi:10,sa:-5});}
    else{await yi(`「${c.t}」？你是來拍馬屁的，還是來驗屍的？`,'a');await viv('別怪他啦，他是第一次有機會跟人說話。','h');st({yi:-10,sa:-10});}}
  if(a===0){await gao('正是！大禹治水，三過家門而不洗！','h');await yi('大禹身邊要是有你，水會自己退，嫌髒。','s');st({ma:5});}
  if(a===1){await viv('你看，連助理都 feel 到了。','h');await yi('妳這麼會 feel，有沒有 feel 到我把妳靜音了？','d');st({yi:5});}
  if(a===2){await yi('……','o');await yi('……會議晚十分鐘開。你敢說出去，以後都不用開了。','n');st({yi:10});await nar('兩位特助瞪著你。他們拍了一整年，輸給一句人話。在這一行，這叫作弊。');}
  OFF.hide('gao');OFF.hide('viv');
  await nar('兩位特助被趕了出去。你正要跟上，若頤用腳把門勾上了。');
  await yi('我媽一條給你多少？','n');
  await you('……什麼一條？','o');
  await yi('別裝。上一位拿五十，還傻到開收據。我給六十，你照樣回報她，內容我來寫。','s');
  const b=await UI.ask('她把一張鈔票，壓在咖啡杯底下，推到你面前。',[['只賺夫人的','把若頤這段也報上去'],['只賺若頤的','照她的稿子回報'],['兩邊都收','一份情報，賣兩個人'],['都不收','你只是來上班的']]);G.d.S=b;
  if(b===0){await nar('你把這段話傳給夫人。三秒後她回了：「才加十塊？這孩子連收買人都捨不得，真像我。」');st({ma:10,yi:-10});}
  if(b===1){await yi('第一條：「策略長今天非常努力。」第二條先空著，等我想到我努力了什麼。','s');st({yi:10,ma:-5});}
  if(b===2){await nar('你收下鈔票，轉身就傳訊息給夫人。這是你進公司以來，第一次看見升遷的可能。');await yi('對了，你手機震動的時候，記得先走遠一點。我媽回訊息很快。','s');st({ma:5,yi:5,sa:-10});}
  if(b===3){await yi('你是清高，還是在等我加到七十？','s');await you('我只是來上班的。');await yi('難怪你領最少。','d');st({sa:10});}
},
/* 8 對質 */
async()=>{
  await scene('會議對質','15:00，會議室',{...HOME,man:[36.2,5.2,'r'],yi:[41.8,5.2,'l'],bo:[39,3.6,'d'],gao:[37.2,7.6,'r'],viv:[40.8,7.6,'l'],qiu:[42.2,7.6,'l'],ye:[35.8,7.6,'r'],you:[39,7.8,'u']},[39,5.2]);UI.clock('15:00');
  G.win=0;G.bonus=0;
  await man('便當在桌上，主管吃剩的。一個八十，自己投錢，善款全部捐給我。','h');
  await qiu('上次賣六十。','n');
  await man('上次沒有人咬過雞腿。這次有我的齒痕，算聯名款。','s');
  await nar('高正宇買了三個。');
  await man('都到了吧？聽說我今天發了好大的脾氣，下了好多命令。真精彩，我也想認識一下這位夫人。','s');
  // 人情：你幫過的同事，對質失敗時會出手一次
  const RES={jiang:'喂，新來的，你東西掉了。……不是那張，是這張。',qiu:'提醒一下，你手上有一張是對的。我不說哪張，我只是剛好在看它。',ye:'他好緊張喔！我幫他把紙排好了，有用的放最上面，跟離職單一樣。',wei:'年輕人，重點要自己翻。我替別人寫……替別人校稿這麼多年，就懂這個。'};
  const rescue=async o=>{if(!G.fv.length||!o.ok.some(k=>G.ev.includes(k)))return false;const f=G.fv.shift();await nar(`${CAST[f].name}欠你的人情，現在還了。`);await C[f](RES[f],'n');UI.close();
    const k=await UI.pick(o.who,o.line,o.face,o.need,o.ok);if(!o.ok.includes(k))return false;SND.ok();OFF.shake(.012,350);OFF.burst(o.who,20);G.win++;await nar(`你拿出「${EV[k][0]}」。`);await o.hit(k);return true;};
  const round=async(o)=>{ // 兩次機會
    await o.open();
    if(o.trap&&G.tr[o.who]){SND.ok();OFF.shake(.012,350);OFF.burst(o.who,20);G.win++;await o.trap();return true;}
    for(let i=0;i<2;i++){UI.close();const k=await UI.pick(o.who,o.line,o.face,o.need);
      if(o.ok.includes(k)){SND.ok();OFF.shake(.012,350);OFF.burst(o.who,20);OFF.emote(o.who,'！？',1800);G.win++;await nar(`你拿出「${EV[k][0]}」。`);await o.hit(k);return true;}
      if(!k){SND.bad();st({sa:-15});if(await rescue(o))return true;await o.none();return false;}
      SND.bad();st({sa:-15});await o.miss[i](EV[k][0]);
      if(G.s.sa<=0){await crackCheck();}
    }
    if(await rescue(o))return true;await o.none();return false;};
  await round({who:'gao',need:'證明夫人根本沒說要撤機',line:'撤機是夫人的明確指示，我一字未改。',ok:['page'],
    open:async()=>{await gao('撤機是夫人的明確指示，我一字未改。','s');},
    hit:async()=>{await man('「震怒」？寫得真生動。我生若頤的時候都沒有震怒，雖然現在想想，應該要的。','s');await yi('那天我也不太滿意。','s');await gao('臣……我是體察上意。','o');await man('體察到我頭上來了。小郭，坐下。','a');await gao('夫人，我姓高。跟了您六年。','d');await man('六年了，真不容易。小葉，幫他印張名牌，字大一點，我不想走近。','s');await gao('謝夫人賜名牌！','h');await man('不是賜。三十五塊，從你薪水扣。','n');st({ma:5});},
    trap:async()=>{await man('口說無憑，小冊子拿來，我自己看。','s');await man('（翻開）「同一個故事，夫人今天講了三遍。忍。年終發了再說。」……小郭，你的字真漂亮。','s');await gao('這頁不是臣寫的！','o');await man('我也覺得。你寫了六年，就這句像真話。','d');await man('今年的年終，我幫你忍。','s');await nar('那是整本冊子裡，唯一一句他沒寫過的話，也是夫人唯一相信的一句。');st({ma:5,sa:-5});},
    miss:[async n=>gao(`${n}？這種東西也敢呈上朝堂。`,'s'),async()=>gao('夫人明鑑，此人連誣告都沒有文采。','s')],
    none:async()=>{await gao('無人異議，足見民心所向。','h');await man('我只記得喝了一口咖啡。照你們這個孝順法，我哪天打個噴嚏，靈堂都搭好了。','d');}});
  if(G.d.V===0){await viv('在輪到我之前，我想先放一段錄音。我也很掙扎，掙扎到剪輯完才睡。','h');await nar('喇叭傳出你的聲音：「他有點煩。」');await gao('大膽！','a');await man('就這樣？他煩，全公司都知道。他媽媽中秋節還打來跟我道過歉。','s');await gao('家母……有來電？','o');st({sa:-5});}
  if(G.d.V===2){await viv('在輪到我之前，我想先放一段錄音……','h');await nar('你把自己的手機也放到桌上，螢幕朝上。');await viv('……算了，今天氣氛這麼好。','o');}
  await round({who:'viv',need:'證明若頤九點沒有交代她',line:'抹茶是策略長今早九點，當面交代我的。',ok:['gate','yi'],
    open:async()=>{await viv('抹茶是策略長今早九點，當面交代我的。截圖我有，不過那是我跟 Yi 的私房話，只能給大家看半秒。','h');},
    hit:async()=>{await yi('九點我還在床上。妳是進了我房間，還是進了我的夢？兩個都要報警。','a');await viv('Yi，我們不是說好，要當一輩子的姊妹……','o');await yi('我是獨生女。我媽生一個就後悔了。','d');await man('別亂說，寶貝。是還沒生完就後悔了。','s');st({yi:5});
      if(G.ev.includes('po')){UI.close();const a=await UI.ask('你手上還有那張請購單。',[['追加：抹茶請購單'],['點到為止']]);if(a===0){G.bonus=1;OFF.burst('viv',14);await qiu('上週五送件，廠商也姓白。一公斤多報兩千四，三十公斤，七萬二。我先幫妳加好，免得妳等一下哭，按錯計算機。','s');await viv('那是……供應鏈的信任基礎。而且高特助也有份，他收了我兩罐！','o');await gao('那是本席查扣的證物！','a');await qiu('證物呢？','n');await gao('……喝了。','d');await yi('妳拿我的名字替親戚開店，連分紅都沒提。我氣的是後半句。','a');await man('寶貝，被人搬走七萬二才發現。妳那個學位，學校有說能退嗎？','s');await yi('要收據。收據在妳那裡，妳拿去報公司的帳了。','d');await qiu('是。六百萬，科目是「員工教育訓練」。所以各位這三年，都沒有教育訓練。','n');st({mo:5});}else{await qiu('（把請購單影本收進資料夾。標籤上寫著：「年終談判用」。）','s');}}
      if(G.fe>0){await yi('還有，中午是誰說我喊停的？','n');await nar('你開始研究桌面的木紋。木紋是貼皮的，底下是紙，跟這間公司差不多。');await yi('冒充我，還比我像樣。這筆，我先記著。','s');}},
    trap:async()=>{await yi('停。手機拿來。為什麼我在妳通訊錄裡，叫「提款機（女兒）」？','a');await viv('這不是我改的！我本來不是這樣存的！','o');await yi('那本來存什麼？','d');await viv('……「提款機」。','d');await yi('所以妳唯一的冤枉，是那個括號。','s');await man('寶貝別生氣。她至少有存妳的號碼，妳存我的是「詐騙勿接」。','s');await nar('你只加了兩個字。剩下的，她早就替你寫好了。');st({yi:5,sa:-5});},
    miss:[async n=>viv(`${n}？好可愛，像小朋友撿到石頭，說是恐龍蛋。`,'h'),async()=>viv('沒關係，你盡力了。真的，看得出來你的極限就在這裡。','s')],
    none:async()=>{await viv('那就 align 囉，謝謝大家的信任。','h');await yi('我有說過嗎？……應該有。聽起來滿聰明的。','n');}});
  OFF.face('bo','d');
  const r3=await round({who:'man',face:'n',need:'找出是誰、對咖啡機做了什麼',line:'所以，咖啡到底為什麼酸？',ok:['vin','wei'],
    open:async()=>{await man('最後一件事。所以，咖啡到底為什麼酸？');},
    hit:async()=>{await nar('全場轉向沈博文。他正在讀自己的書，讀到第七章，還點了點頭。');await bo('我清的。書上說，父母要以身作則。這本寫得真好，你們都該看看。','h');await qiu('大家都有。公司買了三千本，放在停車場，墊冷氣。沈老師是暢銷作家，暢銷在我的報表上。','s');st({bo:5});},
    miss:[async n=>man(`${n}？真有創意。我問的是咖啡，你交的是遺書。`,'s'),async()=>man('勇氣可嘉。那一壺，等一下你喝完再走。','a')],
    none:async()=>{await nar('沒有人說話。然後，書本後面傳來一個聲音。');await bo('喔，那台機器嗎？昨晚我用醋洗過。不用謝我。','n');}});
  await yi('書上有說要沖水嗎？','d');
  await bo('……那是下一版的內容。','n');
  await viv('沈老師用醋，是在提醒我們，成長本來就會灼傷食道。','h');
  await gao('酸，乃五味之首！沈老師這是以身試法！','h');
  await bo('不是，我就是忘了沖水。','n');
  await gao('（振筆疾書）「忘」……好深。','h');
  await man('是醋，我第一口就喝出來了。家裡少了一瓶，我昨晚就知道。','n');
  await yi('那妳早上為什麼不說？','o');
  await man('說了多可惜。我只講「有點酸」，半天就看清楚誰會假傳、誰會撈錢、誰會告密。請顧問要八十萬，這個只要一口咖啡。','s');
  await gao('原來臣等……皆是夫人的棋子！','o');
  await man('棋子要花錢買。你是盒子裡附的說明書，沒人看，只是忘了丟。','s');
  await qiu('那撈錢的那位，今天要處理嗎？','n');
  await viv('夫人，我是一時糊塗，我媽媽生病……','d');await man('妳媽媽上個月還來上瑜伽課。妳每次被抓，她就病一次，今年病四次了，真辛苦她。','s');await man('急什麼？把柄跟豬一樣，要養。現在殺，才七萬二。','h');
  await viv('（眼淚一秒收乾）……謝謝夫人栽培。','h');
  await man('結婚三十年，你第一次做家事，就讓五十個人排隊上廁所。','a');
  await bo('（認真做筆記）「沖水」……請問這個步驟，平常都是誰在做？','n');
  await man('我。三十年了，你以為是誰？','d');
  await bo('我以為……它是自動的。','n');
  await man('家裡自動的東西很多。女兒問你怎麼沒來畢業典禮，那句「爸爸以妳為榮」，也是我替你回的。','d');
  await yi('原來是妳打的。難怪沒有錯字。','d');
  await bo('（抬頭）……妳畢業了？','o');
  await yi('三年前。你還按了讚。','n');
  await bo('那個讚……是小編按的。','d');
  await nar('夫人今天算到了每一個人，只有這一件沒算到。她把那杯酸咖啡，一口一口喝完了。這次，沒有人敢解讀。');
},
/* 9 下班 */
async()=>{
  OFF.machine(true);
  await scene('下班','18:30，茶水間',{...STAFF,yi:[22.4,17.2,'u'],you:[24.2,18,'l'],...(G.bl==='jiang'?{jiang:[25.6,18.2,'l']}:{})},[23,17]);UI.clock('18:30');
  if(G.bl==='jiang'){OFF.face('you','r');await jiang('你推我那一下，兩千八。我女兒這期的補習費，剛好兩千八。','n');await you('對不起。','d');await jiang('不用。你學得很快。高特助當年推我的時候，還會結巴。','n');await nar('他放了一罐咖啡在你手邊，熱的。你寧可他潑過來。');OFF.hide('jiang');OFF.face('you','l');}
  await nar('手機震了，是媽媽：「你同事說你打破公司的杯子，要賠三千，我匯過去了。她人很客氣，還叫我不要跟你講，怕你自責。」');
  await you('……我沒有打破杯子。','o');
  const m=await UI.ask('要告訴媽媽嗎？她還在線上，正在輸入。',[['「妳被騙了。」','她會擔心一整晚'],['「對，我不小心打破的。」','她會安心，錢拿不回來']]);G.d.M=m;
  if(m===0){await nar('媽媽回：「這樣喔。那個公司不好，你趕快回家。」過了一分鐘又回：「還是做到領薪水再回來？媽媽這個月有點緊。」');st({sa:-10});}
  else{await nar('媽媽回：「沒關係，人沒受傷就好。便當好不好吃？」你想起垃圾桶上面那半顆滷蛋，回她：「很好吃。」');st({sa:-15});}
  if(G.d.A<2)await nar('咖啡機被搬回來了，沒有人承認叫它走過。有人站在它前面，已經三分鐘沒動。');else await nar('有人站在咖啡機前面，已經三分鐘沒動。');
  await yi('Vivian 收了你媽三千？她跟阿哲他媽開五千。你媽的聲音，大概聽起來就沒有錢。','n');
  await yi('……這個，沖水是按哪裡？','n');
  const a=await UI.ask('她沒有看你。',[['「左邊那顆。」'],['「您不是什麼都會嗎？」'],['默默替她按']]);G.d.E=a;
  if(a===0){await yi('我知道。我在測試你。勉強及格。','s');await nar('她按了左邊那顆，按得很輕，像怕被機器笑。');st({yi:10});}
  if(a===1){await yi('會。這種事，我是留給沒有其他專長的人做。','a');OFF.shake(.01,300);OFF.emote('yi','燙！');await nar('她按錯鍵，熱水噴了一袖子。她說這是設計。你說，很有 vision。');st({yi:-10,sa:15});}
  if(a===2){await yi('我沒請你幫忙。','n');await yi('……也沒叫你停。','n');st({yi:5,sa:-5});}
  await yi('我媽說，學會按這顆的人，一輩子都要替別人按。','d');
  await you('她按了三十年。');
  await yi('……我知道。所以我六百萬去學的，就是怎麼叫別人按。','n');
  await you('那，學會了嗎？');
  await yi('學會了。只是剛剛，沒有人可以叫。','d');
  if(G.d.S===0||G.d.S===2){await yi('……這段，不准報給我媽。','n');await you('這段我沒收錢。');await yi('那你最好現在收。沒收錢的人，我不知道怎麼相信。','d');}
},
/* 10 結算 */
async()=>{
  UI.close();
  const acc=ORD.filter(o=>G.judge[o.k]===(o.pure<50?1:0)).length;
  const E=G.dirt>=2?['青出於藍','viv','h','Vivian 替你在特助室留了位子：「我觀察你一整天了。陷害人還會難過，表示你還有進步空間。對了，你桌上那杯水先別喝，我只是提醒，不是承認。」']
    :G.fe>0?['雞毛初長','gao','s','高正宇遞來一本全新的小冊子：「我看人很準。你跟我是同一種人，只是你還會臉紅。別擔心，這會好的。第一頁本席先替你寫了，是你的罪狀，備用。」']
    :G.win===3?['照妖鏡','viv','a','兩位特助首次合作，聯名寄出一封信。主旨：「關於新人的適任性」。信裡唯一的實話，是你的名字。']
    :G.fh>=3?['人情債','jiang','n','開除你的公告擬好了。老江說印表機壞了，邱姐說公告沒編預算，小葉說查無此人。這是公司成立以來，第一次跨部門合作成功。']
    :G.win<=1?['背鍋俠','you','d','公告貼出來了：「咖啡機事鍵，係新人勾通不良所至。」公告有三個錯字，小葉笑著通知你，錯字也算你的。']
    :['苟活','jiang','n','老江請你喝罐裝咖啡：「恭喜，撐過第一天了。上一位的第一天，喝的也是這款。」'];
  const pt=acc+G.win*2+G.bonus,gr=pt>=10?'乙':pt>=6?'丙':'丁',s=G.s;
  const GN={乙:'本公司的最高分。甲等保留給姓沈的。',丙:'表現尚可。尚可的意思是，還沒找到人換你。',丁:'依規定，丁等須自費參加本公司的禮儀課。'}[gr];
  const RV=[['man',s.ma>=50?'「懂事、便宜，還會臉紅。千萬別加薪，加了就只剩懂事。」':'「很有個性。這種個性，適合一個人在家發揮。」'],
    ['yi',s.yi>=55?'「還行。以你的起點來說，算是醫學奇蹟。」':'「哪一個？有這個人？」'],
    ['bo',s.bo>=55?'「很認真。影印機修得很好。」':'「我對每一位同仁都很滿意。他是哪一位？」']];
  // 薪資單：1200 起算，抹茶照扣（政策死了錢也不退）
  const PAY=[['日薪（試用期打八折後）',1200],[G.d.B===0?'抹茶福利，視同自願':'抹茶福利（政策已取消，款項不退）',-300],['午休一小時，自願放棄，仍算休息',-150],['識別證折舊，前手已使用十九天',-50],['旁聽負責人家務事，以親子講座計費',-480],['觀看若頤策略長學習沖水，教材使用費',-60]];
  const HN=G.fh+Object.keys(G.hp).length;if(HN)PAY.push([`擅自幫助同事 ${HN} 次，破壞競爭氣氛`,-40*HN]);if(G.dirt)PAY.push([`陷害同事 ${G.dirt} 次，主動融入企業文化獎金`,100*G.dirt]);
  if(G.d.N!==undefined)PAY.push([['自願承擔一切過失，預繳保證金',-80],['擅自閱讀公司文件，機密使用費',-20],['簽名無法辨識，筆跡鑑定費',-60]][G.d.N]);
  if(G.d.C!==undefined)PAY.push([['夫人剩咖啡半杯，含籽，特調價',-60],['倒掉夫人剩咖啡，毀損公司資產',-120],['夫人剩咖啡轉讓高特助，過戶手續費',-30]][G.d.C]);if(G.d.M!==undefined)PAY.push(['令堂匯款三千，由 Vivian 代收，與公司無關',0]);
  if(G.d.S===0||G.d.S===2)PAY.push(['關心同仁獎金（夫人，一條）',50]);if(G.d.S===1||G.d.S===2)PAY.push(['創意寫作稿費（若頤，一條）',60]);if(G.d.S===2)PAY.push(['一份情報賣兩次，公司抽成',-90]);
  const net=PAY.reduce((n,r)=>n+r[1],0);
  await UI.fade(true);SND.ok();
  const TIP='本章共有六種結尾。'+(G.dirt>=2?'這次陷害了人，下次試試一路幫人。':G.fh>=3?'這次一路幫人，下次試試對特助動點手腳。':'試試一路幫同事，或是對兩位特助動手腳。');
  const p=UI.open(`<div class="endt"><img src="${ART.face(E[1],E[2])}" alt=""><div><p>第一章結尾</p><h2>${E[0]}</h2></div></div><p style="font-size:19px">${E[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">雞毛純度揭曉</h2><p>你驗對 ${acc}／4 道，會議拆穿 ${G.win}／3 回合，幫了 ${HN} 個人，陷害了 ${G.dirt} 個人。</p>${ORD.map(o=>`<div class="pur"><span>令箭 ${o.k}：${o.t}</span><b>${o.pure}%</b><i><u style="width:${o.pure}%"></u></i><small>${o.why}</small></div>`).join('')}<h2 style="font-size:21px">第一天薪資單</h2><div class="pay"><p><span>姓名：${esc(G.name)}</span><b>系統登記：新來的</b></p>${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>實領</span><b>${net}</b></p><small>公司備註：年輕人不要只看錢，尤其是這張。若發現少扣，請主動補繳。</small></div></div>
  <div><h2 style="font-size:21px">試用期第一天考績</h2><div class="grade"><b>${gr}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">紙條的背面</h2><p>你把那張「不要幫他們翻譯」翻過來。背面還有一行字：</p><div class="quote" style="font-size:24px">醋是我買的。</div><h2 style="font-size:21px">下一章：我在國外都這樣做</h2><p>若頤宣布取消所有部門，理由是「部門會造成隔閡」。她本人的辦公室，保留。你今天做的事，有人會記得。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="x">進入第二章</button><button class="big b2" id="y">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  return new Promise(r=>{p.querySelector('#x').onclick=()=>{UI.shut();r('next');};p.querySelector('#y').onclick=()=>{UI.shut();r();};});
}
];
