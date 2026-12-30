/* 第二章：我在國外都這樣做（劇本＋流程）。改台詞改這個檔就好 */
Object.assign(EV,{
  rep:['課堂報告','Zero_Department_Final。五個組員，四個名字被劃掉。教授給 C 減'],
  gho:['幽靈帳號','前任助理早就離職了，帳號昨晚還登入過'],
  twin:['特助人情','你教會兩位特助雙面列印，他們欠你一次'],
  pen:['代筆','大老闆說書是他寫的，魏叔咳得像有三百頁']
});
// 六個崗位。swap=1 表示一定要換人，0 表示放著更好
const POST={
  pay:{id:'pao',n:'薪資',w:'大砲',b:'邱姐',swap:1},srv:{id:'wei',n:'伺服器',w:'魏叔',b:'阿哲',swap:1},book:{id:'zhe',n:'教材校對',w:'阿哲',b:'魏叔',swap:1},
  debt:{id:'du',n:'催款',w:'杜老師',b:'大砲',swap:0},copy:{id:'jiang',n:'品牌文案',w:'老江',b:'小艾',swap:0},cs:{id:'ye',n:'客服',w:'小葉',b:'原班人馬',swap:0}
};
const right=k=>!!G.post[k]===!!POST[k].swap;
const POS2={pao:[12.9,17,'d'],wei:[40,18.9,'d'],zhe:[5,17,'d'],du:[30,29.6,'d'],jiang:[38.8,29.4,'d'],ye:[18.5,28.6,'d'],qiu:[23.6,17.2,'d'],ai:[36.2,17.2,'d'],gao:[12.4,7.7,'l'],viv:[14,11,'d']};
const {mom}=C;
async function crack2(){G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。腦袋裡有個很小的聲音說：我在國外都不是這樣做的。你沒出過國。');
  await you('你們取消部門、取消名牌、取消椅子。哪天能不能取消一下自己？一天就好，全公司會補眠補到流眼淚。','a');
  await nar('沒有人說話。遠處的影印機，替你印了一張空白的紙。');
  st({mo:10,ma:-5,yi:-10});G.s.sa=30;UI.stats();UI.close();}

