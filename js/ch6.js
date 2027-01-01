/* 第六章：最後一堂課（劇本＋流程）。改台詞改這個檔就好 */
Object.assign(EV,{
  cod:['八十六張到付單','寄件人沒有寫。郵資一顆三十五，收件的人自己付'],
  tape:['一支錄音筆','同事們的真話，都在裡面。有的還有呼吸聲'],
  vtr:['Vivian 的第一句真話','「那個提案很爛。我每次都知道。」'],
  last6:['第八十八顆琴鍵','羅曼麗八歲那年，按錯的就是這個音']
});
/* 跟著彈：先聽，再照順序按。亮哪裡就按哪裡，聽不到聲音也能玩 */
UI.keys=(h,tip,rounds,base=60)=>new Promise(r=>{let i=0,k=0,miss=0,lock=true;const N=[0,2,4,5,7];
  const p=UI.open(`<h2>${h}</h2><p>${tip}</p><div class="kst"></div><div class="kys">${N.map((_,j)=>`<button data-k="${j}" aria-label="第 ${j+1} 鍵">${j+1}</button>`).join('')}</div>`);
  const b=[...p.querySelectorAll('.kys button')],s=p.querySelector('.kst'),alive=()=>p.isConnected;
  const msg=t=>s.textContent=`第 ${i+1}／${rounds.length} 段　還能錯 ${1-miss} 次　${t}`;
  const hit=(j,c='on')=>{b[j].classList.add(c);SND.note(base+N[j]);setTimeout(()=>b[j].classList.remove(c),300);};
  const demo=()=>{lock=true;k=0;msg('先聽…');rounds[i].forEach((j,n)=>setTimeout(()=>{if(alive())hit(j);},600+n*520));setTimeout(()=>{if(!alive())return;lock=false;msg('換你按');},600+rounds[i].length*520);};
  const end=w=>{lock=true;setTimeout(()=>{if(!alive())return;w?SND.ok():SND.bad();UI.shut();r(w);},600);};
  b.forEach((e,j)=>e.onclick=()=>{if(lock)return;if(j!==rounds[i][k]){hit(j,'no');if(++miss>1)return end(false);return demo();}
    hit(j);if(++k===rounds[i].length){if(++i===rounds.length){i--;return end(true);}lock=true;setTimeout(()=>{if(alive())demo();},500);}});
  demo();});
/* 刪去法：每條線索，點掉「不可能」的那個人 */
UI.who=(h,tip,sus,clues)=>new Promise(r=>{let i=0,miss=0;const out={};const draw=()=>{const p=UI.open(`<h2>${h}　${i+1}／${clues.length}</h2><p>${tip}　還能錯 ${1-miss} 次</p><div class="quote"><span>${esc(clues[i][0])}</span></div><div class="sus">${sus.map(([id,t])=>`<button data-s="${id}" ${out[id]?'disabled':''}><img src="${ART.face(id,out[id]?'d':'n')}" alt=""><b>${CAST[id].name}</b><span>${esc(t)}</span></button>`).join('')}</div>`);
  p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(b.dataset.s===clues[i][1]){out[b.dataset.s]=1;SND.get();if(++i===clues.length){UI.shut();return r(true);}}else{SND.bad();if(++miss>1){UI.shut();return r(false);}}draw();});};draw();});

const q3=C.q3,J6=['ye','pao','du','ai','zhe','qiu'];
const TP={ye:'母親節驚喜名單',du:'探病的租花',qiu:'同仁急難捐款箱',pao:'喪禮上的來電',ai:'四十一種白',zhe:'把雲端搬下來'};
const H6=()=>{const h={...H5};if(own())delete h.gao;return h;};
const own=()=>!!(G.c5&&G.c5.d&&G.c5.d.F===3), knew=()=>!!(G.c5&&G.c5.d&&G.c5.d.nmd);
async function crack6(){G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。你走到「幸福企業」的獎牌前面，把它翻過來，看背面的價錢。');
  await you('一面三千二，買七送一！我們連第八年的幸福，都已經買好了！','a');
  await nar('有人在你背後鼓掌。你回頭，是感應式的給皂機。');
  st({mo:10,bo:-5,ma:-10});G.s.sa=30;UI.stats();UI.close();}
/* Vivian 的真話：只會說一次。問了，就在週四；沒問，就在直播上 */
async function truth(live){G.d.VT=1;
  await nar('Vivian 的嘴巴已經擺好「很」的形狀了。可是沒有聲音。');
  await viv('那個提案很爛。','n');if(live)LIVE.say('？？？','她說了','快錄');
  await yi('……妳說什麼？','o');await viv('很爛。我每次都知道。','n');
  await yi('每次？','n');await viv('六年，四十七個。有一個是空白的，妳忘記存檔。我也說很棒。','d');
  await yi('那妳為什麼不早說！','a');await viv('妳問的是「很棒對吧」。','n');
  await nar('她把手上的抹茶放下來。六年來，第一次沒有幫若頤吹涼。');
  await viv('妳沒有問過我，好不好。妳也沒有問過我，好不好。','d');
  await yi('……這兩句，一樣。','n');await viv('不一樣。','n');
  got('vtr');st({yi:4,sa:6});}

