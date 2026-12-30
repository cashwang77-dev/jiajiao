/* 第五章：那我們現在，要捧誰（劇本＋流程）。改台詞改這個檔就好 */
Object.assign(EV,{
  slip:['二十七張紙條','「你不在名單上。」膠帶剪得很整齊'],
  key5:['一顆白琴鍵','從策略長的包包裡露出來。她請假三天，找到的是這個'],
  book6:['十一本小冊子','大家都以為是黑帳。第一頁寫著：「夫人左膝，下雨會痛。先按電梯。」'],
  rcp:['商標續展收據','三件，一萬八千。繳款人被咖啡漬蓋住，只看得到一個「郭」']
});
const guo=C.guo,sao=C.sao,q1=C.q1,q2=C.q2;
/* 封口：有人指控你，把「跟他有關」的那個信封推過去，他就會坐下 */
UI.hush=(h,tip,L,need)=>new Promise(r=>{let i=0,ok=0,run=true,t0;
  const go=()=>{const [who,line,cards,a]=L[i];const p=UI.open(`<h2>${h}　${i+1}／${L.length}</h2><p>${tip}　已封口 ${ok}／${need}</p><div class="hush"><img src="${ART.face(who,'a')}" alt=""><p><b>${CAST[who].name}</b>${esc(line)}</p></div><div class="hb"><i></i></div><div class="envs">${cards.map((c,j)=>`<button data-c="${j}">${esc(c)}</button>`).join('')}</div>`);
    const bar=p.querySelector('.hb i');let done=false;t0=performance.now();
    const end=j=>{if(done)return;done=true;const w=j===a;if(w){ok++;SND.ok();}else SND.bad();p.querySelectorAll('.envs button').forEach((b,k)=>{b.disabled=true;b.className=k===a?'y':k===j?'x':'';});
      setTimeout(()=>{if(++i<L.length)return go();run=false;UI.shut();r(ok>=need);},700);};
    p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>end(+b.dataset.c));
    const f=t=>{if(done||!run)return;const k=Math.max(0,1-(t-t0)/14000);bar.style.width=k*100+'%';if(!k)return end(-1);requestAnimationFrame(f);};requestAnimationFrame(f);};go();});
/* 一張一張翻開的牌：留任名單、他收走的垃圾 */
UI.flip=(h,tip,L,btn)=>new Promise(r=>{const p=UI.open(`<h2>${h}</h2><p>${tip}</p><div class="flp">${L.map(([a,b,c,k],i)=>`<div class="${k||''}" style="animation-delay:${i*.28}s"><b>${a}</b><strong>${b}</strong><span>${c}</span></div>`).join('')}</div><button class="big" id="x">${btn||'繼續'}</button>`);
  p.querySelector('#x').onclick=()=>{UI.shut();r();};});

const H5={...HOME};
/* 誰拿來賣 → 賣的是誰。六個人剛好圍成一圈 */
const RING={ye:'pao',pao:'du',du:'ai',ai:'zhe',zhe:'qiu',qiu:'ye'},J5=Object.keys(RING);
const TAG={pao:'四十箱教材',du:'半夜的道歉電話',ai:'過世四次的外婆',zhe:'只會回「收到」的程式',qiu:'檔名叫「欠」的帳本',ye:'歡送基金'};
async function crack5(){G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。你拿出寫著自己名字的那個信封，拆開，大聲地唸。');
  await you('「這個人，收過五十，收過六千，每次都說沒關係。」對！就是我！我關係可大了！','a');
  await nar('隔壁有人聽完，默默把離職表還給小葉，要求退費。小葉說，眼淚滴到的，不退。');
  st({mo:10,bo:-5,ma:-10});G.s.sa=30;UI.stats();UI.close();}