const PH2=[
/* 0 ZERO */
async()=>{
  const c1=G.c1;if(!G.name)setName(await UI.name()); // 沒玩過第一章，也先填名字
  await scene('第二章','我在國外都這樣做',{...HOME,yi:[39,3.7,'d'],man:[36.2,5.2,'r'],gao:[37.2,7.6,'r'],viv:[40.8,7.6,'l'],pao:[41.8,5.2,'l'],qiu:[42.2,7.6,'l'],ye:[35.8,7.6,'r'],you:[39,7.8,'u']},[39,5.2]);UI.clock('週一 09:00');
  OFF.prop('zero',39,2.4,-4);
  await nar('大會議室。投影幕上只有一個字：ZERO。設計費二十八萬。');
  await yi('四個字母，一個七萬。你們看那個 O，紐約的設計師為了它，瘦了三公斤。','s');
  await qiu('字型是免費的，去年教材封面用過。','n');
  await yi('所以才叫 vintage。好了，從今天起，公司沒有部門。部門會造成隔閡。','n');
  await pao('那我們算什麼？','o');
  await yi('夥伴。夥伴不領加班費。','s');
  await qiu('夥伴的薪水，週五誰算？');
  await yi('妳看，滿腦子都是錢。這就是舊思維。','a');
  await qiu('好。那先從您的薪水開始不算。','s');
  await gao('廢郡縣，興大同！此等氣魄，千年一見！','h');
  await yi('特助室也取消。','n');
  OFF.shake();await nar('高正宇的掌聲停在半空中。兩隻手差三公分，誰都不敢先回家。');
  await viv('正宇，難過就哭出來，別憋著。紙箱我幫你拿了小的，你東西不多。','h');
  await yi('妳也是。妳連紙箱都不用，妳帶來的只有那張嘴。','s');
  OFF.burst('viv',10);
  await man('真有魄力。大家別怕，她七歲就把一台鋼琴拆了，手法很俐落。','h');
  await yi('後來呢？','a');
  await man('後來鋼琴老師也走了。妳看，妳從小就會精簡人事。','s');
  await yi('她是被妳罵走的。','a');
  await man('我罵的是琴。是她自己對號入座。','h');
  await yi('……把名牌拿下來，全部丟進垃圾桶。在國外，尊重一個人，就是不需要知道他叫什麼。','n');
  await nar('三十幾張名牌掉進桶子。每個人都丟得很輕，好像怕自己會痛。');
  if(G.name&&G.name!=='新來的')await ye(`你那張寫「新來的」，不用丟。${G.name}本來就沒有進來過喔。`,'h');
  else await ye('你那張寫「新來的」，不用丟。本來就沒有人喔。','h');
  await yi('對了，名牌一張一百五，遺失要賠。小葉，統計一下今天有誰遺失了。','s');
  if(c1&&c1.fe>0){await yi('你站前面一點。上週冒充我傳話的那位。這次我講的每個字，你都給我照原樣傳。','a');await you('連停頓也要嗎？');await yi('停頓最貴。','s');}
  else if(c1&&c1.d.S===3){await man('那孩子上週不肯收我的錢。你們離他遠一點，不收錢的人，什麼事都做得出來。','s');}
  if(c1&&c1.bl==='jiang')await nar('老江站在門邊。你對他點頭，他也點頭，然後把那兩千八的扣款單摺好，放回胸前口袋。');
  st({mo:-10});
},
/* 1 抽籤 */
async()=>{
  await scene('抽籤','週一 09:40，大廳',{...HOME,yi:[18.5,28.4,'d'],gao:[16.4,29.6,'r'],viv:[20.9,30.4,'l'],jiang:[15.8,31,'r'],qiu:[22,31,'l'],ye:[16.9,28.4,'d'],you:[18.5,31,'u']},[18.5,29.6]);UI.clock('週一 09:40');
  OFF.prop('hat',18.5,29.7);
  await yi('新職位全在帽子裡。手伸進去，命運自己會挑你。','s');
  await gao('那是本席的禮帽！本席戴了六年！','o');
  await yi('難怪抽出來的籤，都有點油。','s');
  await nar('隊伍很長。Vivian 從旁邊貼過來，聲音很輕，香水很重。');
  await viv('我昨晚先摸過籤了喔。兩百塊，我告訴你哪一支是坐辦公室的。剛剛有三個人買了，我講的是同一支。','h');
  const a=await UI.ask('Vivian 攤開手掌，掌心已經有六張鈔票。',[['給她兩百','花錢買個心安'],['「那妳自己抽到什麼？」','反過來問她'],['大聲問：「抽籤要收費嗎？」','讓所有人聽見']]);G.d.L=a;
  if(a===0){await viv('謝謝！最左邊那支。摺起來的都一樣，你要用心去感覺。','h');await you('妳剛才說妳摸過。','d');await viv('我摸的是錢呀。','h');st({sa:-5});}
  if(a===1){await viv('我當然是 connection 總監。我自己寫的籤，藏在帽子的夾層。','h');OFF.face('yi','r');await yi('夾層那支我抽走了，上面有口紅印。我換了一支給妳。','s');await viv('……哇，好驚喜。','o');st({sa:5});}
  if(a===2){await nar('排在前面的三個人同時回頭，比對了一下自己買到的情報。');await viv('你誤會了，那是愛心捐款。捐給我。','a');await jiang('我也買了。她叫我抽最左邊，我抽到寫文案。我國中畢業。','d');st({mo:5,yi:-5});}
  UI.close();
  await new Promise(r=>{const p=UI.open(`<h2>輪到你了</h2><p>帽子裡剩三支籤。選一支，決定你這個禮拜的人生。</p><div class="lots">${['左','中','右'].map(t=>`<button>${t}</button>`).join('')}</div><p class="ln" aria-live="polite">&nbsp;</p><div class="row"><button class="big" id="x" disabled>收下我的命運</button></div>`),b=[...p.querySelectorAll('.lots button')],ln=p.querySelector('.ln');let n=0;
    b.forEach(e=>e.onclick=()=>{if(e.classList.contains('up'))return;e.classList.add('up');e.textContent='（空白）';SND.tick();ln.textContent=['一張白紙。你不死心，可以再翻另外兩支。','也是白紙。','三支都是白紙。原來命運沒有挑你，是沒有準備你的。'][n++];p.querySelector('#x').disabled=false;});p.querySelector('#x').onclick=()=>{UI.shut();r();};});
  await yi('白紙代表無限可能。','s');
  await ye('對呀！出事的時候，罪名可以現場填。','h');
  await gao('本席抽到「影印」。……影印者，傳承也！倉頡造字，本席印字！','h');
  await viv('我抽到「收發」。我負責全公司的 connection。','h');
  await jiang('就是送信。她上午送錯兩封，都是別人的薪資單，她先看過了。','n');
  await yi('沒有人可以私下換工作，被我看到就再抽一次。我在國外都這樣做，效果很好。','n');
  await you('哪裡的效果？','d');await yi('我的效果。','s');
  await nar('她踩著高跟鞋離開，把帽子也一起踩扁了。高正宇蹲下去，替帽子拍了拍背。');
  OFF.face('qiu','l');await OFF.walk('qiu',19.6,31);
  await qiu('新來的。六個崗位，六個放錯的人。你手上是白紙，走到哪都沒人攔。','n');
  await qiu('可以偷偷換人，最多三次，再多她會發現。但先看清楚：放錯人，不一定是壞事。這間公司放對人放了二十年，你也看到了。','s');
},
/* 2 偷渡 */
async()=>{
  const left=()=>Object.keys(POST).filter(k=>!(k in G.post)),place=()=>{const o={...POS2,you:[18.5,24,'d']};
    if(G.post.pay){o.qiu=POS2.pao;o.pao=[29,23.2,'d'];}if(G.post.srv){o.zhe=POS2.wei;o.wei=[7,23.4,'d'];}if(G.post.book){o.wei=[5,17,'d'];if(!G.post.srv)o.zhe=[9,23.4,'d'];}
    if(G.post.debt)o.pao=[30,29.6,'d'],o.du=[26,23.4,'d'];if(G.post.copy)o.ai=POS2.jiang,o.jiang=[36.2,17.2,'d'];if(G.post.cs)o.ye=[21,24,'d'];OFF.cast(o);};
  const tick=()=>{const n=Object.keys(G.post).length;UI.clock(['週一 10:30','週一 14:00','週一 17:00','週二 09:30','週二 11:00','週二 13:00','週二 14:30'][n]);};
  const TALK={
    pay:async()=>{
      await pao('來來來，薪水開放議價！業務的規矩，沒有談不攏的，只有不敢開口的！','h');await nar('財務部門口排了三十個人，手上都拿著號碼牌。大砲桌上有一只鐵盒，貼著「談成抽一成」。');
      await you('你有權限調薪嗎？','o');await pao('沒有啊！所以才要快！','h');
      if(G.c1)await pao('你媽剛才也打來問你薪水。我幫你報了兩倍，她感動到哭，叫你下個月起，每個月寄兩萬回家。','h');else await pao('你媽剛才打來問你薪水。我幫你報了兩倍，她感動到哭，叫你下個月起，每個月寄兩萬回家。','h');
      await you('……我一個月才兩萬八。','d');
      await nar('你瞄了一眼試算表。本月薪資總額，是上個月的三倍，還在往上跳。');},
    srv:async()=>{
      await wei('系統這些字，寫得太難看了。我一條一條改。','n');await nar('原本的「密碼錯誤」，現在寫著：「你我之間，終究隔著一道門。」');
      await wei('「磁碟空間不足」，我改成「裝不下的，都是捨不得」。你看，是不是有溫度多了？','h');
      await you('大家現在都登不進去。','o');await wei('登不進去，是因為還沒讀懂。','s');
      await nar('全公司的螢幕停在同一頁：「正在載入，如同我們等過的人。」已經載入四個小時了。');
      await wei('策略長叫人搬了電風扇來吹機器，又叫另一個人站在旁邊吹她。','d');},
    book:async()=>{
      await zhe('教材校對喔？簡單。我寫了一行程式，三秒做完三百頁。','h');await you('你改了什麼？');
      await zhe('把「您」全部換成「你」。「您」不就是「你」多一顆心嗎？把心拿掉，檔案小了百分之三。','n');
      await nar('你翻開第一頁：「對長輩請用『你』，切勿直接稱呼『你』。」');
      await you('這本週四要給一百二十個人上課。','o');await zhe('那我幫他們把字放大。','h');},
    debt:async()=>{
      await nar('杜老師握著話筒，背挺得很直，笑容露出整整八顆牙。');
      await du('王總您好，不急。令郎今天放學比較晚，您也在等吧？我陪您一起等。','h');
      await du('不不不，我不是威脅您。威脅是要大聲的，那樣很沒有禮貌。','h');
      await nar('電話那頭傳來匯款成功的提示音，然後是一個大男人很小聲的「謝謝」。');
      await you('他……為什麼要說謝謝？','o');await du('因為我教過他呀。上次沒說，我請他把話筒舔乾淨，再說一遍。','h');
      await nar('白板上寫著：往常一週收回 40 萬。今天到現在：186 萬。');},
    copy:async()=>{
      await jiang('叫我寫廣告。我只會寫「小心地滑」。','n');await you('那您寫了什麼？');
      await jiang('就這句。「你家小孩沒教養，不是他的錯。帶他來，你也一起報名。」','n');
      await nar('手機螢幕上，分享次數正在跳：兩萬一、兩萬二。底下最多人按讚的留言是：「我把它傳給我公公了，他把我退出群組。」');
      await jiang('夫人打來，問這句是不是在說她。我說不是。她說那就好，叫我把「你」改成「妳女兒」。','s');
      await you('您改了嗎？');await jiang('沒有。我說印表機壞了。在網路上。','d');},
    cs:async()=>{
      await ye('您好，幸福企業客服！您要投訴？太好了！請留下姓名、住址，和您最在乎的人。','h');await nar('對方掛斷了。小葉在本子上畫了一個笑臉。那一頁，全都是笑臉。');
      await ye('今天已經有八十七個人，自己想通了呢。','h');await you('有沒有人堅持要投訴？','o');
      await ye('有一位。我就唸他三年前的求職信給他聽，唸到「我是個不輕易放棄的人」，他就放棄了。','h');
      await nar('客服看板：待處理客訴，零。上週五，這個數字是四百一十二。');}
  };
  // 換人的手段：每個崗位玩法不同
  const DO={
    pay:async()=>{await qiu('我躲進樓梯間算，三個小時就好。你先替我把大砲答應的假數字挑掉。','n');UI.close();
      if(!await UI.sort('挑出假薪水','這筆薪水是真的，還是大砲談出來的？每筆五秒，答對四筆過關。','真的','談出來的',[['總機，兩萬九千五',0],['工讀生，月薪十二萬，附司機',1],['編輯，三萬一，已扣茶水費',0],['大砲自己，六十萬，稅後',1],['清潔阿姨，兩萬八，自備拖把',0]],4))return false;
      await qiu('對。你看，聽起來很可憐的，就是真的。','s');await pao('那我抽的那一成……','o');await qiu('轉作部門聚餐。部門已經取消了，所以轉給我。','n');return true;},
    srv:async()=>{await zhe('我去廁所遠端搶修，那格收訊最好。你幫我盯著主機，我說拔你就拔。拔錯，我整晚都會在那一格。','n');UI.close();
      if(!await UI.timing('拔插頭','指針進到綠色區域，就按下去。拔對三次就成功。','拔！'))return false;
      await nar('全公司的螢幕同時亮起。廁所傳來一聲歡呼，接著是沖水聲。');await wei('我那些句子呢？','d');await zhe('幫你備份了，放在資源回收桶。那裡讀的人比較多。','n');return true;},
    book:async()=>{await wei('紅筆我自己有帶，三十年沒離過身。你先看看，這一段你抓不抓得出來。','n');UI.close();
      if(!await UI.spot('把心找回來','有一段，一定要用「您」。點出來，只有一次機會。',['你家的狗很可愛。','奶奶，這是你的藥。','這是你掉的筆嗎？','你先別講話。'],1))return false;
      await wei('對。給長輩的那顆心，不能省。','n');await wei('這本書裡的「您」，一共四百零二個。當初……算了，我一個一個補。','d');return true;},
    debt:async()=>swapBad('大砲','走過去換班',async()=>{await pao('王總！哪有什麼欠不欠的！下次一起喝酒！','h');await nar('白板上的數字停了。王總很高興，決定下個月再說。');await du('可惜了。他再十分鐘，就會把房子的權狀也寄來。','h');}),
    copy:async()=>swapBad('小艾','坐回位子',async()=>{await ai('我寫好了，很安全：「幸福企業，與您一起幸福。」','d');await nar('你按下重新整理。分享次數：三。其中一個是小艾，一個是小艾的媽媽。');await jiang('也好。紅的那句，夫人本來說要扣我版稅。','d');}),
    cs:async()=>swapBad('原班客服','溜回座位',async()=>{await nar('電話同時響起，四百一十二通。原班客服戴上耳機，表情像在戴氧氣罩。');await ye('他們人好好喔，都願意聽客人講完。所以才會流動率那麼高呀。','h');})
  };
  async function swapBad(w,act,f){UI.close();if(!await UI.stealth('yi',`掩護${w}${act}`,'若頤就在走廊。她沒在看時按住，她轉頭前放開。進度滿了就換成。'))return false;await f();return true;}
  // 兩位特助：可以幫，也可以陷害，週五會兌現
  const SIDE={
    gao:async()=>{const a=await UI.ask('高正宇替影印機鋪了一塊紅布，正在印週四的講義，一百二十份。他印一張，鞠躬一次。',[['幫他把卡住的紙匣推回去','幫他，他會記得'],['趁他鞠躬，換掉講義的第一頁','陷害他，週四上課時生效'],['離開','什麼都不做']]);UI.close();if(a===2)return false;
      if(a===0){if(await UI.timing('推紙匣','指針進到綠色區域，就按下去。推對三次就成功。','推！')){G.hp.gao=1;await gao('善！本席記你一功。功勞簿也是本席在印，所以，你要自己記得。','h');}else{await gao('你把它弄哭了！你聽，它在嗶！','a');st({sa:-5});}return true;}
      if(await UI.stealth('gao','換掉講義第一頁','他在鞠躬時按住，他抬頭前放開。進度滿了就得手。')){G.tr.gao=1;G.dirt++;await nar('新的第一頁寫著：「本課程由高正宇一人獨力完成，沈家諸位僅提供姓氏。」一百二十份，他每一份都鞠了躬。');await you('（他印得好虔誠。我是不是……算了，他當年也害過老江。）','d');st({sa:-5});}
      else{await gao('你碰它做什麼？此機只認本席的手溫！','a');st({sa:-10});}return true;},
    viv:async()=>{const a=await UI.ask('Vivian 坐在信件堆裡，正用蒸氣熨斗把信封燙開。她看完一封，嘆一口氣，再黏回去。',[['幫她把信分好','幫她，她會記得'],['把她拆過的薪資單，放進夫人的信箱','陷害她，週五開會時生效'],['離開','什麼都不做']]);UI.close();if(a===2)return false;
      if(a===0){if(await UI.sort('分信','這封信要送出去，還是退回？每封五秒，答對三封過關。','送出','退回',[['寄給沈博文：第四次繳費通知',0],['寄給「我最愛的員工」',1],['寄給邱姐：國稅局',0],['寄給「任何願意聽我說話的主管」',1]],3)){G.hp.viv=1;await viv('你分得好快喔，一看就是沒有人會寫信給你。','h');await viv('這份人情我記著。順便告訴你，全公司薪水最低的是誰。算了，你會難過。','h');}else{await viv('你把道歉信寄給債主了。沒關係，反正對象差不多。','s');st({sa:-5});}return true;}
      if(await UI.stealth('viv','把薪資單放進夫人信箱','她在拆信時按住，她抬頭前放開。進度滿了就得手。')){G.tr.viv=1;G.dirt++;await nar('十二張薪資單，每一張都有熨斗的燙痕，和同一個色號的唇印。她習慣用嘴巴撕信封。');await you('（我只是把信送到該到的地方。這是收發的工作。）','s');st({sa:-5});}
      else{await viv('你也想看？一張五十，看你自己的要一百，因為比較短，很珍貴。','s');st({sa:-10});}return true;}
  };
  const SB={qiu:['「我在喝茶。二十年來第一次在上班時間喝茶，手一直抖。」','「大砲那邊你先去看。數字被人那樣摸過，我洗不乾淨。」'],ai:['「我抽到總務。今天扛了四桶水，沒有人叫我改十七版。我好幸福，我是不是壞掉了？」'],gao:['「噓。它在暖機。」'],viv:['「你的信？有喔，健保局寄的。你太健康了，他們叫你別浪費。」']};
  const DONE={pao:['「談判的精髓，就是談完要跑。」'],wei:['「字會留下來的。人不一定。」'],zhe:['「有問題先重開機。人也一樣，可惜人沒有按鈕。」'],du:['「背，再挺一點。好，現在可以難過了。」'],jiang:['「小心地滑。這句才是我的代表作。」'],ye:['「有什麼不滿，都可以跟我說喔。我這裡有姓名欄。」'],qiu:SB.qiu,ai:SB.ai,gao:SB.gao,viv:SB.viv};
  await UI.fade(true,'<div>偷渡<small>六個崗位，只能換三次</small></div>');place();tick();OFF.tp(18.5,24);await UI.fade(false);
  for(;;){
    const L=left();
    if(!L.length||!G.tk){ // 看完了，或次數用完
      for(const k of L)G.post[k]=0;break;}
    const map={};L.forEach(k=>map[POST[k].id]=k);const side=['gao','viv'].filter(i=>!G.seen.includes(i));
    const id=await roam(`看看誰放錯了位置。還能偷偷換人 ${G.tk} 次`,[...L.map(k=>POST[k].id),...side],false);
    if(id!=='machine'&&!id.startsWith('ex'))OFF.face(id,facing(id));
    const p=OFF.A.you.s;
    if(SIDE[id]&&side.includes(id)){OFF.look(p.x/16,p.y/16,250);if(await SIDE[id]())G.seen.push(id);UI.close();SAVE.put();await crackCheck();continue;}
    const k=map[id];if(!k){await chat(id,DONE);continue;}
    OFF.look(p.x/16,p.y/16,250);const P=POST[k];
    if(!G.seen.includes(k)){await TALK[k]();G.seen.push(k);}
    const a=await UI.ask(`${P.n}現在歸${P.w}管。要偷偷換成${P.b}嗎？`,[[`換成${P.b}`,`用掉 1 次，還剩 ${G.tk} 次`],['就讓他做下去','這樣也許更好'],['我再想想','先去看別人']]);
    if(a===2){UI.close();continue;}
    if(a===0){if(!await DO[k]()){OFF.shake();await yi('那邊在搬什麼？……哦，是你。那沒事了，你不算人力。','s');await nar('沒換成。次數沒有扣，自尊扣了。');st({sa:-10});UI.close();SAVE.put();await crackCheck();continue;}
      G.tk--;G.post[k]=1;UI.float(`${P.n}：換成${P.b}`,'got');UI.close();await UI.fade(true);const y=[p.x/16,p.y/16];place();OFF.tp(18.5,23.4);await UI.fade(false);}
    else{G.post[k]=0;await you(a===1&&!P.swap?'（好像……沒有哪裡不對？）':'（先這樣吧。）');}
    UI.close();tick();SAVE.put();
  }
  UI.goal('');OFF.mark([]);await nar(G.tk?'六個崗位都看過了。你把白紙對摺，放回口袋。':'三次用完了。剩下的，就讓命運自己上班。');UI.close();
},
/* 3 影印機 */
async()=>{
  await scene('特助落難','週二 15:00',{...HOME,gao:[12.6,7.7,'l'],viv:[16.3,6.4,'l'],you:[14,9.4,'u']},[13,7]);UI.clock('週二 15:00');OFF.prop('papers',12,6.2);
  OFF.shake();await nar('影印機卡紙了。高正宇半跪在它前面，領帶也被捲了進去。');
  await gao('你可知本席是誰？本席曾一日傳令四十道！你一張都吐不出來？','a');
  await viv('它不理你耶。沒關係，你習慣了。','h');
  await gao('請妳先把本席的信給本席。','n');
  await viv('沒有你的信。','n');await gao('今天沒有？');await viv('我翻到三月。唯一一封，是停車場催繳。','d');
  await nar('兩個人都沒有說話。影印機替他們嗶了一聲。');
  await OFF.walk('viv',13.8,7.7);await nar('Vivian 蹲下來，先剪掉他的領帶，再替他抽出卡住的紙。');
  await gao('……那是夫人送的。','d');await viv('夫人送每個人都同一條，我拆過包裹。整箱買的，一條三十九。','n');
  await nar('她說得很平淡。這是她認識他六年來，第一次沒有笑。');
  const a=await UI.ask('兩位特助同時抬頭，看見了你。',[['教他們雙面列印','花掉你的時間和一點尊嚴'],['拿出手機拍照','這種畫面，將來很好用'],['裝作沒看到','替他們留一點面子']]);G.d.P=a;
  if(a===0){got('twin');st({sa:-5});await gao('原來紙有兩面。','o');await viv('你做人這麼多年，現在才發現？','h');await gao('……白特助，謝謝妳的剪刀。','n');await viv('不客氣，一次五十。','h');}
  if(a===1){OFF.shake(.004,120);G.dirt++;st({sa:10});await nar('喀嚓。你忘了關聲音。');await viv('你把我拍瘦一點，我就不說是你拍的。','s');await gao('新來的，你越來越像這裡的人了。','d');await you('（我想反駁，可是我在挑濾鏡。）','d');}
  if(a===2){await gao('今日之事，洩漏者斬。','a');await nar('他看了看手上的碳粉。');await gao('……拜託。','d');st({mo:5});}
},
/* 4 資訊室 */
async()=>{
  const c1=G.c1;
  await scene('資訊室','週二 21:00',{...STAFF,zhe:[40.8,18.4,'l'],you:[39.4,18.2,'d']},[40.2,17.8]);UI.clock('週二 21:00');
  await nar('手機震動。是媽媽。');
  await mom('在忙嗎？媽講一下就好。','h');
  if(c1&&c1.d.M===1)await mom('你打破的那個，我這個月少買點菜，錢就回來了。你不要放在心上，東西會破，人沒事就好。','h');
  else if(c1&&c1.d.M===0)await mom('那位白小姐又打來了。她說你壓力大，才會亂講她騙我錢。她哭得好傷心，我又匯了兩千，給她買點補的。','d');
  else await mom('你們公司打來，說你表現很好，好到要家長贊助。媽先匯了兩千。','h');
  await you('……媽。','d');await mom('你有沒有吃飯？講話怎麼沒有力氣？');
  const m=await UI.ask('走廊的燈，為了省電，每三分鐘關一次。現在剛好暗下來。',[['「有。公司很照顧我。」','讓她睡得著'],['「媽，我有點累。」','說一次實話'],['「我等一下打給妳。」','你知道自己不會打']],'mom','n');G.d.H=m;
  if(m===0){await mom('那就好。你從小就不會說謊，媽最放心這個。','h');st({sa:-10});}
  if(m===1){await mom('累就回來。你的房間我每天都有開窗。','n');await mom('不用帶東西，帶你自己就好。','h');st({sa:15});}
  if(m===2){await mom('好，你忙。媽不睡，手機放枕頭邊。','h');st({sa:-5});}
  await nar('燈亮了。阿哲戴著耳機，音樂沒有開，他剛才全都聽見了。');
  await zhe('咳。策略長的「國外經驗」資料夾，傳到公用區了，沒設權限。她要全公司看，又要全公司當作沒看到。');
  await nar('檔名是 Zero_Department_Final_真的Final。一份五人課堂報告，封面上四個名字被劃掉，只剩沈若頤。');
  await nar('教授評語：「妳成功證明了，沒有組織會發生什麼事。C 減。另外，妳的組員還好嗎？」');got('rep');
  await you('所以我們全公司……是她的重修？','o');await zhe('對。而且你看繳交日期，她遲交。','s');
  await zhe('還有件怪事。上一任助理的帳號，昨晚登入過。','d');await you('人不是離職了？');
  await zhe('對。全公司最準時上線的，是一個已經逃走的人。','d');got('gho');
  await nar('螢幕右下角，那個灰色的名字亮了一下綠燈，又暗了。像是有人剛好也在看你。');
},
/* 5 成果 */
async()=>{
  const R={
    pay:[['大砲談出三倍薪水，已經匯出去了。追討通知正在印，用的也是同一筆預算。'],['邱姐在樓梯間算完了。一塊不差，還多抓到夫人的三盞水晶燈。']],
    srv:[['全站停擺第三天。首頁寫著：「關閉，也是一種陪伴。」退費單寫不進系統，算是好消息。'],['阿哲在廁所修好了。策略長很滿意，問能不能以後都在廁所上班。']],
    book:[['三百頁，一顆心都不剩。週四還有一百二十個人要來上課。'],['魏叔補回四百零二顆心，紅筆用乾三支。發票退件，理由是「情感支出」。']],
    debt:[['杜老師收回全部欠款。王總多匯了一筆，備註寫：「求您別再關心我。」'],['大砲只收回一半，另一半約了吃飯，公司買單。']],
    copy:[['老江的文案爆紅，報名破千。獎金頒給若頤，老江負責搬獎盃。'],['小艾的文案準時交件。非常安全，安全到沒有人看見。']],
    cs:[['客訴歸零。小葉的本子寫滿了，封面上寫著「朋友」。'],['客訴照舊，四百一十二件。原班客服今天只哭了兩個，創新低。']]
  };
  await scene('成果日報','週三 17:00，大廳',{...POS2,yi:[18.5,28.6,'d'],ye:[16.6,28.8,'r'],man:[21.4,30.6,'l'],you:[18.5,31,'u']},[18.5,29.6]);UI.clock('週三 17:00');
  await yi('三天了。讓我看看，沒有部門的公司有多自由。','s');UI.close();
  await new Promise(r=>{const p=UI.open(`<h2>三天的成果</h2><p>紅色是出事的，綠色是活下來的。你換了 ${3-G.tk} 次人，沒有人知道。</p><div class="cards one rps">${Object.keys(POST).map(k=>`<div class="rp ${right(k)?'':'no'}"><b>${POST[k].n}：${G.post[k]?POST[k].b:POST[k].w}　${right(k)?'撐住了':'出事了'}</b><span>${R[k][G.post[k]?1:0][0]}</span></div>`).join('')}</div><div class="row"><button class="big" id="x">看完了</button></div>`);p.querySelector('#x').onclick=()=>{UI.shut();r();};});
  const ok=Object.keys(POST).filter(right).length;G.d.ok=ok;st({mo:Math.max(-40,5*ok-10*(6-ok))});
  if(ok===6){await yi('全部都成功了。我就說，在國外都這樣做。','h');await man('寶貝，妳連成功都不知道是誰幫妳的，跟妳爸一模一樣。','s');}
  else if(ok>=3){await yi('有好有壞。好的是我，壞的是執行。','s');await man('妳出生那天，醫生也是這樣跟我說的。','h');}
  else{await yi('是你們配不上這個概念。','a');await man('別難過。妳爸求婚那天，我也是這樣想的。','s');}
  await yi('……妳就不能有一次，只說「不錯」嗎？','d');
  await man('不錯。','h');await nar('若頤愣了一下。');await man('妳看，說了妳也不信。','s');
},
/* 6 方董的企業課 */
async()=>{
  const good=G.post.book===1;
  await scene('企業課','週四 14:00，課程部',{...HOME,du:[4.8,28,'d'],you:[6.4,28,'d'],fang:[7.2,30.2,'u'],man:[2,28.3,'r'],yi:[10.4,28.2,'l'],bo:[3.4,30.6,'u'],wei:[9.6,30.9,'l'],gao:[1.7,30.7,'r']},[6,29]);UI.clock('週四 14:00');
  await fang('上次來過之後，我一直忘不掉。','n');await man('感謝您的肯定。','h');
  await fang('我那邊有人想離職。我帶一百二十個來看看，外面的世界長什麼樣子。','s');
  await du('各位午安。今天請助教示範，什麼是「不得體」。有錯的地方，請上來貼一張紅點。','h');
  await nar('你就是助教。沒有人事先告訴你。');
  OFF.burst('you',12);await nar('十分鐘後，你身上有四十三張紅點。有一位學員貼完，還退後兩步看構圖。');
  await you('……我還沒有動。','d');await du('對，所以只有四十三張。','h');
  if(G.tr.gao){await nar('學員翻開講義第一頁，整間教室開始竊竊私語。');await fang('「本課程由高正宇一人獨力完成，沈家諸位僅提供姓氏。」……這句誰寫的？','o');await man('正宇，你辛苦了。既然都是你一個人做的，今天的退費，也由你一個人出。','h');await gao('夫人！臣、本席、我冤枉！我只負責印！','o');await nar('他說了「我」。六年來第一次。你低頭，假裝在撕紅點。');st({ma:-5});}
  if(good){await fang('這本教材的內容很好。每個「您」，都看得出有人一個一個想過。是誰寫的？','n');await bo('我。','h');await nar('後排的魏叔咳了一聲，咳得像有三百頁。');got('pen');await bo('那位老先生要不要喝水？他每次聽我講書，都會咳。','n');await wei('不用。習慣了。','d');st({bo:5});}
  else{await nar('一位學員舉手：「老師，第一頁寫『對長輩請用你，切勿直接稱呼你』，請問要怎麼稱呼？」');await du('請各位保持優雅，翻到沒有錯的那一頁。','h');await nar('一百二十個人開始翻。她自己也翻，翻到了封底。封底的定價也錯了。');await fang('定價錯了，那我照錯的付。','s');st({ma:-10});}
  await OFF.walk('yi',8.4,28);await nar('若頤從杜老師手上，把麥克風抽走。');
  await yi('傳統禮儀過時了。在國外，大家直呼名字，不分大小。','s');
  await fang('好的，若頤。','n');await yi('……你叫我什麼？','a');
  await fang('若頤，坐。不用站著思考，妳也想不出什麼。','s');
  OFF.shake();await nar('一百二十個人同時低頭抄筆記。羅曼麗抄得最快，還畫了重點。');
  await nar('學員：「老師，這句會考嗎？」');await man('這句我出錢，印在封面。','h');
  await yi('妳是我媽，妳應該幫我講話。','d');await man('我有呀。我把妳的「若」字，寫得很漂亮。','h');
  await nar('下課後，若頤一個人留在教室，把椅子一張一張排整齊。沒有人叫她做。她發現你在看，就踢倒了一張。');
},
/* 7 檢討會 */
async()=>{
  await scene('全員檢討會','週五 16:00，會議室',{...HOME,yi:[39,3.7,'d'],man:[36.2,5.2,'r'],bo:[41.8,5.2,'l'],gao:[37.2,7.6,'r'],viv:[40.8,7.6,'l'],qiu:[42.2,7.6,'l'],ye:[35.8,7.6,'r'],you:[39,7.8,'u']},[39,5.2]);UI.clock('週五 16:00');OFF.prop('zero',39,2.4,-4);
  await yi('今天不檢討我。今天檢討，你們為什麼跟不上我。','n');
  if(G.tr.viv){await man('先等一下。我的信箱裡，多了十二張燙過的薪資單。上面有唇印，很像 Vivian 的顏色。','s');await viv('夫人，那個色號很多人用……','o');await man('對，所以我請大家都親了一張紙。只有妳的吻合。','h');OFF.burst('viv',12);await nar('全公司三十幾個人，每個人桌上都有一張印著唇印的紙。邱姐那張，寫著「拒絕」。');await man('不扣妳錢。以後妳看到什麼，先告訴我，再告訴我女兒。','s');await you('（我本來想害她。結果她升官了。）','d');st({ma:5});}
  await nar('若頤說的每句話，底下都還有一句。聽懂她在說什麼，就能活下來。');
  const twin=G.ev.includes('twin'),hint=who=>G.hp[who]||twin;let n=0;
  const q=async(line,opts,ok,tip,win,lose)=>{await yi(line,'n');const a=await UI.ask('她真正的意思是？',opts.map((t,i)=>[t,tip&&i===ok?tip:'']));if(a===ok){n++;SND.ok();await win();st({yi:5});}else{SND.bad();await lose(a);st({sa:-10});}UI.close();await crackCheck();};
  await q('執行力不足，概念沒有落地。',['大家不夠努力','她沒想過怎麼做','地板有問題'],1,hint('gao')&&'高正宇在桌下，對你比了個「一」',
    async()=>{await you('您是希望，有人替您補上執行的步驟？');await yi('我正要說。你下次讓我先想到。','s');},
    async a=>{if(a===0){await you('大家會更努力的。');await yi('努力？我要的是結果。努力是窮人的說法。','a');await nar('三十幾個窮人，同時換了一個坐姿。');}else{await you('……地板我請老江看一下？');await yi('他真的低頭看了。你們看，他真的看了。','s');}});
  await q('催款跟文案的成果，證明我是對的。',['她要獎金','她要取消更多東西','她要有人說她做對了一次'],2,hint('viv')&&'Vivian 踩了你一腳，嘴型在說「誇她」',
    async()=>{await you((right('debt')||right('copy'))?'把杜老師和老江放到那裡的，確實是您。這件事，您做對了。':'敢把每個人都換掉，確實只有您做得到。');await yi('……再說一次。會議紀錄沒錄到。','o');await nar('錄音機的紅燈，一直亮著。');},
    async a=>{if(a===0){await yi('你覺得我缺錢？','a');await man('她不缺錢。她缺的，都不能用錢買，所以我才沒給。','h');}else{await yi('好主意。那先取消你。','s');await nar('小葉已經把表格拿出來了。日期是昨天。');}});
  await q('我在國外都這樣做，那邊從來沒有人反對。',['國外的人比較有禮貌','沒有人留下來反對','她在國外其實很紅'],1,twin&&'兩位特助同時別過頭，不忍心看',
    async()=>{await you('因為……那邊最後，沒有人留下來反對。');await yi('你這樣講話，會沒有朋友。','a');await you('您有經驗，我聽您的。','n');OFF.shake();await nar('邱姐的筆掉在地上。她工作二十年，第一次讓東西掉在地上。');},
    async()=>{await yi('對，他們都很有禮貌。走的時候，還幫我把門帶上。','n');await nar('她說完，自己也停了一下。');});
  G.win=n;
  await nar('那份課堂報告，在你的公事包裡。四個被劃掉的名字，隔著紙，都摸得到筆的力道。');
  const a=await UI.ask('「課堂報告」要怎麼用？',[['接上投影機','全公司都該看看'],['散會後，私下還給她','檔案沒鎖，人也沒鎖'],['交給夫人','她會給你一個好價錢']]);G.d.R=a;UI.close();
  if(a===0){OFF.shake(.01,400);await nar('ZERO 不見了。螢幕上是一個大大的 C 減，和四個被劃掉的名字。');await gao('C 者，China 也！乃是中華之……','h');await gao('……減。','d');
    await man('四個人都受不了妳？寶貝，妳進步了，以前要一整班。','h');await nar('全場大笑。你也笑了。');OFF.face('yi','u');await nar('若頤沒有回嘴。這是她第一次沒有回嘴。她轉過身，用手擋住投影機的光。光照在她手上，C 減還是看得很清楚。');await you('（剛才那一聲，我笑得最大。）','d');st({yi:-25,mo:15,sa:10});}
  if(a===1){await UI.fade(true);OFF.cast({...STAFF,yi:[39,4,'d'],you:[39,7.8,'u']});OFF.look(39,5.4,0);await UI.fade(false);await yi('你看了？','a');await you('檔案沒鎖。');await yi('他們說我不聽人講話。我叫他們滾，他們就真的滾了。','d');await nar('她把報告對折，再對折，折到折不下去。');await yi('那門課，就這件事有落地。','n');await yi('你要多少？','n');await you('不用錢。','n');await yi('……不要這樣。你這樣，我會以為你是好人，然後你又會走。','d');st({yi:15,mo:-5});}
  if(a===2){G.dirt++;await UI.fade(true);OFF.cast({...HOME,man:[22.8,5.4,'d'],you:[22.8,7.6,'u']});OFF.look(22.8,6,0);await UI.fade(false);await man('你真貼心。這種東西，要留到她婚禮那天放。','h');await nar('她拉開抽屜。裡面已經有一整疊：幼稚園的畫、不及格的考卷、一封沒寄出去的道歉信。每一張，都標了日期。');await you('……那封信，是誰寫的？','o');await man('她寫給我的，八歲。錯字很多，我還沒改完，所以還沒收下。','n');await nar('她用面紙把你碰過的地方擦乾淨，然後給你五十塊。');st({ma:15,yi:-15});}
},
/* 8 復活 */
async()=>{
  await scene('部門復活','週五 18:00，大廳',{...HOME,yi:[21.6,29.8,'l'],man:[15.4,29.8,'r'],qiu:[18.5,28.2,'d'],gao:[16.9,31.2,'u'],viv:[20.1,31.2,'u'],ye:[13.6,29.6,'r'],you:[18.5,30.8,'u']},[18.5,29.6]);UI.clock('週五 18:00');
  await yi('部門恢復，歸我管。','n');await man('恢復可以，歸我管。','h');
  await yi('是我取消的，當然由我恢復。','a');await man('妳尿床也是妳尿的，洗床單的還不是我請的人？','s');
  OFF.add('bo',18.5,26.4,'d');await OFF.walk('bo',18.5,27);
  await bo('今天怎麼這麼安靜？部門呢？','n');await qiu('取消五天，又回來了。');
  await bo('喔，難怪這禮拜沒人找我簽名。我還以為我退休了，好開心。能不能再取消一次？','h');
  await qiu('可以。這五天的帳我算過：全公司停擺，虧得比平常還少。','s');
  await nar('大廳安靜了很久。這是本公司創立以來，最有參考價值的一份報告。');
  await yi('名牌撿回來戴好。','n');await ye('都碾碎了喔。新的一張一百五。舊的遺失，也要賠一百五。','h');
  OFF.face('gao','l');await OFF.walk('gao',15.4,31);OFF.face('gao','u');await OFF.walk('viv',21.6,31);OFF.face('viv','u');
  await nar('高正宇默默站到夫人身後，Vivian 站到若頤身後。同仁一個一個跟著移動。中間空出一條走道，只剩下你。');
  await man('你站那裡，擋到我看我女兒了。','s');await yi('你站那裡，擋到我不想看我媽了。','a');
  await you('（我只是站著。原來在這裡，站著也算表態。）','d');
},
/* 9 結算 */
async()=>{
  UI.close();$('#fade').classList.add('on');UI.clock('');UI.goal('');
  const D=G.d,ok=D.ok||0;
  const E=D.R===2?['抽屜管理員','man','h','夫人給你一把小鑰匙：「你很會撿東西。繼續撿，別讓我撿到你的。」你回到座位，發現自己的抽屜，已經被人打開過了。']
    :ok===6?['對號入座','qiu','s','下班前，有人在你的白紙上寫了職稱：「唯一知道誰在哪的人」。底下是六個人的簽名，沒有一個是主管。你把它貼在螢幕旁邊。隔天，它被收費了，算海報。']
    :D.R===1?['共犯','yi','n','若頤半夜傳來訊息：「椅子可以放回去了。你的那張，可以有靠背。」一分鐘後她收回了。再一分鐘後，她又傳了一次。']
    :!G.post.pay?['薪情慘淡','pao','o','晚上七點，全體同仁領到三倍薪水，有人當場哭了。七點十分，全體收到追討通知，哭的還是同一批人。']
    :['白紙一張','ye','h','檢討報告印出來了，負責人那一欄，寫著你的名字。小葉笑得很甜：「你看，我就說可以現場填吧。」這是公司第一次，把你的名字寫對。'];
  const PAY=[['本週薪資（五天）',6500],['部門不存在，部門津貼收回',-800],['名牌遺失（丟進公司垃圾桶）',-150],['名牌補發',-150],['抽籤用紙一張，含無限可能',-300],['擔任活體教具，紅點貼紙 43 張',-86],['私人通話（令堂），走廊電費',-47]];
  if(D.L===0)PAY.push(['向 Vivian 購買籤運，未開發票，補稅',-10]);
  if(D.P===0)PAY.push(['擅自公開公司機密：紙有兩面',-50]);if(D.P===1)PAY.push(['拍攝主管，肖像權（每位 60）',-120]);
  if(!G.post.pay)PAY.push(['大砲談成的薪水',13000],['大砲談成的薪水，追討',-13000],['追討手續費',-650]);
  if(!G.post.srv)PAY.push(['系統停擺期間仍有呼吸，用電分攤',-90]);if(!right('book'))PAY.push(['教材遺失 402 顆心，按顆計價',-402]);
  if(D.R===2)PAY.push(['夫人，收購廢紙一份',50]);if(3-G.tk)PAY.push([`不明人力流動 ${3-G.tk} 次，查無負責人，由白紙承擔`,-60*(3-G.tk)]);
  const HN=Object.keys(G.hp).length;if(HN)PAY.push([`幫助特助 ${HN} 次，視同結黨`,-40*HN]);if(G.dirt)PAY.push([`陷害同事 ${G.dirt} 次，文化融入獎金`,100*G.dirt]);
  const net=PAY.reduce((a,b)=>a+b[1],0),sc=ok+(G.win||0)+(G.crack?0:1),gr=sc>=9?'乙':sc>=6?'丙':'丁';
  const RV=[['yi',D.R===0?'他讓全公司看見我的 C 減。我會記得他，用全名。':D.R===1?'還可以。至少他開門之前，會先看一下裡面有沒有人在哭。':'他看我的眼神，跟我媽愈來愈像。'],['man',D.R===2?'懂事。東西撿到就知道要交給誰，比我生的還乖。':'他站在走道中間，兩邊都不選。這種人，通常是還沒聽到價錢。'],['gao',G.tr.gao?'本席被扣了退費。凶手一定是個比本席更懂夫人的人。':G.hp.gao||D.P===0?'此子可教。他教過本席一件事，紙有兩面。':'他見過本席跪著。本席正在考慮，如何讓他忘記。'],['viv',G.tr.viv?'有人陷害我，害我升官了。我好想謝謝他喔，慢慢地謝。':'他人很好，好到我幫他寫了三封檢舉信，都還沒寄呢。'],['qiu',`六個崗位，${ok} 個活著。這是本公司史上${ok>3?'最高':'第二低'}的存活率。`]];
  const GN={乙:'本公司的最高分。甲等保留給姓沈的，丁等也是，但不會公布。',丙:'表現尚可。你很努力，可惜公司已經沒有部門可以記得。',丁:'白紙一張。好處是，看不出錯在哪裡。'}[gr];
  const TIP='本章共有五種結尾。'+(ok<6?'提示：六個崗位裡，有三個放錯人反而更好。看數字，別看表情。':'試試看，課堂報告換一種用法。');
  const p=UI.open(`<div class="endt"><img src="${ART.face(E[1],E[2])}" alt=""><div><p>第二章結尾</p><h2>${E[0]}</h2></div></div><p style="font-size:19px">${E[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">誰放對了位置</h2><p>六個崗位，撐住 ${ok} 個。若頤的話，你聽懂了 ${G.win||0}／3 句。</p>${Object.keys(POST).map(k=>`<div class="pur"><span>${POST[k].n}：${G.post[k]?POST[k].b:POST[k].w}</span><b>${right(k)?'對':'錯'}</b></div>`).join('')}<p>若頤的點子，有一半是對的。只是她自己不知道是哪一半。</p><h2 style="font-size:21px">本週薪資單</h2><div class="pay"><p><span>姓名：${esc(G.name)}</span><b>系統登記：（空白）</b></p>${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>實領</span><b>${net}</b></p><small>公司備註：夥伴不領薪水，本單僅供懷念。</small></div></div>
  <div><h2 style="font-size:21px">第一週考績</h2><div class="grade"><b>${gr}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">23:58，一封新信</h2><p>寄件人是前任助理，那個已經離職的帳號。信裡只有一句：</p><div class="quote" style="font-size:24px">她拆鋼琴那年，是誰叫她彈的？</div><h2 style="font-size:21px">下一章：選邊站</h2><p>母女同時發出人事令。每位同仁都有兩個主管、兩份考績，和一張選邊站的同意書。目前製作中。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="x">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  return new Promise(r=>{p.querySelector('#x').onclick=()=>{UI.shut();r();};});
}
];