const PH6=[
/* 0 貨到付款 */
async()=>{
  LIVE.off();OFF.machine(true);UI.clock('週一 08:50');if(!G.name)setName('');CAST.guo.name=knew()?'郭安':'？？？';const F=G.c5&&G.c5.d?G.c5.d.F:-1;
  await scene('第六章','最後一堂課',{...H5,gao:own()?[22.4,33,'l']:[22.4,30.6,'l'],man:[20.4,28.9,'d'],viv:[16.2,29.4,'r'],yi:[17.3,28.8,'d'],ye:[21.6,29.6,'l'],q2:[23.4,29.6,'l'],you:[18.6,31,'u'],jiang:[14.6,29.6,'r']},[18.5,29.6]);
  await nar(F===0?'新老闆只當了九天。他把公司的名字用兩倍價錢賣回給夫人，然後去睡了一場十一年份的覺。':F===3?'招牌又亮了。名字是借來的，借據壓在大廳的水晶牌下面，每個人都假裝沒看到。':F===2?'招牌又亮了。沒有花一毛錢。大家經過的時候，都把頭低一點。':'招牌又亮了。公司用自己的名字，一個月要付六千塊。夫人說，這叫念舊。');
  await nar('大廳地上，排著八十六個小紙盒。每一個都寫著：沈若頤　收。貨到付款，三十五元。');
  await jiang('郵差說，不付錢他不走。我先墊了。三千零一十。','d');await man('墊得好。小葉，記他的帳，員工私人包裹，占用大廳。','h');await jiang('那不是我的包裹啊！','o');await man('可是，是你簽收的。','s');
  await yi('為什麼紙盒是正方形的？我看到正方形，會有壓力。叫發明正方形的人，來跟我解釋。','a');
  await viv('太過分了！你們怎麼可以讓策略長，看到角！','a');await nar('Vivian 蹲下去，用指甲刀把八十六個紙盒的角，一個一個剪圓。剪不完的，她指了指旁邊的同事。');await viv('你們剪呀。這是策略長的意思。指甲刀自己買喔。','h');
  if(own()){await nar('門口飄進蛋餅的味道。高正宇穿著圍裙，提著三大袋早餐。');await gao('二十三份蛋餅，一千一百五。先收錢。','n');await man('高正宇。你回來了。','h');await gao('我是送餐的。您那份，沒有放蔥。','n');await nar('夫人伸手要拿。他先把手掌，攤在她前面。五十塊。');OFF.emote('man','…');}
  else{await gao('夫人！臣，回來了！','h');await man('你不是被我開除了？','n');await gao('臣以無薪志工身分，應徵臣自己的職位！臣還帶了自己的椅子！','h');await man('椅子放倉庫，按坪收租。','s');await gao('謝夫人收留！','h');
    await nar('他轉過身，腰就直了。他用鞋尖，指著地上一個漏剪的紙盒。');await gao('你！夫人的地上，有角！跪下去剪！','a');await q2('你不是志工嗎？','n');await gao('志工，也是夫人的志工！','a');await gao('零元之下，萬人之上！','s');await viv('你連薪水都沒有，還敢站我前面？','s');await gao('有價的，是下人。無價的，才是心腹。','s');await viv('……那我這個月也不領了！（想了一下）我是說，今天下午。','o');}
  UI.close();OFF.add('fang',18.5,33.4,'u');await OFF.walk('fang',18.5,32,50);
  await fang('打擾了。三百二十位家長，要求退費。一共一千四百萬。','n');await man('（紅著眼眶）方董，我們做教育的，不談錢。','d');await fang('不談錢，那就直接退。','n');await man('可以談。','h');
  await fang('我太太上完你們的「傾聽課」，回家就不跟我說話了。她說，她終於聽懂我在講什麼。','d');
  await fang('家長們投票了。週五，沈老師一家三口，自己上一次自己的課。全程直播。上得過，就不退。','n');
  await bo('那還不簡單！那門課，封面是我！','h');await man('我們家，天天都在上這門課。','h');await yi('我負責設計。我們先做一個 MVP。','n');await fang('MVP 是什麼？','n');await yi('Most Very 漂亮。你在外面沒有做過生意嗎？','s');
  UI.close();
  await snap('若頤轉過來，用一個紙盒敲你的頭。「你剛剛，是不是笑了？」','yi',[
    ['「MVP 是最小可行產品。」','替英文講一句話','所以我說你格局小。人家都做最大的，你在那邊最小。','s',{sa:6,yi:-5}],
    ['「策略長，您手上那一盒，也是正方形的。」','她會立刻放手','啊！……誰放到我手上的！是誰！','a',{sa:7,yi:-4}],
    ['把頭低下去，讓她敲第二下','不頂嘴，不扣錢','嗯。這個頭的形狀，比較好敲。','h',{yi:4,sa:-6}]]);
  await nar('紙盒摔在地上，裂開了。滾出來的，是一顆白色的琴鍵。');OFF.shake(.004,180);
  await nar('若頤的手，停在半空中。她沒有罵人。整個大廳，第一次聽見她不說話的聲音。');
  await man('哪來的垃圾。貨到付款，真沒水準。','n');got('cod');UI.close();
},
/* 1 八十七顆 */
async()=>{
  UI.clock('週一 15:00');await scene('策略長室','八十七顆',{...H6(),yi:[4.5,5.4,'d'],viv:[6,5.8,'l'],you:[4.5,7.5,'u'],sao:[7.6,7,'l']},[4.5,6.2]);
  await yi('課程我想好了，叫「家教 3.0」。核心是去中心化。把爸爸去掉。','n');await viv('很棒耶！','h');await yi('再來要導入 AI。A 就是愛，I 就是我。愛我。','h');await viv('好深喔！人家起雞皮疙瘩了，你看！','h');
  await you('……那個是蚊子叮的。');await viv('蚊子也是聽到才來的呀。','s');
  await yi('冷氣太安靜了，我沒辦法思考。Vivian，去叫它吵一點。','a');await viv('好喔！（轉身）你們兩個，過來，站在出風口，用嘴巴吹。策略長要有風的聲音。','h');OFF.walk('viv',4.7,9.6,90).then(()=>OFF.hide('viv'));UI.close();
  await nar('門關上了。若頤把紙盒一個一個拆開。她沒有叫你幫忙，也沒有叫你走。');
  await nar('她沒有看編號，就把琴鍵排好了。白的，黑的。一整張長桌，加上她包包裡那一顆，八十七顆。');
  await yi('鋼琴有八十八鍵，本來就是設計過度。我當年，是在幫它瘦身。','s');await you('那您怎麼記得，每一顆的位置？','n');await yi('……我記性好，不行嗎。','n');UI.close();
  const w=await UI.keys('她教你按的那一段','她隨手按給你看。亮起來的鍵，照順序按一次。一共三段。',[[2,1,0],[2,1,0,1],[2,1,0,1,2]]);
  if(w){G.win++;st({yi:8,sa:6});await yi('……第三個音，你按得太快。','n');await you('對不起。');await yi('我沒有在罵你。','n');await nar('她自己也嚇了一跳。她很少需要解釋這件事。');}
  else{st({yi:-3,sa:-3});await yi('你的手指，是租來的嗎？','s');await nar('她罵完，還是把那一段，又按了一次給你聽。慢了一點。');}
  await nar('按到中間，少了一個音。桌子中央空著一格，剛好一根手指寬。');
  await yi('少一顆。你去找，是誰寄的。找到了，叫他把最後一顆交出來。','n');await you('找到以後，要跟他說什麼？');await yi('……叫他不要再寄到付了。很丟臉。','d');
  UI.close();await nar('走廊上，兩個同事對著牆壁吹氣。Vivian 拿著碼表。');await viv('不要停喔。昏倒的話，往左邊倒，右邊是地毯。','h');UI.close();
},
/* 2 誰寄的 */
async()=>{
  UI.clock('週二 09:30');await scene('資訊部','誰還在用那個帳號',{...H6(),zhe:[40,18.9,'u'],you:[41,18.9,'l'],wei:[38.9,18.4,'r']},[40.4,17.8]);
  await zhe('前任的帳號，我查了。他自己只寄到 23:50。他說，他要趕末班車。','n');await zhe('可是每一封，都是 23:58 寄的。有人在他下班以後，坐下來，繼續寫。','n');
  await you('「她拆鋼琴那年，是誰叫她彈的」，也是這個人寄的？');await zhe('對。而且他打字很慢。這一句，打了四十分鐘。','d');
  await zhe('包裹的寄件單，也是用這個帳號印的。能碰到這個帳號的，只有四個人。','n');UI.close();
  const w=await UI.who('誰寄的琴鍵','每次一條線索。把「不可能」的那個人點掉。',[['wei','稿子都用手寫，連開機都要叫人'],['bo','每晚十一點，在家直播朗讀自己的書'],['viv','字很可愛，句號都畫成愛心'],['man','每晚留到十二點，說是在看報表']],[['「帳號要自己登入，信是一個字一個字打的。」','wei'],['「23:58 那個時候，寄信的人坐在公司裡。」','bo'],['「寄件單上的句號，是很小的圈。筆壓很重，紙都穿了。」','viv']]);
  G.d.WH=w?1:0;
  if(w){G.win++;st({sa:6});await nar('只剩下一個人。你看著那張臉，又看了一次寄件單。');await zhe('……不可能吧。','o');await zhe('她要是心軟，防毒軟體會跳出來。','n');await you('先不要跟別人說。');await zhe('收到。……這一次，是我本人說的。','n');}
  else{st({sa:-4,yi:-3});await nar('你還在想，門外已經傳開了。版本有三個，每一個的兇手都是 Vivian。');await viv('誰說是我的！我連自己的電費，都捨不得寄到付！','a');await nar('大家安靜了一下。這一句，聽起來太像真的了。');await zhe('那就只剩一個人了。……我不敢念出來。她的名字，會自動通知她。','o');}
  UI.close();await nar('抽屜裡的錄音筆亮著紅燈。阿哲把它推到你面前。');
  await zhe('週五的直播，大螢幕是你控制的。你要播什麼，我都不會知道。','n');await zhe('大家說，有些東西想交給你。你去走一圈。','n');got('tape');UI.close();
},
/* 3 真話 */
async()=>{
  G.d.J=G.d.J||{};const J=G.d.J,first=!Object.keys(J).length;
  const near=async(id,x={})=>{UI.close();await UI.fade(true);const a=H5[id];OFF.cast({...H6(),you:[a[0]+1.4,a[1]+1,'l'],...x});OFF.look(a[0]+.6,a[1]+.6,0);await UI.fade(false);};
  const up=async()=>{UI.close();await UI.fade(true);OFF.cast({...H6(),man:[22.8,5.2,'d'],you:[22.8,7.4,'u']});OFF.look(22.8,6,0);await UI.fade(false);};
  const TK={
  ye:['小葉把檔案存在一個叫「食譜」的資料夾裡。','剪掉小葉的聲音，留下夫人的',
    async()=>{await ye('夫人說要辦母親節驚喜，叫我列出誰懷孕了。我還畫了愛心。','h');await you('驚喜是什麼？');await ye('資遣。趕在她們自己說出來以前，就不算知道呀。','n');await ye('有一個來問我，要不要先跟夫人報喜。我說，要。','d');},
    async()=>{await near('ye',{viv:[31.8,18.2,'l']});const w=await UI.stealth('viv','剪掉她的聲音','Vivian 沒在看時按住，她轉頭前放開。進度滿了就得手。');if(w){await ye('我聽了一遍。沒有我，這段話比較好聽。','n');await ye('那個人生了，女兒。她還寄了油飯給我。……我沒有吃。','d');}else{await ye('你把我剪掉的地方，剛好拼成「我、最、愛、開、除」。','o');await ye('重來啦！雖然沒有錯！','a');}return w;},
    async()=>{await up();await man('母親節，我也收過康乃馨。','h');await man('這個檔案，買斷。小葉的心，也一起買斷。她今年的年假，拿來還。','s');await near('ye');await ye('夫人說我有心事，叫我每天寫一篇交給她。要押韻。','h');}],
  pao:['大砲的手機裡，有一通十一分鐘的電話。','把客戶的個資消音，只留下策略長',
    async()=>{await pao('客戶他爸過世。策略長叫我打去靈堂，問他續不續約。','n');await pao('我說人家在守靈。她說：「那他現在，不是剛好有空？」','d');await you('你打了？');await pao('打了。他續了兩年。他說，謝謝我來問候他爸。','d');},
    async()=>{await near('pao');const w=await UI.sort('消音','這一句，要消音，還是留下？每句五秒，答對四句過關。','消音','留下',[['「我爸，叫陳金水。」',0],['「問他兩年有沒有打折。」',1],['「靈堂在民生路九號。」',0],['「哭，也是一種需求。」',1],['「我的電話是零九一二……」',0]],4);if(w){await pao('客戶的名字，一個字都沒有漏。','n');await pao('我把合約退給他了。獎金也退了。公司說，獎金可以退，稅不行。','d');}else{await pao('你把策略長消掉了，留下陳金水！','o');await pao('聽起來變成是他爸打來續約的！','a');}return w;},
    async()=>{await up();await man('在靈堂還能續約？叫他開一門課。','h');await near('pao');await pao('我要當講師了！課名叫「悲傷是最好的時機」！','h');await pao('第一堂的案例，是我自己家。他們說，這樣比較有感染力。','d');}],
  du:['杜老師有一段影片，鏡頭一開始是歪的。','按住剪輯點，把她媽媽的臉剪掉',
    async()=>{await du('我媽住院，夫人帶著攝影師來探病。花好大一束，她還替我媽梳頭。','n');await du('拍完，她把花抱走了。花是租的，超過一小時，要加錢。','d');await you('梳子呢？');await du('也是。','n');},
    async()=>{await near('du');const w=await UI.timing('剪輯','指針進到綠色區域，就按下去。剪好三刀就成功。','剪！');if(w){await du('剪得很乾淨。只看得到夫人的手，還有花上面的租賃標籤。','n');await du('我媽問，那個來梳頭的小姐，什麼時候再來。她說，她的手很輕。','d');}else{await du('對不起，你剪掉的是夫人。現在看起來，是我媽自己長出一束花。','n');await du('……我媽看了，笑了好久。這個版本，可以留給我嗎？','h');}return w;},
    async()=>{await up();await man('我那天很美。這段，拿去當形象影片。','h');await near('du');await du('夫人說，續集要再拍一次。叫我媽，先不要出院。','d');}],
  ai:['小艾的檔案一共四十一個，檔名都叫「最終」。','找出對話裡的破綻，做成對照圖',
    async()=>{await ai('策略長退了我四十一版。她說，這個白，不夠白。','a');await ai('我去她房間看。她的螢幕，從頭到尾沒有開。','n');await you('那她在看什麼？');await ai('看她自己。黑畫面會反光嘛。她說：「嗯，這版的人，比較好看。」','s');},
    async()=>{await near('ai');const w=await UI.spot('不懂裝懂','策略長的這段評語，有一處證明她沒有打開螢幕。點出來，只有一次機會。',['這個白，','要再有溫度，','要有品牌高度，','右下角的電源燈','也太紅了，','跟我的理念不合。'],3,'words');if(w){await ai('對！她嫌的是電源燈！','h');await ai('我還真的改了。第三十八版，我把整張圖的紅色都拿掉了。連愛心都是灰的。','d');}else{await ai('那一段是我寫的啦！我現在講話，已經跟她一樣了嗎？','o');await nar('她去洗手間，照了很久的鏡子。');}return w;},
    async()=>{await up();await man('四十一版都有存？那都是公司的資產。叫她按版付儲存費。','n');await near('ai');await ai('一版二十，八百二。策略長還問，為什麼沒有第四十二版。','d');}],
  zhe:['阿哲錄到的聲音裡，有很大的雨聲。','還原被雨聲蓋掉的那一段',
    async()=>{await zhe('颱風那天，策略長說雲端的資料會淋濕，叫我把雲端搬下來。','n');await zhe('我說，雲端不在天上。她說，那你上去確認。','n');await zhe('我在頂樓站了兩個小時。Vivian 在樓下，用對講機問我，有沒有看到。','d');},
    async()=>{await near('zhe');const w=await UI.keys('還原音檔','聲音變成了五個頻道。看亮起的順序，照著按一次。一共兩段。',[[0,3,1],[4,2,0,3]],55);if(w){await zhe('聽到了。「他感冒的話，不准請假。那是他自己沒把雲蓋好。」','n');await zhe('原來那天有人在下面，喊我下來。喊了十幾次。我以為是雨聲。','d');}else{await zhe('只剩下雨聲了。……也好。雨聲，比較不會罵人。','n');}return w;},
    async()=>{await up();await man('他在頂樓站了兩個小時，沒有打卡？那是曠職。','s');await near('zhe');await zhe('被扣了兩小時。還有一筆「頂樓景觀使用費」。','n');}],
  qiu:['邱姐把一張收據，夾在她的第二本帳裡。','趁沒人，把正本換出來',
    async()=>{await qiu('去年有位同仁開刀，夫人發起捐款。大家捐了十八萬六。','n');await qiu('交到他手上，六千。跟夫人合照一張，扣八百。','n');await you('剩下的呢？');await qiu('買了一面匾：「大愛無私」。掛在她的浴室。','n');},
    async()=>{const g=own()?'viv':'gao';await near('qiu',{[g]:[14.6,18.8,'l']});const w=await UI.stealth(g,'換出收據正本',`${CAST[g].name}沒在看時按住，${g==='gao'?'他':'她'}轉頭前放開。進度滿了就得手。`);if(w){await qiu('二十年了，第一次有一張紙，離開這個房間。','n');await qiu('那位同仁，後來把六千還了回來。他說，還有人比他更需要。夫人拿去補了匾的運費。','d');}else{await qiu('你拿到的，是我的午餐發票。','n');await qiu('……我一個人吃三人份的事，請不要播出去。','d');}return w;},
    async()=>{await up();await man('邱姐跟了我二十年。她應該知道，浴室很潮，匾要換新的。再募一次。','h');await near('qiu');await qiu('捐款箱又擺出來了。這次的主題，叫「幫助邱姐」。我沒有生病。','n');}]
  };
  const DN={ye:['「錄音筆拿遠一點喔，它聽到我的聲音會自首。」'],pao:['「週五我要坐第一排！有便當嗎？沒有？那我坐第二排。」'],du:['「週五我當老師，他們三位當學生。我已經先寫好道歉信了，三封。」'],ai:['「直播背景我做好了。白的。我現在看到白色，會耳鳴。」'],zhe:['「收到。……這句是程式說的。前面那句，也是。」'],qiu:['「一千四百萬，公司付不出來。但是付不出來的樣子，我們可以做得很漂亮。」'],wei:['「我寫了三十年教養。週五那堂課，是我第一次想做筆記。」'],jiang:['「三千零一十，還沒還我。夫人說，她也很替我心疼。」'],machine:['咖啡機旁邊貼了一張新公告：「本機即日起改收情緒價值。請先稱讚它。」'],ex:['「週五要直播一家人相處。我投保了。」','「我把孩子帶來看，讓他知道，自己家其實還好。」','「聽說考不過要退費。我們的薪水，可不可以也考一下？」']};
  UI.clock('週二 14:00');await scene('真話，請小聲交出來','週二到週四',{...H6(),you:[18.5,23.4,'u']},[18.5,23]);
  if(first){await nar('全公司都知道你有一支錄音筆。經過你的時候，每個人都突然開始讚美老闆，講完，再偷偷塞給你一張紙條。');UI.close();}
  for(;;){const n=Object.keys(J).length;if(n>=4)break;UI.clock(['週二 14:00','週三 10:00','週三 15:00','週四 10:00'][n]);
    const id=await roam(`收集四段真話，週五可以播。還有 ${4-n} 個時段`,J6.filter(k=>!(k in J)),false);
    if(id!=='machine'&&!id.startsWith('ex'))OFF.face(id,facing(id));
    if(!TK[id]||id in J){await chat(id,DN);continue;}
    const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);const [q,h,intro,help,sab]=TK[id];await intro();
    const a=await UI.ask(q,[[h,'幫助他，要動手。週五可以播'],['連同他的名字，賣給夫人','陷害他，獎金五百'],['先不管','不花時段，等一下可以再來']]);UI.close();if(a===2)continue;
    if(a){await sab();J[id]=2;G.tr[id]=1;G.dirt++;st({mo:-4,ma:5,sa:-6});UI.float('+500','got');}
    else{const w=await help();UI.close();if(w){J[id]=1;G.hp[id]=1;G.fh++;G.win++;st({mo:4,sa:4});UI.float('收進錄音筆','got');}else{J[id]=0;OFF.shake();st({sa:-6});}}
    UI.close();SAVE.put();await crackCheck();
    if(Object.keys(J).length<4){await UI.fade(true);OFF.cast({...H6(),you:[18.5,23.4,'u']});OFF.look(18.5,23,0);await UI.fade(false);}
  }
  UI.goal('');OFF.mark([]);
},
/* 4 很棒對吧 */
async()=>{
  UI.clock('週四 17:00');await scene('會議室','彩排',{...H6(),...(own()?{}:{gao:[36.4,5.4,'r']}),yi:[39,3.2,'d'],viv:[40.6,3.6,'l'],man:[36.6,4.2,'r'],bo:[41.6,5.2,'l'],you:[39,7.6,'u']},[39,5]);
  await yi('家教 3.0，第一頁。我們要把家長，下架。','n');await yi('第二頁。小孩，改成訂閱制。不滿意，七天內可以退。','h');await bo('那我可以退嗎？','h');await man('退給誰？','n');
  await yi('第三頁，區塊鏈。每一個孩子的脖子，掛一條鏈子。這樣就不會走丟。','n');await nar('安靜了三秒。沒有人知道該從哪一個字開始害怕。');
  await man('（鏡頭亮了）我女兒，從小就有想法。媽媽永遠是妳的第一個觀眾。','h');await nar('攝影師說，好，收。');await man('這什麼東西。腦袋跟妳爸同一個廠牌。','s');
  if(!own()){await gao('夫人聖明！此案三頁，頁頁該斬！','a');await man('那是我女兒。','n');await gao('此案三頁，頁頁千古！','h');}
  await yi('麥克風有口水的味道。雷射筆的紅色，太紅。投影機一直在看我。','a');await viv('你們誰流的口水？站出來喔。沒有人站，就全部都算有。一人兩百。','h');await viv('策略長自己的？那不叫口水，那叫 IP。','h');
  await nar('散會以後，若頤還站在投影幕前面。光打在她臉上，「3.0」剛好落在額頭。她小聲地，問了每次都會問的那一句。');await yi('很棒對吧。','n');UI.close();
  const a=await UI.ask('她問的是 Vivian。Vivian 卻看著你。',[['「Vivian，妳自己覺得呢？」','六年來，沒有人這樣問過她'],['「很棒。」替她回答','大家都可以下班'],['「問鏡子比較快。」','頂嘴，扣一百五']],'viv');UI.close();
  if(a===0){st({sa:4});await truth(false);await yi('妳被開除了。','a');await viv('好喔。','n');await nar('Vivian 沒有走。若頤也沒有叫她走。投影機過熱，自己關了。');await yi('……那，要怎麼改？','d');await viv('不知道。我只會說很棒。別的，我也沒有練過。','d');await nar('兩個人蹲在投影機旁邊，誰也不會開。這是她們六年來，開過最久的一次會。');G.d.V=1;}
  else if(a===1){st({yi:6,sa:-6});await yi('對吧。我就知道。','h');await viv('（很小聲）……你學得好快。','n');await nar('你忽然發現，這兩個字，講起來真的一點都不會痛。');G.d.V=0;}
  else{G.d.sn=(G.d.sn||0)+1;st({yi:-8,sa:6});await yi('我問過了。鏡子也說很棒。','s');await yi('只是它說的時候，嘴型跟我一樣。','n');G.d.V=0;}
  UI.close();
},
/* 5 23:58 */
async()=>{
  UI.clock('週四 23:58');await scene('夫人室','二十三點五十八分',{man:[22.8,5.2,'d'],you:[22.8,8.4,'u']},[22.8,6]);
  await nar('全公司只剩一盞燈。羅曼麗戴著老花眼鏡，用一根手指打字。桌上有一個小紙盒，膠帶貼得很歪。');
  await nar('螢幕上，登入的名字是「前任特助」。游標停在一個句子後面，一直閃。');await nar('「妳小時候，彈得很」');await nar('後面沒有字。看起來，已經停很久了。');
  await OFF.walk('you',22.8,7.4,50);await man('（把螢幕關掉）誰准你進來的。夜間照明，一小時四十。','a');
  await you('八十六顆，是您寄的。');await man('公司清倉。放在我家二十一年，占位子。','n');await you('那為什麼寄到付？');await man('三千多塊的郵資，我為什麼要出？一個月扣三十五，大家都扣習慣了。','s');
  await nar('三十五元。跟那台琴的分攤，同一個數字。全公司替她付了二十一年，最後一期，扣的是你。');
  await you('她一直以為，您把它丟了。');await man('我是叫人丟了。','n');await man('半夜下去，又一顆一顆撿回來。我穿著睡衣。管理員還問我，要不要幫忙。','d');await man('我跟他說，我在找耳環。','n');
  await nar('她打開那個紙盒。裡面是一顆白鍵，中間有一道很淺的指甲印。');await man('八歲檢定，我按錯的，就是這個音。九十九分。','d');await man('我媽問我，那一分去哪裡了。我找了五十年。','n');
  await man('後來，她也按錯。同一個音。……我就在旁邊，問了一樣的話。','d');
  await you('這些話，您可以跟她說。');await man('我跟她說過很多話。','n');await man('都是說別人的。用公司的信箱。用離職的人。','d');UI.close();
  const a=await UI.ask('她把最後一顆推過來一點，又拉回去一點。',[['「這一顆，我幫您送。」','不收錢'],['「明天的課，我想播這一段。」','你的錄音筆，剛才就開著'],['「三萬。我今天沒有來過。」','她最聽得懂的一句']],'man');G.d.L=a;UI.close();
  if(a===0){st({ma:8,sa:10});await man('……不要說是我寄的。','n');await you('那要說是誰？');await man('隨便。說是廠商。','n');await nar('她把琴鍵放在你手上，按了一下，像在確認它還會不會響。');await man('郵資三十五。你要跟她收。','n');got('last6');}
  else if(a===1){G.dirt++;st({ma:-15,sa:-10});await nar('她看著那支筆上的紅燈，看了很久。然後，她整理了一下頭髮。');await man('從哪一句開始錄的？','n');await you('「夜間照明」。');await man('那我穿睡衣那一段，聲音要修得年輕一點。','s');await nar('她把琴鍵收回抽屜，鎖上。鑰匙轉了兩圈。你錄到了全部。你也沒有拿到那一顆。');}
  else{G.dirt++;st({ma:6,sa:-14});UI.float('+30000','got');await man('懂事。','h');await nar('她開支票的手很穩。跟你談錢的時候，她整個人都鬆了一口氣。');await man('你看，這樣多好。我們兩個，都不用難過。','h');await nar('那顆琴鍵被她拿來壓支票。壓完，順手掃進了垃圾桶。');}
  UI.close();
},
/* 6 最後一堂課 */
async()=>{
  const D=G.d,J=D.J||{},ow=own();UI.clock('週五 15:00');
  await scene('最後一堂課','週五 15:00，大廳，直播中',{ye:[21.6,29.7,'l'],du:[18.5,28.3,'d'],bo:[16.4,29.2,'d'],man:[17.8,29.5,'d'],yi:[19.4,29.5,'d'],viv:[20.6,30.1,'l'],gao:ow?[23,31.2,'l']:[15.4,30.1,'r'],fang:[17.4,31.6,'u'],q1:[16.4,31.7,'u'],q2:[20.2,31.6,'u'],q3:[21.4,31.6,'u'],you:[22.8,28.8,'l'],guo:[13.6,30,'r'],jiang:[23,30.2,'l'],wei:[14.4,28.7,'r']},[18.5,29.7]);
  OFF.look(18.5,29.7,0);LIVE.on(3200);LIVE.say('來看有教養的一家','前排嗑瓜子','四千八的課免費看');
  await du('各位同學好。我是老師，杜……對不起。','n');await fang('老師，不用道歉。','n');await du('對不起。','d');
  await bo('這張椅子好小喔！是給小孩坐的嗎？','h');await du('這是您規定的尺寸。您說，坐得不舒服，才會珍惜站著的時候。','n');
  await man('（對著鏡頭）今天，我們不是老闆，只是一家人。','h');await nar('她說話的時候，手在桌子下面，把若頤的椅子往鏡頭外推了三公分。');
  if(ow)await gao('蛋餅，現在只剩五份。','n');else{await gao('報告！夫人那一份考卷，臣願意代寫！','h');await du('這是親子課。','n');await gao('臣，願意代親！','h');LIVE.say('這位是誰','代親哈哈哈哈');}UI.close();
  await du('第一題，沈爸爸。請說一段關心孩子的話，但是不能提到「我」。一說到，就按鈴。','n');UI.close();
  const w=await UI.timing('按鈴','他一說「我」，指針就會進到綠色區域。按下去，按中三次就成功。','叮！');
  if(w){G.win++;st({sa:5});await bo('若頤啊，我','h');await nar('叮。');await bo('若頤，妳小時候，我','h');await nar('叮。');await bo('若頤……','n');await nar('他張著嘴，想了二十秒。把「我」拿掉以後，他沒有下一個字。');LIVE.set(9800);LIVE.say('空白鍵','我爸也是','安靜得好可怕');}
  else{st({sa:-3});await bo('我我我！我講了三次，都沒有響！','h');await bo('可見，我講的都是孩子！','h');await nar('家長席上，有人默默把退費單上的金額，改大了一點。');}
  UI.close();
  /* 第二、三題：你控制大螢幕 */
  const ask=async(q,who,ks)=>{const k=ks.find(k=>J[k]===1),O=[['播公司做的溫馨影片','夫人事先交給你的'],['不播。螢幕全黑','讓她自己回答']];if(k)O.push([`播出「${TP[k]}」`,'錄音筆裡的真話']);const a=await UI.ask(q,O,who);UI.close();return a===2?k:a;};
  await du('第二題，沈媽媽。請向一個人道歉，不能用「如果」。','n');await man('如果','h');await du('夫人。','n');await man('……我很遺憾，有人這麼容易受傷。','h');UI.close();
  let r=await ask('全場轉頭看大螢幕。控制器在你手上。','man',['ye','du','qiu']);D.r2=r;
  if(r===0){st({ma:8,sa:-5});await nar('影片裡，羅曼麗在田裡扶起一位跌倒的老奶奶。同一位老奶奶，在三個鏡頭裡跌倒了三次。');LIVE.say('奶奶還好嗎','第三次有笑場');}
  else if(r===1){st({sa:3});await nar('沒有影片，沒有音樂。她對著鏡頭笑，笑了十四秒。第十五秒，她的臉開始不知道該怎麼辦。');LIVE.say('她在當機','誰去重開');await man('……我女兒，有什麼好哭的，我都給她了。','n');await du('那是埋怨，不是道歉。','n');await du('……對不起。','d');}
  else{D.pl=(D.pl||0)+1;st({ma:-12,mo:10,sa:6});LIVE.set(26000);
    await nar({ye:'大螢幕傳出夫人的聲音：「名單列好了嗎？趕在她們自己說以前。這樣，就不算知道。」',du:'畫面裡，一雙很溫柔的手在替病人梳頭。然後有人喊卡。那雙手把花抱走，連花瓶的水都倒掉了。',qiu:'一張收據，放大到四公尺。募款十八萬六，實付六千。備註：匾額一面，浴室用。'}[r]);
    LIVE.say('退費','我捐過那個箱子','她還在笑');OFF.emote('man','＃');await man('（紅著眼眶）這是剪接的。真正的我，比這個更心痛。','d');await nar('她用手帕按了按眼角。鏡頭拉近，手帕是乾的，上面別著洗衣店的號碼牌。');if(!ow)await gao('放肆！關掉！夫人浴室的事，豈容你們看見！','a');if(!ow)await man('……你先不要幫我。','n');}
  UI.close();
  await du('第三題，沈同學。請說出一件，妳不會的事。','n');await yi('我不會的事？','n');await yi('我不會……輸。','s');await du('這是優點。','n');await yi('我不會煮飯，因為火的設計有問題。我不會開車，因為路太窄。','a');await yi('題目出得很爛。這支筆也很爛。今天的重力，也特別重。','a');LIVE.say('重力躺著也中槍','她怪了三件事');UI.close();
  r=await ask('若頤用下巴指著大螢幕：「放我的。放好看的那個。」','yi',['pao','ai','zhe']);D.r3=r;
  if(r===0){st({yi:8,sa:-5});await nar('影片裡，若頤在白板前揮手，字幕寫著「願景」。白板上的字，是反的。沒有人告訴過她。');LIVE.say('願景是什麼','她拿的筆沒開蓋');}
  else if(r===1){st({sa:3});await nar('螢幕黑著，映出她自己。她照習慣，對著它撥了撥頭髮。撥到一半，她發現三百二十個人，都在看她撥。');await yi('……不要一直看我。','n');}
  else{D.pl=(D.pl||0)+1;st({yi:-10,mo:10,sa:6});LIVE.set(48000);
    await nar({pao:'喇叭傳出若頤的聲音：「他爸走了？那他現在，不是剛好有空？」接著是靈堂的誦經聲，和大砲的那一句「不好意思」。',ai:'四十一張白色的圖，同時亮起來。每一張下面，都有她的評語。最後一格，是她在黑螢幕前撥頭髮。',zhe:'颱風聲裡，若頤說：「他感冒的話，不准請假。那是他自己沒把雲蓋好。」'}[r]);
    LIVE.say('？？？','她是認真的','我笑不出來');await yi('那是……那是 Vivian 翻譯錯了！','a');await viv('妳講的是中文。','n');await nar('第一次，Vivian 沒有接住她丟過來的東西。它掉在地上，全場都聽見了。');}
  UI.close();
  if(!D.V){await yi('我的提案，才是今天的重點！家教 3.0！Vivian，妳跟他們說，很棒對吧！','a');await truth(true);LIVE.set(61000);UI.close();}
  else{await yi('Vivian，我可以說嗎？','n');await viv('說呀。很爛，可是是妳寫的。','n');await nar('若頤把「家教 3.0」折起來，放進口袋。口袋太淺，掉了出來。她看了一眼，沒有叫人撿。');UI.close();}
  await fang('時間到了。大家等的，不是影片。最後一題，沒有寫在課本上。','n');await nar('三個人坐在三張小椅子上，誰也不看誰。大廳很靜。控制器、錄音筆、門，都在你旁邊。');
  const O=[['播出公司的《幸福一家人》完整版','一千四百萬，可以不用退'],['把錄音筆接上去，全部播出，不剪','每一段，每一個名字'],['把控制器放下：「下班了。要走的，跟我走。」','現在是週五，下午三點四十分']];if(D.L===0)O.push(['把那顆琴鍵，放到若頤手上','郵資三十五元']);
  const a=await UI.ask('全場第三次，看向你。',O,'you');D.E=a;UI.close();
  if(a===0){st({ma:15,bo:15,yi:10,sa:-18});await nar('音樂很大聲。畫面上，一家三口在草地上奔跑。三個人，是分三天拍的。');LIVE.say('好感人','我哭了','原來是誤會');await fang('……我太太說，她看哭了。那就，不退了。','n');await man('（對著鏡頭）家，就是最好的課堂。','h');LIVE.off();await nar('直播一關，三張小椅子同時空了。');await man('那個老師，臉太苦。換掉。','n');await yi('椅子也燒掉。它看過我。','a');await bo('我剛剛有沒有很帥？','h');if(!ow)await gao('（掃著地）三位聖上，慢走！','h');}
  else if(a===1){G.dirt++;st({mo:-5,ma:-20,yi:-20,bo:-20,sa:-8});LIVE.set(210000);OFF.shake(.01,500);await nar('你按下播放。夫人的，若頤的，沈老師的。然後，是大家的。小葉報喜的那一句。大砲在靈堂的那一句。沒有一個人來得及遮住臉。');LIVE.say('全公司都有份','停','拜託停');await fang('全額退費。今天。','a');
    await man('是妳的提案！','a');await yi('是妳的錄音！','a');await bo('是我的書！……不是，是魏叔寫的！','o');await nar('招牌熄滅的時候，三個人還在比誰的錯比較小。他們第一次，吵得這麼公平。');LIVE.off();await ye('……你怎麼連我的，也播了？','d');}
  else if(a===2){const h=Object.values(J).filter(v=>v===1).length;D.H=h;st({mo:20,sa:20});await nar('沒有人動。大家都在等，看誰先動。');
    if(h>=2){await du('……對不起。我想下班。','n');await nar('這是她這輩子，第一次道歉完，往門口走。');await OFF.walk('du',18.5,31,60);await pao('等我！我那一箱教材……算了，不要了！','h');await jiang('三千零一十，送你們！','h');await nar('門開著。二十三個人走出去，識別證一張一張，放在小葉的櫃檯上。放得很整齊。最後一張，是小葉自己的。');await man('你們走了，誰來當我的孩子！','a');await ye('夫人，您有一個呀。坐在您旁邊。','n');await guo('慢慢走。門，我扶著。','n');}
    else{await nar('你一個人走到門口。你回頭，大家都低著頭，看自己的手機。直播上，每個人都看見了自己沒有站起來。');await ye('……識別證，要繳回喔。押金不退。','d');await you('我知道。');await nar('外面的陽光很刺眼。你不太確定，這個時間的太陽，原來是這個顏色。');}
    LIVE.off();}
  else{LIVE.say('那是什麼','琴鍵？');await nar('若頤低頭看著手心。白色的，中間有一道很淺的指甲印。');await yi('……誰給你的。','n');await nar('夫人在旁邊，很用力地看著鏡頭。鏡頭早就沒有在拍她了。');UI.close();
    const b=await UI.ask('「誰寄的？」她又問了一次。',[['「妳媽。八十六顆，都是半夜撿回來的。」','你答應過不說'],['「一位廠商。」','你答應過的']],'yi');D.S=b;UI.close();
    if(b===0){st({yi:15,ma:-5,sa:15});await man('他亂講！我是在找耳環！','a');await yi('妳那時候，不戴耳環。外婆說，不端莊。我記得。','n');await man('……','d');
      OFF.prop('piano',18.6,30.6);await nar('老江把舊琴架推了出來。二十一年，它一直在總務部的倉庫，財產標籤寫著「員工福利」。若頤把最後一顆，按進中間那一格。喀。');UI.close();
      const k=await UI.keys('七歲那一首','她起了頭，後面忘了。你幫她接上。照順序按，一共三段。',[[2,1,0,1],[2,2,2],[1,1,2,4]]);if(k)G.win++;D.k=k?1:0;
      await nar(k?'她彈得很慢。彈到中間，手指停在那個音上面。':'你按錯了，她也按錯了。彈到中間，她的手指停在那個音上面。');await nar('她按錯了。同一個音。跟八歲的羅曼麗，跟七歲的自己，一模一樣。');await nar('整個大廳，都看著夫人。夫人的嘴巴，已經張開了。');
      await man('那一分……','n');await nar('她沒有說完。她把手，放在琴鍵上。按下去的，也是錯的。');await man('……我也不會。','d');await yi('妳不是九十九分嗎？','n');await man('就差這一個音。沒有人教過我。都只有問我，去哪裡了。','d');
      await yi('那怎麼辦。','d');await nar('若頤轉過頭，看著最旁邊的杜老師。她的嘴巴動了很久，像在念一個外國字。');await yi('我不會。……請教我。','n');await du('……好。','h');await nar('杜老師沒有說對不起。');LIVE.say('嗚嗚','我也不會','那我不退了');LIVE.off();}
    else{st({ma:8,yi:4,sa:4});await yi('廠商？','n');await man('對，廠商。做事很隨便，還寄到付。','n');await nar('若頤看著夫人。夫人看著地板。她們兩個，眨眼的速度是一樣的。');await yi('……那請你跟廠商說。','n');await yi('收到了。','d');await man('我會……他應該，會知道的。','d');await nar('她把琴鍵握在手裡，握得很緊。沒有放進桌上的那一格。');LIVE.off();}
  }
  UI.close();
},
/* 7 第五十二號 */
async()=>{
  LIVE.off();const E=G.d.E,al=E===2&&G.d.H<2,out=E===2&&!al;UI.clock('下週一 08:40');CAST.q3.name='新來的';CAST.q3.role=out?'第 1 號員工':'第 52 號員工';
  await scene(out?'巷口，二樓':'大廳','下週一 08:40',{you:[18.5,28.6,'d'],q3:[18.5,31.8,'u'],...(E===1||out?{}:{ye:[21.6,29.7,'l']})},[18.5,29.8]);
  await nar(al?'你只是回來繳識別證。玻璃門開了，冷氣還是一樣香。沒有人抬頭，可是每個人都知道是你。':E===0?'大廳很亮，空氣裡有花香。「幸福企業」的獎牌換了一面新的，連續第八年。':E===1?'大廳的燈剩一盞。獎牌被搬走了，牆上留著七個比較白的方塊。':out?'新辦公室很小，沒有匾額。冷氣會滴水，所以每個人都知道彼此坐在哪裡。':'大廳的角落，多了一台很舊的鋼琴。旁邊貼著便條：「不用投錢。彈錯不用找。」');
  await OFF.walk('q3',18.5,30.2,50);await q3('您好！我今天第一天上班！請問，要去哪裡報到？','h');await nar('她的上衣有摺痕，是昨天才拆的。她對著每一樣東西微笑，包括你。');await nar('你突然想起來，你第一天站的，就是那個位置。');UI.close();
  const a=await UI.ask('她在等你開口。你要說的第一句話是',[['「你叫什麼名字？」','很短的一句'],['「那邊，站好。先別告訴我名字。」','聽起來好耳熟'],['「趁現在，門還開著。」','有人也這樣勸過你']],'q3');G.d.N=a;UI.close();
  if(a===0){st({sa:10});await q3('我叫林小滿。……第一次有公司，先問這個。','h');await you('小滿。早餐吃了嗎？');await q3('還沒！','h');await nar(own()?'你帶她去巷口。招牌只有三個字：高正宇。老闆看了她一眼，多打了一顆蛋。':'你把自己的蛋餅，分了一半給她。');}
  else if(a===1){st({sa:-15});await q3('好的！對不起！','o');await nar('她站得很直。你發現自己的下巴，是抬著的。你發現自己的手，正伸出一根手指。');await nar('玻璃門映出你的臉。你對著它，撥了撥頭髮。');}
  else{st({sa:5});await q3('可是，網路上說這裡很幸福。','n');await you('是我們自己寫的。');await q3('……那您為什麼還在？','n');await nar('你想了很久。這一題，也沒有寫在課本上。');}
  UI.close();CAST.q3.name='同事';CAST.q3.role='第二十位';
},
/* 8 結算 */
async()=>{
  LIVE.off();UI.close();$('#fade').classList.add('on');UI.clock('');UI.goal('');
  const D=G.d,J=D.J||{},E=D.E||0,ok=J6.filter(k=>J[k]===1).length,sb=J6.filter(k=>J[k]===2).length;
  const X=G.dirt>=4||D.N===1?['你也變了','you','s','升遷公告貼出來了，你的名字第一次沒有寫錯。你有了自己的位子，自己的椅子，和一個很會說「很棒」的助理。有一天，你嫌窗外的雲太白。助理立刻拿起電話，說：「這是長官的意思。」你聽著，覺得很順耳。']
    :E===3&&D.S===0?['我不會，請教我','yi','n','若頤每週三下午四點，跟杜老師學鋼琴。她怪過節拍器、怪過琴椅、怪過貝多芬。可是到了四點，她都會自己坐下來。夫人在門外聽，手上拿著一本報表，拿反了。那一分，後來沒有人再問過。']
    :E===3?['還差一顆','yi','d','桌上的八十七顆，若頤沒有收。第八十八顆，放在她的抽屜裡。每天晚上 23:58，公司會多出一封沒有寫完的信。她每一封都有讀。她從來沒有告訴寄件人，她知道是誰。']
    :E===2?(D.H>=2?['一起下班','du','h','新公司開在巷口二樓，一共二十三個人。第一次開會，大家不知道要先跟誰鞠躬，站了五分鐘，才一起坐下。會議開了十二分鐘就結束了。杜老師看著時鐘，問：「這樣，是可以的嗎？」']:['一個人下班','you','n','你的離職證明上寫著「個人生涯規劃」。你去吃了一碗麵，手機響了十七次，你一次都沒有接。第十八次，是小葉：「我只是想問，外面的太陽，真的是那個顏色嗎？」'])
    :E===1?['全部播出','ye','d','影片看了兩百一十萬次。公司倒了，三位老闆上了節目，題目叫「我們一家都是受害者」，夫人哭得很好看。小葉、大砲、小艾也被認出來了，一個都還沒有找到工作。真話是真的。你只是忘了，它也會打到旁邊的人。']
    :['體面收場','man','h','一千四百萬，一毛都沒有退。《幸福一家人》得了獎，獎盃放在大廳。三個主角一起上台，在後台分三間休息室。你坐在控制台後面，領到一個紅包，裡面是一張他們的簽名照。照片上的你，被修掉了。'];
  const PAY=[['本週薪資',6500],['錄音筆電池，自備',-90],['夜間照明，一小時',-40],['紙盒去角，指甲刀',-65],['擔任家庭成員背景，肖像費公司代收',-300]];
  if(sb)PAY.push([`賣出真話 ${sb} 段`,500*sb]);if(D.L===0)PAY.push(['郵資，未向收件人收取',-35]);if(D.L===2)PAY.push(['遮口費',30000],['遮口費之保密手續費',-28000]);if(E===0)PAY.push(['紅包（簽名照，折現）',-120]);if(E===2)PAY.push(['下午三點四十分離席，扣至月底',-4000]);
  if(G.fh)PAY.push([`幫人 ${G.fh} 次，未事先報備`,-60*G.fh]);if(D.sn)PAY.push([`頂嘴 ${D.sn} 次`,-150*D.sn]);
  const net=PAY.reduce((a,b)=>a+b[1],0),sc=(E===3?3:E===2?2:0)+(D.S===0?1:0)+(D.V?2:0)+Math.min(3,ok)+(D.N===0?2:0)+(G.dirt?0:1)+(G.crack?0:1),R=X[0]==='你也變了'?'甲':sc>=9?'乙':sc>=5?'丙':'丁';
  const GN={甲:'評語：「終於像自己人了。」（本公司史上第一個甲）',乙:'評語：「不適合本公司。」這是我們給過最好的一句。',丙:'評語：「還有救。請盡快離開。」',丁:'評語：「評語欄寫不下，改用嘆氣。」'}[R];
  const RV=[['man',E===3&&D.S===0?'廠商說……算了。是我說的。他還不錯。':'我對他，就像對自己的孩子。（鏡頭關了嗎？）……他是哪一位？'],
    ['yi',E===3&&D.S===0?'他教我按第三個音。他也按錯。我們扯平。':'他站的位置，害我那天的光不好看。'],['viv',D.V?'還可以。……這是我想了三天，才想到的評語喔。':'很棒耶。……不是，等一下。我還在練習。'],
    ['gao',own()?'他每天來買早餐，都會叫我的名字。蔥我幫他多放。':'此人見了本席，竟敢叫本席的全名！……可否再叫一次。'],['bo','他是不是修影印機的？修得不錯。影印機沒有再壞過。'],['guo',knew()?(D.N===0?'他問過我的名字，也問了下一個人的。這樣就夠了。':'他問過我的名字。下一個人的，他忘了問。'):'下次，早一點問。']];
  const TIP='本章共有七種結尾。'+(X[0]==='你也變了'?'提示：你對新人說的第一句話，是誰教你的？':D.L!==0?'提示：週四晚上，試試看幫她送一次東西，不收錢。':E!==3?'提示：那顆琴鍵還在你口袋裡。':D.S!==0?'提示：有些約定，是希望你不要遵守的。':'你已經走到最難的那一個。試試看，同一個禮拜，換一種活法。');
  const jn=['檔案毀損','收進錄音筆','賣給夫人'];
  const p=UI.open(`<div class="endt"><img src="${ART.face(X[1],X[2])}" alt=""><div><p>最終章結尾</p><h2>${X[0]}</h2></div></div><p style="font-size:19px">${X[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">真話去向</h2>${J6.map(k=>`<div class="pur"><span>${CAST[k].name}：${TP[k]}</span><b>${k in J?jn[J[k]]:'沒有人問'}</b></div>`).join('')}<h2 style="font-size:21px">最後一張薪資單</h2><div class="pay"><p><span>姓名：${esc(G.name)}</span><b>第 51 號</b></p>${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>${net<0?'倒欠公司':'實領'}</span><b>${Math.abs(net)}</b></p><small>公司備註：感謝您這段時間的付出。本欄位為系統自動產生。</small></div></div>
  <div><h2 style="font-size:21px">最終考績</h2><div class="grade"><b>${R}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${k==='guo'?(knew()?'郭安':'清潔人員'):CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">23:58，沒有寫完的信</h2><div class="quote" style="font-size:22px">${E===3&&D.S===0?'「妳小時候，彈得很好。」寄件人：羅曼麗。':'「妳小時候，彈得很」'}</div><h2 style="font-size:21px">全劇終</h2><p>六章，謝謝你陪這家公司走到下班。你如果也有一個不敢說出口的真話，今天可以先說給自己聽。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="x">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  return new Promise(r=>{p.querySelector('#x').onclick=()=>{UI.shut();r();};});
}
];