const PH5=[
/* 0 付費離職 */
async()=>{
  LIVE.off();OFF.machine(true);UI.clock('週一 08:50');if(!G.name)setName('');CAST.guo.name='？？？';
  await scene('第五章','那我們現在，要捧誰？',{...H5,ye:[18.5,28.5,'d'],q1:[18.5,30.2,'u'],q2:[17.2,31,'u'],q3:[16,31.4,'u'],qiu:[20.2,28.7,'d'],man:[21.8,29.4,'l'],viv:[22.8,30.6,'l'],gao:[20.8,31.2,'l'],bo:[14.6,29.2,'r'],wei:[13.6,29.8,'r'],you:[19.6,30.6,'u'],sao:[14,31.6,'r']},[18.5,30]);
  await nar('週一早上，大廳排了二十七個人。每個人都面帶微笑，像在排甜甜圈。');
  await ye('離職表一張三百！急件五百！今天走，今天哭！','h');
  await q1('上禮拜，不是免費的嗎？','d');await ye('上禮拜沒有人要走呀。','h');
  await qiu('二十七張，八千一。全公司這一季，只有這張桌子賺錢。','n');
  await bo('這麼多人來送我？','h');await wei('他們要走。','n');await bo('走去哪裡？外面又沒有我。','n');
  await ye('「交接事項」要填喔。填一位同事的秘密。沒有填，就不發離職證明。','h');
  await you('交接，不是交工作嗎？');await ye('你們的工作，有人要接嗎？','s');
  await viv('留下來的也別太高興喔。剩二十三個人，位子只有十二個。人家昨天就知道了，怕你睡不好，忍到現在才說。','h');
  await gao('本席已擬好一篇〈請留臣書〉，四千字，用典十七處。','n');await viv('好感人耶。影印機卡紙的時候，也是這個聲音。','h');await nar('高正宇把那四千字捲起來，往隊伍最前面的人頭上敲了一下。');await gao('要走的，先向夫人三鞠躬。腰不夠低，回去重排！','a');await q1('我都要走了，還要鞠躬？','d');await gao('你走了，夫人還在。夫人在，本席就在！','a');await viv('箱子打開喔。這張小朋友的畫，是用公司的紙畫的吧？要留下來。','h');await nar('那個人把畫撫平，放在桌上。Vivian 看了一眼，拿去墊咖啡。');
  OFF.walk('sao',17.6,31.9,40);await nar('一台清潔車，從隊伍中間慢慢推過來。沒有人讓。');
  let a=await UI.ask('「借過。」你的腳，剛好踩在他要拖的地方。',[['抬腳，說聲謝謝','聽不到八卦的下半句'],['站著不動，繼續聽','他會繞過去'],['指指旁邊：「那邊也髒。」','夫人正在看']],'sao');
  if(a===0){see();st({sa:3});await nar('他看了你一眼。口罩遮著，看不出來是不是在笑。');}
  else if(a===1)await nar('他繞著你的鞋子拖。你走開以後，地上留下兩個很乾淨的鞋印。');
  else{st({ma:4,sa:-3});await man('會使喚人了。這個人，可以留到週三。','s');}
  UI.close();
  await q2('同事，幫我填一下離職原因。你寫字比較不會抖。','d');UI.close();
  const r=await UI.combo('離職原因','三欄各選一段。他說，寫實話就好。',[['我媽的手術，','我的肝，','我的小孩，'],['排在','輸給','從來沒有贏過'],['誓師大會後面。','一場擁抱。','老闆的新書。']]);
  await nar(`你寫：「${r.t}」`);await ye('寫得好真喔！來，我幫你翻成公司的話。','h');OFF.burst('ye',8);
  await nar('小葉蓋上藍色的章：「個人生涯規劃」。翻譯費一百。');
  await q2('沒關係。至少有一張紙，看過真的那一句。','n');await ye('沒有喔。那張我剛剛撕掉了。','h');st({sa:-6});
  await man('你。兩邊都不信任你，所以兩邊都放心。這個禮拜，大家的秘密，都交給你保管。','s');
  await qiu('保管費一天二十。弄丟一個秘密，賠一個人。','n');UI.close();
},
/* 1 二十七個信封 */
async()=>{
  UI.clock('週一 14:00');await scene('人資部','二十七個信封',{...H5,ye:[30.2,17,'d'],you:[30.2,18.6,'u'],sao:[28.6,18.8,'l']},[30.2,17.6]);
  await ye('來，我們一起分類。能嚇人的放左邊。會讓人哭的放右邊，右邊我要拿去賣廢紙。','h');UI.close();
  const w=await UI.sort('秘密分類','這個秘密，對公司來說值錢，還是不值錢？每句五秒，答對四句過關。','值錢','不值錢',[['「大砲的業績，一半是他自己買的。」',0],['「隔壁的阿姨，化療都排在午休。」',1],['「小艾的外婆，過世四次了。」',0],['「他兒子三歲，只認得他的語音訊息。」',1],['「邱姐有第二本帳。」',0],['「有個人每天幫大家洗杯子，洗了十一年。」',1]],4);
  if(w){G.win++;st({sa:-4});await ye('你好會分喔。分得這麼快的，上一個後來都不照鏡子了。','h');}
  else{st({sa:-2,mo:-4});await ye('你把會哭的放到左邊了啦。……你是不是覺得，那個比較重要？好可愛。','h');}
  await ye('週五開「留任協調會」。一個秘密，換一個位子。沒有帶秘密的人，就當別人的秘密。','h');
  await ye('對了，這個是你的。','h');await nar('她拿出一個信封，上面寫著你的名字。很厚。');
  await you('誰寫的？');await ye('七個人喔。字都不一樣，內容都一樣。','h');UI.close();
  await snap('小葉把你的信封放在手心，掂了掂重量。','ye',[
    ['「那妳的信封，誰在保管？」','她的笑容會停一下','……你怎麼知道有。','n',{sa:6,mo:-3}],
    ['「七個人，沒有一個當面講。貴公司的教養真好。」','替自己講一句','當面講很傷感情耶。所以我們都用寫的，還有副本。','h',{sa:5}],
    ['伸手，把信封拿回來','不頂嘴，不扣錢','拿去呀。我有掃描。','h',{sa:-3}]]);
  got('slip');await nar('二十七個人的抽屜裡，都掃出同一張紙條，用膠帶貼的，剪得很整齊。上面寫：「你不在名單上。」');
  await you('什麼名單？');await ye('對啊，什麼名單？我沒有做過名單喔。','n');await ye('可是他們全部都信了。好乖。','h');UI.close();
},
/* 2 一句一千 */
async()=>{
  UI.clock('週二 10:00');await scene('夫人室','一句，一千',{...H5,man:[22.8,5.2,'d'],you:[22.8,7.4,'u'],sao:[25.2,7,'l']},[22.8,6]);
  await man('我女兒請假三天，去了哪裡？你去問。問到一句，一千。','n');
  await you('您可以自己打給她。');await man('打過。她十歲以後，就不跟我說真話了。我都是用買的。','s');
  await nar('清潔人員蹲下來倒垃圾。夫人沒有轉頭，伸出一根手指。');await man('這邊。','n');UI.close();
  let a=await UI.ask('他抱著兩大袋垃圾，用肩膀頂門。門很重。',[['幫他把門拉住','三秒鐘的事'],['跟出去，翻他的垃圾車','夫人的碎紙都在裡面'],['從他前面先出去','你趕時間']],'sao');
  if(a===0){see();st({sa:3});await sao('……謝謝。','n');await nar('他的聲音，好像在哪裡聽過。你沒有多想，門已經關了。');}
  else if(a===1){st({mo:3,sa:-3});await nar('夫人的碎紙，在垃圾袋裡已經拼好了。用膠帶貼的，剪得很整齊。');await sao('那個，還要嗎？','n');await you('……不用。你忙。');}
  else{st({sa:-2});await nar('門在你背後關上，撞到什麼東西。你聽見一聲「不好意思」。是他說的。');}
  await scene('策略長室','週二 10:30',{...H5,yi:[4.5,5.5,'d'],you:[4.5,7.4,'u'],viv:[6,6.8,'l']},[4.5,6]);
  await nar('若頤今天回來上班。鞋子上有灰，指甲斷了一片。');await yi('外面的地，怎麼那麼髒？叫地的主管來跟我的鞋子道歉。','a');
  await yi('我媽出多少？','s');await you('……一句一千。');await yi('我出一千五。你回去，跟她說我在看房子。','n');
  await you('您真的在看房子？');await yi('沒有。但她聽了會難過。她難過的時候，簽字比較快。','s');
  await viv('策略長好孝順喔。還特地挑媽媽最聽得懂的方式。','h');
  got('key5');await nar('她的包包沒有拉好。裡面有一顆白色的琴鍵。她發現你在看，把拉鍊拉上，拉得很慢。');UI.close();
  a=await UI.ask('夫人在等你的答案。你回去，要說哪一句？',[['「她在看房子。」','兩邊的錢都收，共兩千五'],['「她在找那台鋼琴。」','賣掉若頤的秘密，一千'],['「您自己問她。」','一毛都沒有']],'you');
  G.d.B=a;UI.close();
  await scene('夫人室','週二 11:00',{...H5,man:[22.8,5.2,'d'],you:[22.8,7.4,'u']},[22.8,6]);
  if(a===0){st({mo:12,yi:6,sa:-6});UI.float('+2500','got');await man('……幾坪的？','n');await you('她沒說。');await man('叫她買兩個房間的。','d');await nar('她開支票給你的時候，手很慢。寫錯一次，重開了一張。');}
  else if(a===1){st({mo:8,ma:6,yi:-10,sa:-5});UI.float('+1000','got');await man('她找到哪一顆？','a');await you('白的。');await man('……那黑的呢？','d');await nar('你沒有說過是哪一台鋼琴。她也沒有問。');}
  else{st({ma:-6,sa:6});await man('我問過。她說她很忙。','n');await you('什麼時候問的？');await man('六年前。','d');}
  UI.close();
},
/* 3 一圈信封 */
async()=>{
  G.d.J=G.d.J||{};const J=G.d.J;let first=!Object.keys(J).length;
  const SC=(id,x={})=>{const a=H5[id];return {...H5,you:[a[0]+1.4,a[1]+1,'l'],...x};};
  const near=async(id,x)=>{UI.close();await UI.fade(true);OFF.cast(SC(id,x));OFF.look(H5[id][0]+.6,H5[id][1]+.6,0);await UI.fade(false);};
  const up=async()=>{UI.close();await UI.fade(true);OFF.cast({...H5,man:[22.8,5.2,'d'],you:[22.8,7.4,'u']});OFF.look(22.8,6,0);await UI.fade(false);await nar('你把信封放在夫人桌上。她用拆信刀打開，動作很溫柔，像在切蛋糕。');};
  const TK={
  ye:['小葉的信封，寫的是大砲。要還給他，還是交上去？','還給大砲，幫他偷蓋退貨章','交給夫人',
    async()=>{await ye('大砲的業績，有一半是他自己買的喔。他家沒有沙發，只有四十箱教材。','h');await ye('他兒子坐在教材上面寫功課。運費是我叫的，我抽一成。','s');},
    async()=>{await near('pao');const w=await UI.timing('偷蓋退貨章','指針進到綠色區域，就按下去。蓋好三次就成功。','蓋！');
      if(w){await pao('退了？退了多少？','o');await you('三十九箱。');await pao('……還有一箱呢？','n');await you('你兒子不給。他說那是他的椅子。');await pao('（大聲）好！這箱不賣！……這箱，不賣。','d');}
      else{await pao('你蓋到「加訂」了。現在是八十箱。','o');await pao('也好！我兒子有床了！','h');}return w;},
    async()=>{await up();await man('愛公司，愛到刷爆五張卡。這種人要留，留到他還完。','s');await man('教材漲價一成。他會懂的。','h');await near('pao');await pao('夫人誇我！她說我是全公司最有愛的！我還有一張卡沒刷！','h');}],
  pao:['大砲的信封，寫的是杜老師。要還給她，還是交上去？','還給杜老師，替她代一晚的班','交給夫人',
    async()=>{await pao('獨家獨家！杜老師半夜在別家公司當客服！專門道歉！一小時四十次！','h');await you('你怎麼發現的？');await pao('我打去罵教材太貴。罵了二十分鐘，才聽出來是她。她一直說「您說得對」。','d');await pao('然後我給她一顆星。習慣了嘛。','s');},
    async()=>{await near('du');const w=await UI.sort('代班客服','客人說的話，要道歉，還是要掛電話？每句五秒，答對四句過關。','道歉','掛掉',[['「我的包裹，遲了一個禮拜。」',0],['「妳聲音好聽，今年幾歲？」',1],['「你們寄錯顏色了。」',0],['「幾點下班？我去門口等妳。」',1],['「我訂了兩份，只收到一份。」',0]],4);
      if(w){await du('我昨天睡了七個小時。醒來的時候，不知道要先跟誰說對不起。','d');}else{await du('你跟「去門口等妳」那位，說了對不起？','n');await du('沒關係。我也是道歉了兩年，才學會掛他電話。','d');}return w;},
    async()=>{await up();await man('半夜還有力氣道歉？那白天再排兩堂。','s');await near('du');await du('謝謝夫人栽培。對不起。……對不起，我說順了。','h');}],
  du:['杜老師的信封，寫的是小艾。要還給她，還是交上去？','還給小艾，幫她把喪假單弄到沒有破綻','交給夫人',
    async()=>{await du('小艾的外婆，過世四次了。每一次，都是去面試。她外婆很上進。','h');await you('妳怎麼知道？');await du('哭法是我教的。先想房租，眼淚會比較真。','s');await du('她一走，她的班就是我的。所以我只好捨不得她。','n');},
    async()=>{await near('ai');const w=await UI.spot('訃聞抓破綻','有一段會讓人資起疑。把它點出來，只有一次機會。',['慈祥的外婆，','於週三上午，','第五次','安詳離世。','享壽八十九歲。','家屬懇辭花籃，','也懇辭電話查證。'],2,'words');
      if(w){await ai('我錄取了！下個月就走！','h');await ai('……剛剛外婆打電話來，問我怎麼那麼久沒回去。','d');}else{await ai('人資回信了：「節哀。公司將派六人到場致意。」','o');await ai('我現在去哪裡租一個靈堂啦！','a');}return w;},
    async()=>{await up();await man('四次？真孝順。打給她的新公司，說我們替她高興，也說說她外婆。','h');await near('ai');await nar('新公司撤回了錄取。小艾桌上多了一個花圈，夫人送的，寫著：「外婆千古，孫女留任。」');await ai('……這個花圈，從我薪水扣。','d');}],
  ai:['小艾的信封，寫的是阿哲。要還給他，還是交上去？','還給阿哲，幫他把程式改得更像人','交給夫人',
    async()=>{await ai('阿哲從三月就沒在上班了。他寫了一個程式，替他回「收到」。','s');await ai('我跟他聊了五個月。我以為，他是喜歡我。','d');await ai('結果是那個程式。它還記得我的生日！它比他好那麼多！','a');},
    async()=>{await near('zhe',{viv:[41.6,17.6,'l']});const w=await UI.stealth('viv','修改自動回覆','Vivian 沒在看時按住，她轉頭前放開。進度滿了就得手。');
      if(w){await zhe('改得太像人了。本人從來不會說「辛苦了」。','n');await zhe('小艾那五個月，前三天是我。後來我不知道要說什麼，就讓它說。','d');await zhe('它比較不怕。','d');}else{await zhe('程式剛才回了夫人。','o');await you('回什麼？');await zhe('「收到，我也愛您。」夫人按了讚。現在我更不能關了。','d');}return w;},
    async()=>{await up();await man('不用睡，不加薪，還會說謝謝？留程式。人可以走。','h');await near('zhe');await zhe('我被降成助理了。程式升組長。','n');await zhe('它剛剛核准了我的加班。沒有加班費。','d');}],
  zhe:['阿哲的信封，寫的是邱姐。要還給她，還是交上去？','還給邱姐，趁沒人把帳本放回去','交給夫人',
    async()=>{await zhe('邱姐有第二本帳，檔名叫「欠」。二十年來，每個人被扣的每一筆，她都記著。','n');await zhe('總共四百一十二萬。我六萬三。你才來沒多久，已經一萬九。','n');await you('那是好事吧？');await zhe('對。所以我備份了，然後查了一下，好事可以賣多少。','d');},
    async()=>{await near('qiu',{gao:[14.6,18.8,'l']});const w=await UI.stealth('gao','把帳本放回去','高正宇沒在看時按住，他轉頭前放開。進度滿了就得手。');
      if(w){await qiu('看過了？','n');await you('看過了。');await qiu('我賠不起。我只是想，總要有一個地方，數字是對的。','d');}else{await qiu('掉了一頁。','n');await qiu('剛好是我自己的。扣最多的那一頁。','d');}return w;},
    async()=>{await up();await man('四百一十二萬。她幫我算得這麼清楚？……這都是我省下來的。','h');await near('qiu');await nar('夫人把那本帳裱起來，掛在財務部牆上，題名〈歷年成果〉。');await qiu('她要我在旁邊簽名。說這是我的作品。','d');}],
  qiu:['邱姐的信封，寫的是小葉。要還給她，還是交上去？','還給小葉，幫她把薪資表清乾淨','交給夫人',
    async()=>{await qiu('小葉每個月，留三個離職的人在薪資表上。九萬三，戶名「歡送基金」。','n');await you('歡送會辦過幾次？');await qiu('零次。','n');await qiu('我十一個月前發現的。這十一個月，我抽兩成。','n');},
    async()=>{await near('ye');const w=await UI.spot('薪資表抓鬼','有一個人早就不在了，薪水還在領。把他點出來。',['大砲　三萬四','杜老師　三萬一','小艾　兩萬九','郭先生　四萬二','阿哲　三萬六','邱姐　五萬八'],3,'words');
      if(w)await ye('郭先生？喔，那個不是我的。那個是系統自己留的。要刪掉他，得先有人承認他走了。','n');else await ye('你刪到活人了啦。沒關係，他月底才會發現。','h');
      await ye('……你沒有交上去？你要多少？','n');await you('不要錢。');await ye('你不要嚇我。','o');return w;},
    async()=>{await up();await man('死人的位子，一個月九萬三？以後匯給我。','s');await near('ye');await ye('夫人好聰明喔！那我把戶名改成「家人互助金」。','h');await nar('當天下午，全公司都收到一張自願捐款的感謝狀。沒有人記得自己自願過。');}]
  };
  const DN={ye:['「你手上的信封，邊邊有點翹。你是不是偷看了？沒關係，我也是。」'],pao:['「保溫杯買一送一！買秘密，送保溫杯！」'],du:['「聽到秘密的時候，眉毛要抬兩公釐。抬太高，人家就知道你要拿去賣。」'],ai:['「我現在看到誰對我笑，都會先看他手上有沒有信封。」'],zhe:['「收到。」'],qiu:['「信封一個兩塊。這兩塊，也是從你們薪水扣的。」'],
    gao:['「本席坐得端，行得正。有人出三萬買本席的冊子，本席只讓他看了封面。」'],viv:['「大家都把秘密交給你喔？好好喔。人家的秘密，都沒有人要買。」'],wei:['「二十七個人的信，我想幫他們改錯字。後來發現，錯的不是字。」'],jiang:['「搬離職的箱子，一個五十。這禮拜，我可以換新輪胎。」'],sao:['「借過。」'],ex:['「我沒有秘密可以賣。我是不是該先去做一個？」','「我把自己老公的秘密寫上去了。他不是同事，可是比較精彩。」','「我寫了我自己。至少我賺得到。」']};
  UI.clock('週二 14:00');await scene('一圈信封','週二到週四',{...H5,you:[18.5,23.4,'u']},[18.5,23]);
  if(first){await nar('六個部門，六個信封。每個人都來找你，賣的都是另一個人。');await nar('你排了一下順序，發現剛好是一個圈。沒有人知道，自己的背後也有人在賣。');UI.close();}
  for(;;){const n=Object.keys(J).length;if(n>=4)break;UI.clock(['週二 14:00','週三 10:00','週三 15:00','週四 10:00'][n]);
    const id=await roam(`處理四個信封，還給本人，或交上去。還有 ${4-n} 個時段`,J5.filter(k=>!(k in J)),false);
    if(id!=='machine'&&!id.startsWith('ex'))OFF.face(id,facing(id));
    if(id==='sao'&&!G.d.nmd){const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);
      const a=await UI.ask('他把你剛走過的地，又拖了一遍。沒有抬頭。',[['「大哥，你叫什麼名字？」','隨口問問'],['「這邊還有一塊。」','指給他看'],['沒事，走過去','']],'sao');
      if(a===0)await askName();else if(a===1){st({ma:2});await sao('好。','n');}UI.close();SAVE.put();continue;}
    if(!TK[id]||id in J){await chat(id,DN);continue;}
    const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);const [q,h,s,intro,help,sab]=TK[id];await intro();
    const a=await UI.ask(q,[[h,'幫助他，要動手'],[s,'陷害他，獎金五百'],['先不管','不花時段，等一下可以再來']]);UI.close();if(a===2)continue;
    if(a){await sab();J[id]=2;G.tr[id]=1;G.dirt++;st({mo:8,sa:-6});UI.float('+500','got');}
    else{const w=await help();UI.close();if(w){J[id]=1;G.hp[id]=1;G.fh++;st({sa:4});UI.float('他欠你一次','got');}else{J[id]=0;OFF.shake();st({sa:-6});}}
    UI.close();SAVE.put();await crackCheck();
    if(Object.keys(J).length<4){await UI.fade(true);OFF.cast({...H5,you:[18.5,23.4,'u']});OFF.look(18.5,23,0);await UI.fade(false);}
  }
  UI.goal('');OFF.mark([]);
},
/* 4 高正宇先生 */
async()=>{
  UI.clock('週四 15:00');await scene('特助室','週四下午，三點整',{...H5,gao:[11.3,5.2,'d'],viv:[13,5.8,'l'],you:[12.4,7.4,'u']},[12,6]);
  await nar('影印室的新人在走廊罰站，站了一個小時。他叫了一聲「高先生」。');await gao('叫高特助！本席是夫人的人。打狗，也要看主人！','a');await nar('他說完，自己愣了一下。然後決定，這是一句好話。');await nar('Vivian 拿著捲尺，在量高正宇的桌子。高正宇還坐在那裡。');
  await viv('一百二十公分。人家的香氛機放得下耶。','h');await gao('Vivian，本席還在。','n');await viv('沒關係喔，你先坐。我量的是下禮拜。','h');
  OFF.cast({...H5,gao:[11.3,5.2,'d'],viv:[13,5.8,'l'],you:[12.4,7.4,'u'],ye:[16.8,7.6,'l']});await OFF.walk('ye',14.2,7.2);
  await ye('高特助，夫人的信！她親手寫的喔！','h');await nar('白色信封，黑色的字：「高正宇先生　親啟」。');
  await gao('高……正……宇。','o');await gao('你們看。她寫對了。一筆都沒有少。','h');await gao('六年。臣，等了六年。','d');
  await nar('他把信封舉到燈下，照了三次。他還沒有拆。整間辦公室，只有他不知道裡面是什麼。');
  await viv('恭喜耶。拆呀。','h');UI.close();
  let a=await UI.ask('信封很薄，薄到你看得見裡面只有一行字。',[['陪他拆，念給他聽','至少不是 Vivian 念'],['「明天再拆吧。」','讓他高興到明天'],['幫 Vivian 拉住捲尺','她付你兩千']],'gao','h');
  const D4=G.d.K=a;UI.close();
  if(a===0){st({sa:4});await you('「高正宇先生：即日起，您不用再來了。」');await nar('很久沒有人說話。連 Vivian 的捲尺，都沒有收回去。');await gao('……可以再念一次嗎？','n');await you('「即日起，您不用再……」');await gao('不是那句。前面那句。','d');await you('……「高正宇先生」。');await gao('嗯。','d');}
  else if(a===1){st({sa:-2});await gao('說得是。好事，要留到明天。','h');await nar('他把信放進西裝內袋，貼著胸口。那天下午，他逢人就說，夫人寫對了他的名字。');await nar('沒有一個人告訴他。大家都說恭喜。');await viv('明天他刷門禁，會嗶喔。人家要早一點來錄影。','h');}
  else{G.dirt++;st({mo:12,sa:-10});UI.float('+2000','got');await viv('我念喔。「即日起，您不用再來了。」……耶，剛好一百二十！','h');await gao('可否……讓臣，先把筆蓋蓋上。','d');await nar('他蓋了三次，才蓋準。你手上還拉著捲尺的另一頭。');}
  await ye(a===1?'（小聲）名字要寫對，資遣才會成立。寫錯一個字，公司要多付三個月喔。':'名字要寫對，資遣才會成立。寫錯一個字，公司要多付三個月喔。','n');
  if(a===1)await you('（小聲）所以夫人一直都知道，他叫什麼？');else await gao('所以她知道。她一直都知道，我叫什麼。','d');await ye('知道呀。她上禮拜還問我，是哪一個「宇」。','h');
  got('book6');await nar('高正宇從抽屜搬出小冊子，十一本。外面有人出到三萬。大家都說，那是六年的黑帳。');
  if(D4===1)await gao('都給你。從今天起，夫人記得本席了。這些，用不到了。','h');else await gao('都給你。本席……我，用不到了。','n');
  await nar('你翻開第一本。「夫人左膝，下雨會痛。先按電梯。」「夫人三點會餓。她不會說，她會罵人。」');
  await nar('最後一頁：「今天又叫我小郭。聲音很累，沒有糾正。」');
  await viv('……就這樣？六年，就記這個？','a');UI.close();
  a=await UI.ask('Vivian 伸出手：「三千。人家拿來墊桌腳。」',[['收進自己的抽屜','也許有一天，有人該看到'],['賣給她，三千','她真的會拿來墊桌腳'],[D4===1?'放回他的抽屜':'放回他的箱子','那是他的六年']],'viv','h');G.d.P=a;
  if(a===0){st({sa:3});await gao('不用給她看。她會不好意思。',D4===1?'h':'d');}
  else if(a===1){G.dirt++;st({mo:14,sa:-8});UI.float('+3000','got');await nar('桌子平了。Vivian 放上一杯水，水面動也不動。');await viv('好穩喔。你看，還是有用的嘛。','h');}
  else if(D4===1){st({sa:2});await gao('也好。明天起，臣要買一本新的，從第一頁開始寫。','h');await nar('他已經想好封面要寫什麼了：「高正宇」。沒有人敢看他的眼睛。');}
  else{st({sa:2});await gao('放不下。箱子，是公司的。','n');await nar('他把十一本冊子，一本一本，放進回收箱。放得很整齊，照年份。');}
  OFF.cast({...H5,gao:[12.6,7,'d'],viv:[11.3,5.2,'d'],you:[14.6,7.2,'l'],jiang:[13.6,7.6,'l']});
  if(D4===1){await jiang('箱子先放門口。明天搬，一趟五十。……他知道嗎？','n');await you('（搖頭）');await jiang('不知道，也是五十。上一個走的，箱子是空的。','n');await nar('下班的時候，高正宇跟每一個人說「明天見」。每一個人，都回了他「明天見」。');}
  else{await jiang('搬箱子一趟五十。……空的？空的也是五十。','n');await jiang('上一個走的，箱子也是空的。你們坐這裡的人，都沒有自己的東西嗎？','n');
  await nar('高正宇只帶走一把雨傘。他退到門口，對著辦公室鞠了一個躬。Vivian 已經在他的椅子上，試著轉了一圈。');}
  st({sa:-4});UI.close();
},
/* 5 沒有人 */
async()=>{
  UI.clock('週四 23:50');await scene('資訊部','週四 23:50',{zhe:[40,18.9,'d'],you:[38.4,18.9,'r']},[39.4,18.4]);
  document.body.classList.add('dark');
  try{
    await zhe('五十八分，他會上線。那個早就離職的前任。今天我一定要抓到他的位置。','n');
    await you('抓到以後呢？');await zhe('看賣給誰比較貴。……開玩笑的。我還沒決定。','n');UI.close();
    const w=await UI.timing('追蹤訊號','指針進到綠色區域，就按下去。抓到三次就能定位。','定位！');
    if(w){G.win++;await zhe('抓到了。茶水間。……就在這一層。','o');}else{st({sa:-4});await zhe('只知道在這一層。燈還亮著的，只有茶水間。','o');}
    UI.close();await UI.fade(true,'<div>茶水間<small>週四 23:58</small></div>');document.body.classList.remove('dark');OFF.cast({sao:[24.6,18,'r'],you:[22.5,18.6,'u']});OFF.look(23.4,17.6,0);UI.clock('週四 23:58');await UI.fade(false);
    await nar('咖啡機剛擦過，還有一點醋味。');OFF.walk('sao',25.4,18.2,25);await nar('裡面沒有人。只有一個清潔人員，在拖地。');
    const nm=!G.d.nmd,a=await UI.ask('手機震了一下。阿哲問：「你看到誰了？」',[['回他：「沒有人。」','你把茶水間看了兩遍'],['問清潔人員：「你有看到誰嗎？」','他一直都在這裡'],nm?['問清潔人員：「你叫什麼名字？」','突然想問']:['幫他把水桶提去倒','那桶水看起來很重']],'you');
    G.d.no5=a===2&&!nm?3:a;
    if(a===0){st({sa:-2});await nar('阿哲回：「怪了。他離你不到兩公尺。」');await nar('你回頭又看了一次。還是沒有人。只有拖把的聲音。');}
    else if(a===1){see();await sao('沒有人。','n');await sao('這層樓的晚上，從來都沒有人。','n');}
    else if(nm)await askName();
    else{see();st({sa:3});await sao('不用。你的手，還要拿信封。','n');await nar('你想了很久，才想到要問：他怎麼知道信封的事。那時候他已經走了。');}
    got('rcp');await nar('咖啡機底下，壓著一張收據：商標續展，三件，一萬八千。繳款人被咖啡漬蓋住，只看得到一個「郭」。');
    await you('小郭……是高特助？');await nar('23:59，帳號登出。清潔人員把手機放回口袋，順手關了燈。');
  }finally{document.body.classList.remove('dark');}
  UI.close();
},
/* 6 留任協調會 */
async()=>{
  const J=G.d.J||{},D=G.d,X={};for(const k in RING)if(k in J)X[RING[k]]=J[k];
  const CO=(x={})=>({man:[36.2,5.2,'r'],yi:[41.8,5.2,'l'],bo:[39,3.7,'d'],ye:[35.8,7.6,'r'],pao:[37.1,7.8,'u'],du:[38,8,'u'],you:[39,7.8,'u'],zhe:[40,8,'u'],ai:[40.9,7.8,'u'],qiu:[42.2,7.6,'l'],...x});
  UI.clock('週五 10:00');await scene('留任協調會','週五早上，會議室',CO(),[39,6]);
  if(D.K===1)await nar('早上八點半，門禁嗶了。高正宇站在門口，把信拆開，看完，又摺好。Vivian 錄了四十秒，加了配樂。');
  await ye('一個秘密，換一個位子！講不出來的人，椅子也麻煩留下來！','h');
  await bo('好熱鬧！是不是我的慶功宴？','h');await man('（對著攝影機，眼眶一紅）是家庭會議。每一位，我都捨不得。……錄好了？那快一點，誰先說？','s');
  await nar('大砲站了起來。他的手指，指著你。然後是杜老師。然後是小艾。');
  await nar('你懂了。他們的秘密，全部在你手上。最安全的做法，就是讓你先走。');UI.close();
  const cd=(a,b,c)=>[TAG[a],TAG[b],TAG[c]];
  const w=await UI.hush('封口','誰站起來，就把裝著「他的秘密」的信封推過去。每題十四秒。',[
    ['pao','這個人收過夫人的錢！一條五十！不打折！',cd('du','pao','ye'),1],
    ['du','他兩邊都笑。嘴角的角度，還是我教的。',cd('du','zhe','ai'),0],
    ['ai','他看過每一個人的信封，就是沒說他自己的！',cd('qiu','ye','ai'),2],
    ['zhe','他的收據，我有掃描檔。解析度很好。',cd('pao','zhe','du'),1],
    ['ye','大家不要這樣啦。他只是沒有朋友。',cd('ye','qiu','zhe'),0]],3);
  D.H=w?1:0;
  if(w){G.win++;st({ma:8,mo:6,sa:-4});await nar('你一個字都沒有念。你只是把信封，一個一個推過去。他們一個一個，坐了回去。');await man('我養他們十年，沒有這麼安靜過。你很會帶人。','s');}
  else{OFF.shake();st({mo:-10,sa:-10});await nar('五隻手指，全部指著你。這是全公司第一次意見一致。');await viv('人家沒有指你喔。人家兩隻手，都在錄影。','h');}
  const FR={pao:['我退了三十九箱！所以今天這個人，我不賣！打八折也不賣！','h','我又買了二十箱。夫人說，愛要看得見。','d'],
    du:['他替我道歉過一個晚上。我欠他七個小時的睡眠。','n','您好，很高興為您……對不起。我今天第三份工作。','h'],
    ai:['我錄取了，下個月走。所以今天可以說實話：你們每一個，都好可怕。','h','我留任了。花圈還在，我拿來掛識別證。','d'],
    zhe:['我把程式關了。……收到。這一句，是我本人說的。','n','我舉手，系統說我沒有權限。權限是我組長給的。我組長是我寫的。','n'],
    qiu:['他的帳我算過。公司欠他一萬九。這句話，我二十年來第一次在會議室說。','n','各位要是無聊，可以去財務部看牆上。那是我二十年的良心，有裱框。','d'],
    ye:['我把他的名字，寫在留任第一個喔。用原子筆。你們的，我都用鉛筆。','h','互助金還有人沒捐喔。我不說是誰，我看著他就好。','h']};
  for(const k of ['pao','du','ai','zhe','qiu','ye'])if(X[k])await C[k](...(X[k]===1?FR[k].slice(0,2):FR[k].slice(2)));
  if(Object.values(X).includes(0))await nar('還有人看了你一眼。你幫過他，幫得很糟。他決定，這件事也算在你頭上。');
  UI.close();
  await UI.flip('留任名單','夫人當場宣布。原子筆寫的，不能改。',[...['pao','du','ai','zhe','qiu','ye'].map(k=>{const v=X[k];return [CAST[k].name,v===1?(k==='ai'?'自己走':'留'):v===2?'留，降薪':'待定',v===1?'有人把信封還給他':v===2?'他的秘密，公司很滿意':'信封還在外面流動',v===1?'g':v===2?'r':''];}),['高正宇','走','名字寫對了','r'],[esc(G.name),w?'留':'待定',w?'大家都怕他':'大家都指他',w?'g':'']],'所以，誰贏了？');
  if(D.B===0){await man('房子，我幫妳看好了。兩個房間。訂金我付了。','n');await yi('什麼房子？','n');await yi('（看著你）……她哭了嗎？','s');await you('沒有。她問，有沒有她的房間。');await nar('若頤手上有一份合約，本來今天要讓媽媽簽字，交出股份。她把它翻過去，蓋在桌上。');}
  else if(D.B===1){await man('那顆琴鍵，丟掉。','a');await yi('（看著你）一千塊。你連價都沒有喊。','s');await yi('媽，妳丟過一次了。它自己會回來的。','n');st({yi:-6});}
  else if(D.B===2){await man('若頤。妳那三天，去了哪裡？','n');await nar('整間會議室都停下來。這是她第一次先問，沒有先付錢。');await yi('……找東西。','d');await man('找到了嗎？','n');await yi('一顆。還差八十七顆。','n');}
  OFF.cast(CO({jiang:[37.6,6.4,'r']}));await jiang('掛號信。簽收一張十塊，一共三張。','n');
  await qiu('「貴公司使用之『幸福企業』四字，商標已到期未續展，現由本人取得。今日中午十二點起，請停止使用。」','n');
  await man('誰負責續展的？','a');await ye('上一位助理。','n');await man('他為什麼沒有續？','a');await ye('他有送簽呈喔。夫人您批：「六千塊？先放著。」','h');await yi('那個圈圈裡面的 R，不是 Relax 的意思嗎？我一直以為，是叫我們放鬆。','a');await qiu('您放得很鬆。','n');
  await bo('不就是一個招牌？換掉就好！','h');await qiu('第二張，『我們是一家人』。這句以後，說一次要付一次。','n');await qiu('第三張，『沈博文』。','n');
  await bo('沈博文怎麼了？','n');await qiu('中午以後，您不能叫這個名字。','n');await bo('……那我叫什麼？','d');
  await viv('先叫小郭好不好？反正，剛好空出來了。','h');UI.close();
  UI.clock('週五 12:00');OFF.shake(.008,300);SND.hit();await nar('十二點整。大樓外面的招牌，一個字一個字，暗掉。最後剩下一個「福」，閃了兩下，也熄了。');
  await qiu('銀行來電。沒有名字的公司，不能續約貸款。','n');await man('走，去銀行。全部都去。','a');
  await bo('等一下，我要簽哪一個名字？','o');await yi('你先不要簽，爸。你這輩子，就這一次先不要簽。','n');UI.close();
},
/* 7 那我們現在，要捧誰 */
async()=>{
  const D=G.d,D0={gao:[22.1,10.3,'u'],viv:[23.6,10.3,'u'],you:[22.8,12,'u']};
  UI.clock('週五 15:00');await scene('夫人室門口','週五下午，三點整',D0,[22.8,9.6]);
  await nar('三位老闆去了銀行。三間辦公室，都是空的。三點整，夫人室門口，站著兩個人。');
  await nar('高正宇已經被開除了。他說，他是回來還門禁卡的。');
  await nar('兩個人對著空椅子，鞠了一個躬。沒有人叫他們起來，他們就一直彎著。');
  await gao('夫人三點會餓。','d');await viv('她不在耶。','n');await gao('我知道。','d');
  await gao('那我們現在，要捧誰？','n');
  await nar('這個問題，在走廊裡停了很久。然後兩個人直起腰，慢慢地，轉過來看你。');OFF.face('gao','d');OFF.face('viv','d');OFF.emote('viv','！');
  await viv('……你今天的頭髮，好好看喔。','h');await gao('臣，第一天就看出來了。','h');UI.close();
  await snap('兩個人的腰，已經彎下去一半。','viv',[
    ['「早上錄我影的，是哪一位？」','她手機裡還有四十分鐘','那是在幫你留紀錄呀。偉人都有紀錄片。','h',{sa:7}],
    ['「三十度不夠。六十。」','試試看當老闆的感覺','（真的彎到六十度）……好舒服喔。人家剛剛站直，都不知道手要放哪裡。','h',{sa:3,mo:6}],
    ['往旁邊讓開，讓他們拜空椅子','不頂嘴，不扣錢','你怎麼讓開了？這樣人家要拜誰？','d',{sa:-2}]]);
  OFF.cast({...D0,sao:[18.6,11.4,'r']});await sao('借過。','n');UI.close();await OFF.path('sao',[21,11.3],[22.8,9.2],[22.8,6.6],[22.8,5.2]);
  await viv('欸，那間今天不用掃喔。','h');OFF.face('sao','d');OFF.look(22.8,7.4,400);
  await nar('他走進夫人室，摘下手套，坐了下來。椅子的高度剛剛好。他沒有調。');
  await gao('放肆！你是什麼人！','a');await nar('他把口罩拿下來。');OFF.cast({...D0,gao:[22,8,'u'],viv:[23.8,8,'u'],you:[22.9,8.6,'u'],guo:[22.8,5.2,'d']});OFF.burst('guo',10);
  await viv('啊，是影印那位！','o');await gao('你是……坐我隔壁，影印的那位。','o');
  await guo('六年。你都叫我「那個誰」。','n');
  await guo({0:'昨天晚上，你就站在我旁邊，回他說：「沒有人。」',1:'昨天晚上你問我，有沒有看到誰。我說沒有人。我沒有說謊，這棟樓裡，我不算。',2:'昨天晚上，你問了我一句話。十一年來，第一次有人問我問題，不是叫我讓開。',3:'昨天晚上，你要幫我提水桶。十一年，你是第一個。我差點就心軟了。'}[D.no5??0],'s');
  await guo('我沒有逃走。我只是換了一件背心，你們就看不見我了。','n');
  await guo('四個月，我每天倒夫人的垃圾。她對我說過最長的一句話，是「這邊」。','n');
  await gao('請問……尊姓？','n');await guo('郭。','s');
  await nar('高正宇的嘴巴張開，沒有聲音。小郭。六年，每一天，小郭。');
  await guo('六年前，特助只有一個，是我。後來他們把我的位子切成兩半，一半給你，一半給 Vivian。剩下的我，去影印。','n');
  await guo('她沒有叫錯。她叫的是我，只是看著你。','n');
  await gao('那「辛苦了」呢？她說過一次，「正宇，你辛苦了」。','d');await guo('那次是你的。我數過。六年，一次。','n');UI.close();
  await UI.flip('他收走的垃圾','你們丟掉的，他都留著。',[
    ['第一章','半瓶白醋','沈老師照著書洗咖啡機。那一頁，是我折的角。'],
    ['第二章','幽靈帳號','每天最早到、最晚走的，本來就是打掃的人。'],
    ['第三章','一把小鑰匙','換鎖要六百，沒有人批。所以舊的，一直能用。'],
    ['第四章','第一排的椅子','坐墊是熱的。老江說沒有人坐過。他也沒說謊。'],
    ['第五章','二十七張紙條','「你不在名單上。」我沒有騙他們。根本沒有名單。','r']],'「所以，都是你做的？」');
  await you('二十七個人，是你逼走的。');await guo('我只寫了六個字。剩下的，都是他們自己想的。','n');
  await guo('我想知道，要花多少錢，才能弄倒一間公司。紙二十七張，膠帶半捲，商標一萬八。','n');await guo('比他們的一場誓師大會，便宜。','s');
  await guo('還有你。你以為，你是怎麼錄取的？','s');await guo('小葉桌上有三十一份履歷。前面三十份，我當垃圾收走了。','n');
  await you('……為什麼是我？');await guo('你的自傳裡，寫了三次「沒關係」。','h');
  await guo('我需要一個會說沒關係的人，站在中間。這樣兩邊，都會把東西交給他。','n');await guo('你做得比我好。我當年，還會開收據。','s');st({sa:-10});
  const n=D.see||0;await guo(n?`這個禮拜，你正眼看過我 ${n} 次。全公司，最高分。`:'這個禮拜，你正眼看過我零次。沒關係。你聽，我也很會說。',n?'n':'s');UI.close();
  // 夫人回來
  UI.clock('週五 16:40');const ALL={guo:[22.8,5.2,'d'],man:[22.8,7.2,'u'],yi:[24.4,6.6,'l'],bo:[21,6.6,'r'],gao:[20.6,7.8,'r'],viv:[25.2,7.7,'l'],you:[23.7,8.2,'u'],ye:[21.7,8.2,'u']};
  await UI.fade(true,'<div>三位老闆回來了<small>週五 16:40</small></div>');OFF.cast(ALL);OFF.look(22.8,6.8,0);await UI.fade(false);
  await man('誰准你坐我的位子？小郭，他是誰？','a');OFF.emote('gao','！');OFF.emote('guo','！');
  await nar('「在。」兩個人同時回答。');await nar('夫人看看這一個，再看看那一個。她第一次發現，這個名字，原來是有主人的。');
  await guo('夫人，三個名字都可以還您。一共六千。就是您當年，說先放著的那個數字。','n');await man('小葉，付錢。','s');
  await guo('還有一個條件。請您說出，我叫什麼名字。全名。','n');
  await nar('夫人看向小葉。小葉看向電腦。電腦裡，那一欄寫的是：「上一位」。');
  await bo('這題我會！是不是叫……家人？','h');UI.close();
  const O=[['簽他的合約，站到他那邊','桌上那份，薪水是現在的三倍'],['替夫人回答：說出他的名字','你記得嗎？'],['「夫人，他領了四個月的幽靈薪水。」','十六萬八，可以告他']];if(D.P===0)O.push(['把高正宇的小冊子，放到夫人面前','你抽屜裡的那十一本']);
  const a=await UI.ask('沒有人說話。所有人，第一次同時看著你。',O,'you');D.F=a;UI.close();
  if(a===0){st({mo:20,sa:-12});await guo('很好。第一條，請跟我念：在這裡，都是一家人。','h');await nar('你抬頭看他。這句話，他說得很順。他聽了十一年。');await guo('Vivian，垃圾。這邊。','n');await viv('……好喔。','h');await bo('那我現在，可以叫沈博文了嗎？','d');await guo('一個字兩千。先叫你沈，好嗎？','s');}
  else if(a===1&&D.nmd){st({sa:20});await nar('拖把在地上寫過兩個字。水乾得很快，你只看到後面那一個。前面那個，他剛剛說了。');await you('郭安。');await guo('……再說一次。','o');await you('郭安。平安的安。');await guo('嗯。','d');
    CAST.guo.name='郭安';await nar('他把三張證書，推到桌子中間。然後站起來，把椅子靠回去。');await man('郭……安。','n');await guo('夫人，發音很標準。晚了十一年。','s');
    await guo('我花了四個月，想讓她記得我。結果記得的，是你。','n');await guo('你也早點走。這裡會讓你忘記自己的名字，然後說沒關係。','n');await OFF.walk('guo',22.8,6.2,40);}
  else if(a===1){st({sa:-15});await you('你叫……');await nar('你張著嘴。你發現自己，跟夫人一樣，也在看小葉的電腦。');await guo('你呢？你也不知道？','n');await you('我……對不起，我應該問的。');await guo('沒關係。','s');
    await nar('他把脫下來的背心，摺好，放在你手上。還是溫的。');await guo('名字租給你們，一個月六千，押金三個月。這件背心，送你。穿上以後，他們什麼都會在你面前說。','n');}
  else if(a===2){G.dirt++;st({ma:15,sa:-15});await man('十六萬八。侵占。……報警。','h');await qiu('報告，那是公司自己匯的。','n');await man('所以，是他沒有還。','s');
    await guo('我收走三十份履歷，挑了一個會說沒關係的。','d');await guo('我忘了。會說沒關係的人，對別人的事，也都沒關係。','s');
    await nar('兩個小時以後，他簽了和解書。三個名字，一毛錢都不用付。招牌又亮了。');await man('做得很好。謝謝你，小郭。','h');await nar('她是看著你說的。');await gao('（很小聲）……恭喜。','d');}
  else{st({ma:10,sa:14});await nar('夫人本來要推開。她看到第一行，手停住了。');await man('「夫人三點會餓。她不會說，她會罵人。」……這是誰寫的？','n');await you('他寫了六年。');
    await nar('她翻到最後一頁，看了很久。然後她把手，放在自己的左膝上。外面在下雨。');await man('……高正宇。','d');await gao('在。','n');await nar('不是「臣在」。就是「在」。');await man('明天，回來上班。','n');
    await gao('夫人，我姓高，跟了您六年。明天，不來了。','n');await nar('他鞠了一個躬。十五度，問候的那種。');await guo('……十一年，沒有人替我寫過這種東西。','d');await guo('名字先借你們。我沒有原諒，我只是想回家了。','n');}
  UI.close();
  UI.clock('週五 19:00');await UI.fade(true,'<div>特助室<small>週五 19:00</small></div>');OFF.cast({viv:[11.3,5.2,'d']});OFF.look(12,5.6,0);await UI.fade(false);
  await nar('Vivian 搬進了高正宇的位子。香氛機剛好放得下。抽屜裡，留著一張字條。');await nar('「夫人三點會餓。拜託妳了。高正宇」');
  await viv('誰要理他啊。','a');await nar('她把字條揉成一團，丟進垃圾桶。過了一會兒，又撿起來，攤平，壓在香氛機下面。');UI.close();
},
/* 8 結算 */
async()=>{
  LIVE.off();UI.close();$('#fade').classList.add('on');UI.clock('');UI.goal('');
  const D=G.d,J=D.J||{},F=D.F||0,sb=J5.filter(k=>J[k]===2).length;
  const E=G.dirt>=4?['人人都有把柄','ye','h',`這個禮拜，你賣了 ${G.dirt} 次人。全公司的秘密都在你抽屜裡，每個人看到你都先笑。中午你坐下來，整張桌子的人，同時吃飽了。你沒有把柄在別人手上，因為已經沒有人想認識你。`]
    :F===3?['我姓高','gao','n','高正宇沒有回來上班。他在巷口開了一間早餐店，三點打烊。招牌是自己寫的：「高正宇」，三個字，比店名還大。夫人的司機說，她每天三點都叫他繞過去，車子不停，她也不說話。']
    :F===1&&D.nmd?['郭安','guo','h','週一早上，幽靈帳號沒有上線。人資系統裡，「上一位」那一欄，有人改成了「郭安」。改的人用的是你的電腦。桌上有一瓶全新的白醋，字條寫：「這瓶，是送你的。洗杯子就好，不要洗別人。」']
    :F===1?['借過','you','d','你把背心掛在椅背上，沒有穿。可是週二開始，就沒有人跟你打招呼了。週三，夫人對著你的方向伸出一根手指，說：「這邊。」你發現，你已經蹲下去了。']
    :F===2?['謝謝你，小郭','man','h','夫人把高正宇的位子留給你，靠窗，一百二十公分。你的名牌印好了，上面寫著「小郭」。你想去改。小葉說，改一個字三百。你想了想，說：「沒關係。」']
    :['換了一張椅子','guo','s','新老闆取消了擁抱、金句和誓師大會，大家哭著鼓掌。第二週，他開始收座位費。第三週，他對著新來的清潔人員，伸出一根手指。你站在旁邊。你本來想說什麼的。'];
  const PAY=[['本週薪資',6500],['秘密保管費，五天',100],['公司改名，識別證重印',-350],['招牌熄燈，黑暗分攤費',-200],['留任名額，座位押金',-1800]];
  if(D.B===0)PAY.push(['一句話，賣兩次',2500]);if(D.B===1)PAY.push(['一顆琴鍵',1000]);if(D.K===2)PAY.push(['扶捲尺',2000]);if(D.P===1)PAY.push(['十一本小冊子，墊桌腳',3000]);
  if(sb)PAY.push([`交出信封 ${sb} 個`,500*sb]);if(F===0)PAY.push(['新東家簽約金',6000],['新東家座位費',-6000]);if(F===2)PAY.push(['檢舉獎金',5000],['受款人「小郭」與帳戶不符，退回',-5000]);
  if(F===1&&!D.nmd)PAY.push(['背心一件，二手',-250]);if(G.fh)PAY.push([`幫人 ${G.fh} 次，未事先報備`,-60*G.fh]);if(D.sn)PAY.push([`頂嘴 ${D.sn} 次`,-150*D.sn]);
  const net=PAY.reduce((a,b)=>a+b[1],0),sc=(F===3||F===1&&D.nmd?4:0)+(D.K===0?1:0)+(D.see||0)+(G.win||0)+(G.dirt?0:2)+(G.crack?0:1),R=sc>=8?'乙':sc>=5?'丙':'丁';
  const GN={乙:'評語：「此人記得別人的名字，不適合升遷。」',丙:'評語：「此人兩邊都不得罪，兩邊都不記得。」',丁:'評語：「此人是誰？」'}[R];
  const RV=[['gao',D.K===0?'他念了兩遍。第二遍，念得比她好聽。':D.K===1?'他讓我高興了一個下午。我到現在，還不知道該不該謝他。':'捲尺的另一頭，是他拉的。拉得很直。'],
    ['viv','人家以前就說他頭髮好看喔。真的。你們去查，我昨天補錄的。'],['man',F===2?'小郭很好用。比上一個小郭，好用。':'他叫什麼？……不用告訴我。我下次，自己問。'],
    ['guo',D.nmd?'他問過我的名字。那天我拖把都拿反了。':F===1?'我把背心的口袋清空了才給他的。裡面本來有三十份履歷。':'他在我旁邊講了一個禮拜的秘密。一次都沒有壓低聲音。'],['jiang','這禮拜搬了二十八個箱子，二十八個都是輕的。']];
  const TIP='本章共有六種結尾。'+(!D.nmd?'提示：有一個人，每一場都在。你有沒有問過他叫什麼？':F!==3?'提示：那十一本小冊子，不要賣，也不要放回箱子。':'試試看，把那個人的名字，說給他聽。');
  const jn=['沒辦成','還給本人','交上去'];
  const p=UI.open(`<div class="endt"><img src="${ART.face(E[1],E[2])}" alt=""><div><p>第五章結尾</p><h2>${E[0]}</h2></div></div><p style="font-size:19px">${E[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">秘密去向</h2>${J5.map(k=>`<div class="pur"><span>${CAST[RING[k]].name}：${TAG[RING[k]]}</span><b>${k in J?jn[J[k]]:'還在流動'}</b></div>`).join('')}<div class="pur"><span>你正眼看過清潔人員</span><b>${D.see||0} 次</b></div><h2 style="font-size:21px">本週薪資單</h2><div class="pay"><p><span>姓名：${F===2?'小郭':esc(G.name)}</span><b>保管員</b></p>${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>${net<0?'倒欠公司':'實領'}</span><b>${Math.abs(net)}</b></p><small>公司備註：本公司目前沒有名字，薪水暫時不知道該由誰發。</small></div></div>
  <div><h2 style="font-size:21px">留任考績</h2><div class="grade"><b>${R}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${k==='guo'?(D.nmd?'郭安':'清潔人員'):CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">23:58，最後一封信</h2><div class="quote" style="font-size:22px">問「她拆鋼琴那年，是誰叫她彈的」那封信，不是我寄的。我的帳號，還有別人在用。</div><h2 style="font-size:21px">下一章：最後一堂課</h2><p>若頤找到了一顆琴鍵，還差八十七顆。有人把其他的，一顆一顆，寄到了公司。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="nx">進入最終章</button><button class="big b2" id="x">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  return new Promise(r=>{p.querySelector('#x').onclick=()=>{UI.shut();r();};p.querySelector('#nx').onclick=()=>{UI.shut();r('next');};});
}
];
/* 正眼看過清潔人員幾次 */
function see(){G.d.see=(G.d.see||0)+1;}
async function askName(){G.d.nmd=1;see();st({sa:4});await nar('他停了很久。拖把在地上，慢慢寫了兩個字。');await sao('很久沒有人問了。','n');await nar('水乾得很快。你只來得及看見後面那個字：「安」。');}
