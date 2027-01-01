/* 第四章：爸，你根本不懂（劇本＋流程）。改台詞改這個檔就好 */
Object.assign(EV,{
  book:['我把孩子教得很好','沈博文新書，四百八。已從你的薪水扣了二十本'],
  p87:['第八十七頁','「我坐在樓梯上，沒有出聲。我想讓她知道，有人在聽。」'],
  ms:['黃掉的原稿','同一本書，多了「沒有」兩個字。墨水有幾處是糊的'],
  seat:['第一排的空椅子','名牌寫著「前任」。椅子下面放著一瓶白醋']
});
/* 直播：左上人數、飄過去的留言 */
const LIVE={n:0,el:null,
  on(n){LIVE.off();const e=LIVE.el=document.createElement('div');e.id='live';e.innerHTML='<b>直播中</b><span></span>';document.body.append(e);LIVE.n=0;LIVE.set(n);},
  set(n){if(!LIVE.el)return;const a=LIVE.n,t0=performance.now(),s=LIVE.el.querySelector('span');LIVE.n=n;const f=t=>{const k=Math.min(1,(t-t0)/900);s.textContent=Math.round(a+(n-a)*k).toLocaleString()+' 人';if(k<1&&LIVE.n===n)requestAnimationFrame(f);};requestAnimationFrame(f);},
  say(...L){if(!LIVE.el)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)LIVE.el.querySelectorAll('i').forEach(e=>e.remove());L.forEach((t,i)=>{const e=document.createElement('i');e.textContent=t;e.style.top=[0,34,68][i%3]+'px';e.style.animationDelay=i*.45+'s';LIVE.el.append(e);setTimeout(()=>e.remove(),7600+i*450);});},
  off(){if(LIVE.el)LIVE.el.remove();LIVE.el=null;}
};
/* 讀稿機：你決定下一句放哪一版，他什麼都唸 */
UI.tele=(i,n,L)=>new Promise(r=>{const p=UI.open(`<h2>讀稿機　${i}／${n}</h2><p>你選哪一句，沈博文就唸哪一句。他不會先看。</p><div class="tele">${L.map(([k,t],j)=>`<button data-t="${j}"><b>${k}</b><span>${esc(t)}</span></button>`).join('')}</div>`);
  p.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SND.tick();UI.shut();r(+b.dataset.t);});});
/* 留言區：把目標留言點掉，錯過或點錯共三次就失敗 */
UI.mod=(h,tip,list)=>new Promise(r=>{const p=UI.open(`<h2>${h}</h2><p>${tip}</p><p class="ln"></p><div class="mod">${'<button disabled></button>'.repeat(6)}</div>`);
  const B=[...p.querySelectorAll('.mod button')],ln=p.querySelector('.ln'),S=B.map(()=>null);let i=0,bad=0,ok=0,run=true,next=performance.now()+500;const tot=list.filter(x=>x[1]).length;
  const put=()=>ln.textContent=`完成 ${ok}／${tot}　失誤 ${bad}／3`,clr=k=>{S[k]=null;B[k].disabled=true;B[k].textContent='';B[k].className='';};put();
  const chk=()=>{put();if(bad>2||(i>=list.length&&S.every(x=>!x))){run=false;const w=bad<3;w?SND.ok():SND.bad();UI.shut();r(w);}};
  B.forEach((b,k)=>b.onclick=()=>{if(!S[k]||!run)return;if(S[k].v){ok++;SND.ok();}else{bad++;SND.bad();}clr(k);chk();});
  const tick=t=>{if(!run)return;S.forEach((s,k)=>{if(s&&t>s.end&&run){if(s.v){bad++;SND.bad();}clr(k);chk();}});
    if(run&&t>next&&i<list.length){const f=S.map((s,k)=>s?-1:k).filter(k=>k>=0);if(f.length){const k=f[Math.random()*f.length|0];S[k]={v:list[i][1],end:t+4200};B[k].disabled=false;B[k].textContent=list[i][0];B[k].className='in';i++;next=t+1350;SND.tick();}}
    if(run)requestAnimationFrame(tick);};requestAnimationFrame(tick);});

const H4={...HOME,jiang:[18.5,28.4,'d']};
const J4=['zhe','du','ye','ai','pao','gao','viv'];
const STAGE=(x={})=>({man:[14.4,28.7,'d'],bo:[16.2,28.7,'d'],yi:[17.9,28.7,'d'],gao:[13.5,29.7,'r'],wei:[17.3,31.4,'u'],fang:[19.6,31.4,'u'],qiu:[20.8,31.4,'u'],ye:[22,31.4,'u'],zhe:[23,30.2,'l'],viv:[18.9,30.1,'l'],you:[21.2,30,'l'],...x});
const setStage=()=>{OFF.prop('cover',16.2,27.9,0);OFF.prop('podium',16.2,29.5);OFF.prop('pile',13.6,31.7);OFF.prop('cam',18.1,30.3);OFF.prop('stool',18.45,31.6);};
async function crack4(){G.crack++;UI.close();OFF.shake(.01,400);
  await nar('你的理智歸零。你翻開手上那本書，從第一頁開始，大聲地唸。');
  await you('「傾聽，是最便宜的愛。」四百八一本！我買了二十本，沒有一個人聽我說過話！','a');
  await nar('旁邊的人愣了一下，然後開始鼓掌。他們以為這是活動。');
  st({mo:10,bo:-10,ma:-5});G.s.sa=30;UI.stats();UI.close();}

const PH4=[
/* 0 書塔 */
async()=>{
  LIVE.off();OFF.machine(true);UI.clock('週一 08:50');if(!G.name)setName('');
  const c=G.c3||{},d=c.d||{};
  await scene('第四章','爸，你根本不懂',{...H4,bo:[17.2,29.4,'d'],wei:[14.4,30,'r'],man:[19.8,30.6,'l'],yi:[22.8,30.6,'l'],qiu:[16.2,28.3,'d'],ye:[20.6,31.8,'l'],you:[18.5,31.4,'u']},[18.5,29.6]);
  OFF.prop('pile',15.6,30.2);await nar('週一早上，大廳多了一座塔。走近才看清楚，是書。兩千本，同一張笑臉。');OFF.prop('pile',14.2,31.2);OFF.shake(.005,180);
  await jiang('搬一本一塊。塔倒了算我的，壓到人算你們的。','n');
  await bo('來來來！我的新書，《我把孩子教得很好》！我自己看了三遍封面！','h');
  await you('那內容呢？');await bo('內容是我寫的，我怎麼會不知道寫了什麼？……寫得很厚！','h');
  await nar('魏叔蹲在書塔旁邊，替最底下那一本，把折到的角壓平。');
  await man('各位家人，一人認購二十本。不勉強，薪水已經先扣了。','h');
  await qiu('二十本，九千六。員工價九五折，包膜費四百八。剛好打平。','n');await gao('本席領旨！一人，四十本！','h');await you('夫人說二十本。','o');await gao('夫人嘴上說二十，眼神是四十。你看不懂眼神，就看本席的。','a');await snap('高正宇用書角戳你的胸口，一下一本，已經戳到第六下。','gao',[
    ['「夫人，高特助說他要認購一百本。」','聲音大一點，她聽得見','臣……臣正有此意！一百本！（小聲）你這條命，本席記下了。','o',{sa:15,mo:8}],
    ['「她的眼神叫你什麼？也是小郭嗎？」','戳回去','……眼神，沒有叫過本席。（他把書收回去，角都捏皺了）','d',{sa:10,mo:4}],
    ['簽四十本','他會跟夫人說是他勸的','孺子可教。多的二十本，算本席的業績。','s',{sa:-10,ma:4}]]);await gao('令尊令堂，本席也各替他們認購二十本了。往生的，燒過去。','s');await viv('運費另計喔，那邊比較遠。','h');await viv('不買的人也沒關係喔。人家會在群組唸你的名字，用很溫柔的聲音。','h');
  await ye('推薦文也寫好囉，在這邊簽名！「看完這本書，我打電話給我爸，哭了。」','h');
  await you('我沒有我爸的電話。','d');await ye('沒關係呀，所以才會哭。','h');
  if(d.lose>=0&&c.sd&&S6.some(k=>c.sd[k]===d.lose))await qiu('上禮拜轉外包的同仁，這週以觀眾身分回來，一小時一百八。鼓掌另計。','n');
  else if(d.tie)await ye('上禮拜以後，公司還是沒有主管，所以這場活動是大家自願的。自願書在第二頁。','h');
  if((c.dirt||0)>=3)await viv('你上禮拜好紅喔。你這週會害幾個人，我們群組有在下注。','h');
  UI.close();await OFF.walk('yi',21.4,30.6);
  await yi('這本書，寫誰？','n');await bo('寫妳啊！週五全家上台，一人三分鐘，講稿都有了！','h');
  await yi('我的稿子是誰寫的？','n');await bo('妳寫的！老魏打的字！','h');
  await nar('全公司都在等她說不去。她把書翻到背面，看了很久的定價。');
  await yi('……幾點？','n');
  if(d.K){await man('三點。穿白的，妳穿白的，比較像有人疼。','n');await yi('妳挑的那件？','n');await man('妳挑的那件。我改過腰。','d');}
  else{await man('三點。穿白的，照片比較好修。','h');await yi('妳站遠一點，也比較好修。','s');}
  UI.close();got('book');
  await snap('沈博文塞給你一本，拍拍你的肩：「送你！不用謝，已經扣了！」','bo',[
    ['「書名很有自信。您女兒看過嗎？」','問一下當事人','看過啊！她從小就認得國字！','h',{sa:15,bo:-5,yi:5}],
    ['「可以退書，換成薪水嗎？」','很實際','年輕人要多看書，少看薪水。反正兩樣都很薄。','h',{sa:10,mo:5}],
    ['雙手接過來，說謝謝','像課程教的那樣','真有禮貌！跟我書裡的女兒，一模一樣！','h',{sa:-8,bo:8}]]);
  await man('你來當總召。辦得好，是沈家有福。辦不好，你姓什麼，全台灣都會知道。','h');UI.close();
  await OFF.walk('wei',17,30.8);OFF.face('wei','r');
  await wei('書名改過。搬走兩個字，又塞回來兩個字。','n');await you('搬走哪兩個字？');
  await wei('比較重的那兩個。','d');UI.close();
},
/* 1 四個時段、七件事 */
async()=>{
  G.d.J=G.d.J||{};UI.clock('週一 10:00');const J=G.d.J;
  await scene('總召','週一到週三，籌備發表會',{...H4,you:[18.5,24,'u']},[18.5,23]);
  await qiu('發表會有七件事。你有四個時段。剩下的三件，週五會自己長出來。','n');
  await you('不能加人嗎？');await qiu('可以。加人的錢，從你這裡出。','s');UI.close();
  const TK={
    zhe:['阿哲的讀稿機，現在還沒有人管。',['校正捲動速度','幫他，讓沈博文停在對的地方'],['把速度調成兩倍','陷害，週五見效'],
      async()=>{await zhe('讀稿機弄好了。沈老師什麼都唸。昨天彩排，他把「電量不足」唸得很有感情。','n');
        await zhe('「請按任意鍵繼續」，他還停了兩秒。旁邊有人在擦眼淚。','n');await you('他不覺得怪？');await zhe('他說，這段是他寫過最好的。','s');},
      async()=>{if(!await UI.timing('校正讀稿機','指針進到綠色區域，就按下去。校準三次就成功。','停！'))return false;await zhe('準了。他現在會在句子中間停一下，看起來像有在想。','n');return true;},
      async()=>{await nar('你把速度從一轉到二。阿哲看見了。他沒有阻止你，他打開了錄影。');await zhe('我只管機器。機器沒有說不行。','s');return true;}],
    du:['杜老師的哭泣訓練班，現在有三十個人在哭。',['陪練，負責不笑','幫她，讓大家在對的地方哭'],['把手帕全部泡過洋蔥水','陷害，週五見效'],
      async()=>{await du('今天教觀眾哭。先哭左眼，右眼留給簽書會。','h');await du('想不出難過的事？來，打開你的薪資單。……太快了，收一點。','h');},
      async()=>{await du('你站前面給他們看。你一笑，他們的情緒就白花了。','n');UI.close();if(!await UI.laugh(['大砲哭出聲音，是副歌。','學員哭到一半，舉手問有沒有加班費。','高正宇哭之前，先向自己的眼淚敬禮。','杜老師示範啜泣，節拍器開到六十。']))return false;await du('很好。三十個人，同一秒，同一顆眼淚。這就是真情。','h');return true;},
      async()=>{await nar('三十條手帕，在洋蔥水裡泡了一個晚上。你還替它們燙平。');await you('（燙平的時候，我也哭了。應該是洋蔥。）','d');return true;}],
    ye:['小葉的讀者名單，現在有六十個空格。',['幫她分辨讀者來函','幫她，讓現場看起來像真的'],['換成離職員工的通訊錄','陷害，週五見效'],
      async()=>{await ye('現場六十位讀者，都是我請的。一位三百，會點頭的三百五！','h');await ye('真的讀者也有三位喔。我排在柱子後面，因為他們的表情比較複雜。','h');},
      async()=>{if(!await UI.sort('讀者來函','這封是真的讀者寄來的，還是小葉寫的？每封五秒，答對三封過關。','真的讀者','小葉寫的',[['「看完好想買第二本！推薦十本以上有折扣！」',1],['「我照書上說的抱了兒子。他問我是不是生病了。」',0],['「感人！讀者：測試帳號二」',1],['「我爸也有這本。還包著膜。」',0]],3))return false;await ye('分好了！那真的這兩封，我先碎掉喔。','h');return true;},
      async()=>{await nar('離職員工通訊錄有三百多人，你只挑了六十個。挑的時候，你一直在看離職原因。');await ye('名單好整齊喔！咦，這些名字，怎麼每個我都寫過卡片？','h');return true;}],
    ai:['小艾的大背板，週四早上就要送印。',['幫她挑一張全家福','幫她，讓三個人像一家人'],['偷偷換成第四十一張','陷害，週五見效'],
      async()=>{await ai('全家福是合成的。夫人是十年前，沈老師是剪報，策略長是護照。','d');await ai('三個人的光，從三個方向來。我調了兩個禮拜，他們看起來還是不認識。','d');},
      async()=>{if(!await UI.spot('哪一張，是真的在一起拍的？','四張裡，只有一張不是合成的。只有一次機會。',['三個人都看著鏡頭微笑','三個人都看著自己的手機','三個人都看著對方','三個人都看著同一本書'],1))return false;await ai('對……這張沒有修過。尾牙拍的。他們那天，坐了整整四分鐘。','o');return true;},
      async()=>{await you('（魏叔拍過四十一張，交出去四十張。最後一張，他給我的時候，沒有問我要做什麼。）','n');await ai('你給的檔案，我沒有打開，直接送印了喔。寬四公尺。','h');return true;}],
    pao:['大砲的攤位，現在什麼口號都沒有。',['幫他想一句口號','幫他，讓書賣得掉'],['在「買一送一」後面加三個字','陷害，週五見效'],
      async()=>{await pao('一本四百八！買一送一！送什麼我還沒想，傳單先印了！','h');await pao('簽名版加兩百！沈老師簽三本就手痠，後面一千九百九十七本都是我簽的！','h');},
      async()=>{const r=await UI.combo('幫大砲想口號','三欄各選一段，會印在五百張傳單上。',[['看完這本，','不看這本，','墊著這本，'],['你的孩子會','你的先生會','你的桌子會'],['跪下來謝你。','自己搬出去。','穩很多。']]);G.d.slo=r.t;await pao(`「${r.t}」好！印！印五百張！`,'h');return true;},
      async()=>{await nar('你拿起筆，把「買一送一」補成了「買一送一位員工」。字跡學得很像他。');await pao('誰幫我寫完的？好！有完整的感覺！','h');return true;}],
    gao:['高正宇的司儀稿，現在有四十分鐘。',['幫他刪開場詞','幫他，讓觀眾活到正題'],['把「掌聲」和「默哀」兩張卡對調','陷害，要趁他不注意'],
      async()=>{await gao('本席主持！開場從沈老師祖父的祖父講起，預計講到他出生，四十分鐘。','h');await gao('「掌聲歡迎」三張，「全體肅立」五張，「默哀」一張。默哀先備著，國之大典，有備無患。','n');},
      async()=>{if(!await UI.timing('刪開場詞','指針進到綠色區域，就刪掉一代祖先。刪對三次就成功。','刪！'))return false;await gao('……曾祖父也刪了。本席晚上，去給他老人家上炷香。','d');return true;},
      async()=>{if(!await UI.stealth('gao','對調提詞卡','他沒在看時按住，他轉頭前放開。進度滿了就得手。')){await gao('動本席的卡片，等於動國本！','a');return false;}await nar('兩張卡片一樣大，一樣白。你把它們洗了一次牌。');return true;}],
    viv:['Vivian 的直播鏡頭，現在對著她自己。',['幫她決定什麼不要拍','幫她，讓沈家看起來很好'],['讓她後台的麥克風一直開著','陷害，週五見效'],
      async()=>{await viv('夫人要美顏，策略長要瘦臉，沈老師要看起來有在聽。最後那個，軟體做不到耶。','h');await viv('誰對我不好，我就讓他站畫面邊邊。邊邊的人會變寬喔。','h');},
      async()=>{if(!await UI.sort('導播','這個畫面要不要拍？每個五秒，答對三個過關。','拍','不要拍',[['夫人替若頤整理頭髮',0],['夫人整理完，用濕紙巾擦手',1],['沈老師牽起小讀者的手',0],['沈老師問：「這誰的小孩？」',1]],3))return false;await viv('你好會喔。你家一定也有很多不能拍的吧？','h');return true;},
      async()=>{await nar('開關上的紅燈，你用一小塊膠帶貼住。膠帶是老江送的，他說這塊不收錢。');await viv('我的麥克風怎麼熱熱的？一定是我講話太溫暖了。','h');return true;}]
  };
  const DN={bo:['「樓上那個誰，叫老魏幫我把心得寫一寫。對，我對這本書的心得。」'],man:['「擁抱我排在三點四十分。遲到的話，就明年再抱。」'],yi:['「我的稿子有三分鐘。我刪到剩一句『謝謝』，又多了一個字。」'],
    wei:['「我在校對定價。整本書，只有這裡是真的。」','「第一排給我留了位子。名牌上寫：老魏，咳嗽請離場。」'],qiu:['「新書一本四百八，沈老師抽五十七。寫的人抽多少？那一欄，是空白的。」'],jiang:['「排椅子一張五塊。有人付現兩百，叫我在第一排多放一張，不准坐。」','「我不認識那個人。戴口罩，手很乾淨，有醋味。」']};
  for(;;){const n=Object.keys(J).length;if(n>=4)break;UI.clock(['週一 10:00','週一 15:00','週二 14:00','週三 10:00'][n]);
    const id=await roam(`籌備發表會，選四件事來做。還有 ${4-n} 個時段`,J4.filter(k=>!(k in J)),false);
    if(id!=='machine'&&!id.startsWith('ex'))OFF.face(id,facing(id));
    if(!TK[id]||id in J){await chat(id,DN);continue;}
    const p=OFF.A.you.s;OFF.look(p.x/16,p.y/16,250);const [q,h,s,intro,help,sab]=TK[id];await intro();
    const a=await UI.ask(q,[h,s,['先不管','不花時段，等一下可以再來']]);UI.close();if(a===2)continue;
    const w=await (a?sab:help)();
    if(w&&a){J[id]=2;G.tr[id]=1;G.dirt++;st({sa:-6});UI.float('週五會有好戲','neg');}
    else if(w){J[id]=1;G.hp[id]=1;G.fh=(G.fh||0)+1;st({sa:4});UI.float(`${CAST[id].name}：準備好了`,'got');}
    else{J[id]=0;OFF.shake();await nar('時段用掉了，事情還在那裡。');st({sa:-6});}
    UI.close();SAVE.put();await crackCheck();}
  UI.goal('');OFF.mark([]);await qiu('時間到。剩下的我列成一張表，標題是「天意」。','n');UI.close();
},
/* 2 黃掉的原稿 */
async()=>{
  UI.clock('週三 22:00');
  await scene('編輯部','週三 22:00，來拿沈博文的講稿',{you:[5,18.4,'u']},[5,17.4]);OFF.prop('papers',5,17.2);
  await nar('魏叔不在位子上。桌上放著兩疊紙，一疊是新書，一疊已經黃了。');
  await nar('黃的那疊，也是同一本書。只是每一頁都被人刪過字，從同一個地方下手。');UI.close();
  await new Promise(r=>{const L=[['她發燒那晚，我守到天亮。','她發燒那晚，我守到天亮。守的是截稿。'],['女兒的畢業典禮，我坐在第一排。','女兒的畢業典禮，我沒有去。我在別人家的書房，寫怎麼陪女兒。'],['我記得她每一年的生日。','我沒有記得她任何一年的生日。那幾天，都在趕稿。'],['她從來不怪我。','她從來沒有怪我。她只是改口，叫我魏先生。'],['我把孩子教得很好','我沒有把孩子教好']];let n=0;
    const p=UI.open(`<h2>新書，與原稿</h2><p>點每一句，看它原本是怎麼寫的。</p><div class="prf">${L.map(([t],i)=>`<button data-i="${i}">${i===4?'<em>書名</em>':''}${t}</button>`).join('')}</div><div class="row"><button class="big" id="x" hidden>闔上</button></div>`);
    p.querySelectorAll('.prf button').forEach(b=>b.onclick=()=>{if(b.classList.contains('up'))return;const i=+b.dataset.i;b.classList.add('up');b.innerHTML=(i===4?'<em>原本的書名</em>':'')+L[i][1].replace(/沒有/g,'<mark>沒有</mark>');SND.tick();if(++n===5)p.querySelector('#x').hidden=false;});
    p.querySelector('#x').onclick=()=>{UI.shut();r();};});
  OFF.add('wei',2.4,17.4,'r');await OFF.walk('wei',3.7,18.2);OFF.face('wei','r');OFF.face('you','l');
  await wei('看到哪裡了？','n');await you('……書名。','o');await wei('那就等於看完了。','d');
  await wei('那年沈家的琴拆了。夫人要我每天晚上，去他們家書房寫書。寫了一年，三本。','n');
  await wei('有一天半夜，客廳有聲音。七歲的孩子坐在地上，對著原本放琴的地方，彈空氣。','d');
  await wei('我坐在樓梯上，沒有開燈，怕她停。後來寫進《教養的根本》，第八十七頁。','d');
  await you('策略長知道是您嗎？','o');
  await wei('她十二歲來問我：「魏叔叔，我爸寫這一頁的時候，有沒有哭？」','n');
  await wei('我說，有。','d');await nar('他把眼鏡拿下來擦。鏡片本來就是乾淨的。');
  await wei('我沒有騙她。那頁的稿子，字是糊的。','d');
  await you('那這一本，寫的是誰？');
  await wei('寫我女兒。跟策略長同年。那一年，我每天晚上，都在別人家當爸爸。','d');
  await wei('她去年結婚，喜帖是用寄的。收件人寫：魏先生。','d');
  await you('您怎麼會讓他們改成這樣？','a');await wei('一本八千，買斷。她那學期的學費，是七千八。','n');
  await wei('多的兩百，我買了一個蛋糕。到家的時候，她已經睡了。','d');
  const c=G.c3||{},sh=c.sd&&c.sd.wei===1&&!((c.d||{}).fd||[]).includes('wei');
  if(sh){await you('合約不是碎掉了嗎？您可以說出來啊。');await wei('我們碎的是影本。正本在邱姐那裡，護貝過了。','s');}
  else await wei('合約第一條：「乙方從未寫過任何東西。」所以這疊紙不存在。你剛才讀的，是空氣。','s');
  await wei('我去倒杯水。大概十分鐘。','n');UI.close();await OFF.walk('wei',2.2,18);OFF.hide('wei');
  await nar('從這裡到茶水間，走路只要二十秒。');
  const a=await UI.ask('那疊黃掉的紙，就放在你面前。',[['拿去給若頤看','這件事，她應該第一個知道'],['疊整齊，放回原位','讓它再睡一晚'],['拍照，賣給 Vivian','她出五千，今天付清']]);G.d.M=a;UI.close();
  if(a===0){got('ms');st({sa:4});OFF.add('wei',2.4,18,'r');await wei('少了一疊。……桌子變得好大。','d');await nar('他沒有問是誰拿的。他把水放在你手上。水是溫的。');}
  if(a===1){st({sa:-5});OFF.add('wei',2.4,18,'r');await wei('疊得很齊。你也很會當作沒看見。這是這一行，最重要的才能。','n');}
  if(a===2){G.dirt++;st({sa:-12});OFF.add('viv',7.2,18.4,'l');OFF.face('you','r');await viv('五千，點一下。這麼慘的故事，我以為你會開一萬。','h');await you('妳要公開嗎？');await viv('公開就只能賣一次耶。我先放抽屜，跟你的收據放在一起。','h');}
  UI.close();
},
/* 3 簽名 */
async()=>{
  const D=G.d;UI.clock('週四 10:00');
  await scene('簽名','週四 10:00，策略長室',{yi:[4.5,5.6,'d'],you:[4.5,7.4,'u']},[4.5,6]);
  await yi('關門。','n');await yi('……再關緊一點。','n');await yi('這個門怎麼會有聲音？誰買的？叫他來聽。','a');
  await nar('她從最底層拿出一本書，《教養的根本》，初版。書背用膠帶黏過三次。');
  await yi('拿去給我爸簽名。不要說是誰的。','n');await you('您可以自己拿去呀。');
  await yi('我拿去，他會問我是哪一家分店的。','s');
  await nar('書自己攤開了。攤開在第八十七頁，那一頁的角，已經被摸成圓的。');got('p87');
  await nar('「她在黑暗裡，彈一台不存在的琴。我坐在樓梯上，沒有出聲。我想讓她知道，有人在聽。」');
  await nar('旁邊有鉛筆字，寫得很用力，像小孩寫的：「我有聽到你。」');
  await yi('我以前以為，家裡沒有人看過我。後來讀到這一頁。','d');
  await yi('他不是不管我。他只是不會講。……你那是什麼表情？','n');
  await you('（我應該管好我的臉。這家公司，連臉都有考績。）','d');UI.close();
  await UI.fade(true);OFF.cast({bo:[31,5.8,'d'],you:[31,7.2,'u']});OFF.look(31,6,0);UI.clock('週四 10:20');await UI.fade(false);
  await bo('簽名？來！這本書很好！你看，都翻爛了，一定是二手的吧？','h');
  const a=await UI.ask('沈博文打開筆蓋：「要寫給誰？」',[['「寫給若頤。」','照實說，不管她怎麼交代'],['「寫給一位讀者。」','照她交代的'],['「您手痠，我替您寫吧。」','你知道她想看到哪一句']]);D.S=a;UI.close();
  let t='';
  if(a===0){await bo('若頤！好名字！最近好多讀者都叫這個名字，是受我影響吧？','h');await nar('他低頭，一筆一畫，寫得很認真：「給若頤讀者：祝妳也有一個好爸爸。」');await you('（他沒有惡意。這才是最難翻譯的部分。）','d');}
  if(a===1){await bo('讀者！我最喜歡讀者了！讀者從來不會打斷我！','h');await nar('他寫：「孝順要及時。」簽完名，順手拿這本書，墊了一下茶杯。');}
  if(a===2){await bo('好啊！你的字，比我還像我！','h');await nar('你想了一下，寫下：「給若頤：那天晚上，我有聽到。」');await nar('手一點都沒有抖。門口有人經過，咳了一聲。');await you('（魏叔的第一本，大概也是這樣開始的。）','d');}
  UI.close();await UI.fade(true);OFF.cast({yi:[4.5,5.6,'d'],you:[4.5,7.4,'u']});OFF.look(4.5,6,0);UI.clock('週四 11:00');await UI.fade(false);
  if(a===0){await yi('「給若頤讀者」。','n');await nar('她把那行字看了兩遍。');await yi('……字有寫對。上次生日卡，他寫成別人。','d');st({yi:5,sa:-5});}
  if(a===1){await yi('上面怎麼有一圈水？','n');await you('他……墊了一下杯子。');await nar('她抽了一張面紙，按在那個圈上，按了很久。');await yi('沒關係。他有碰過。','d');st({yi:3,sa:-6});}
  if(a===2){await yi('……他寫的？','o');await you('對。','n');await nar('她把書抱在懷裡，抱了三秒。然後慢慢放開，又看了一次那行字。');await yi('他寫「若」，草字頭會斷。這個沒有斷。','n');await yi('……書留下，你出去。','d');st({yi:8,sa:-8});}
  if(D.M===0){
    await you('策略長。還有一樣東西，您應該先看。','n');OFF.prop('papers',5.6,6.4);
    await nar('她先看見字跡，再看見第八十七頁的草稿。那張紙，字是糊的。');
    await yi('這是魏叔的字。他負責打字，有草稿很正常。','n');
    await yi('……打字的人，為什麼會哭？','o');
    await nar('你沒有回答。她把書和草稿並排，一行一行地對。對到最後一行，手指停住了。');
    await yi('所以那天，樓梯上真的有人。','d');await yi('只是，不是他。','d');
    await nar('空調的聲音忽然變得很大。');
    await yi('明天我會去。我只問他一題：坐在第幾階。','n');
    await yi('他要是答得出來，我就當作今天沒有見過你。','d');st({yi:10});
  }else{await yi('明天照稿子唸就好。他寫的，我都信。','n');await you('（她說這句話的時候，很像七歲。）','d');st({sa:-5});}
  UI.close();
},
/* 4 擁抱彩排 */
async()=>{
  const D=G.d;UI.clock('週五 14:00');
  await scene('後台','週五 14:00，夫人室，擁抱彩排',{man:[21.4,5.8,'r'],bo:[22.8,5.8,'d'],yi:[24.2,5.8,'l'],du:[20.4,7,'r'],qiu:[25.4,7,'l'],you:[22.8,7.6,'u']},[22.8,6]);
  await du('全家擁抱，第七次彩排。三秒。手放背上，不要拍，拍了像在趕客人。','h');
  await bo('來！爸爸抱！','h');await nar('沈博文張開雙手，抱住了衣架。');OFF.shake(.005,180);
  await yi('爸。我在這邊。','n');await bo('喔！妳瘦了！難怪抱起來硬硬的！','h');UI.close();
  await Promise.all([OFF.walk('yi',23.4,5.8,40),OFF.walk('man',22.2,5.8,40)]);
  await du('一，二，三。放。','n');await wait(500);
  await du('……策略長，可以放了。','n');await nar('若頤沒有馬上放。那多出來的一秒，她用得很小心。');
  await qiu('超時一秒，攝影加班費兩百。','n');await man('從我女兒的零用錢扣。','h');UI.close();
  await UI.fade(true);OFF.cast({man:[22.8,5.6,'d'],you:[22.8,7.2,'u']});OFF.look(22.8,6,0);UI.clock('週五 14:40');await UI.fade(false);
  await man('你這幾天，很常去編輯部。','h');await man('第八十七頁，對不對？','n');await you('……您知道？','o');
  await man('那本書是我改的。四百頁，頁頁都是紅字。只有那一頁，我一個字都沒有動。','n');
  await man('那天晚上，我站在臥室門口。我也聽見她在彈。','d');
  await man('可是我一走過去，她就會停。她看到我，都會停。','d');
  await nar('她對著鏡子補口紅。補了兩次，都在同一個地方。');
  await man('所以書印出來，我拿給她，說是妳爸寫的。','n');
  await man('一個家，總要有一個人沒有做錯事。我挑了最不會露餡的那一個。','s');
  await you('他連自己寫過什麼都不知道。');await man('對呀。這種人最可靠，怎麼問，都問不出來。','h');
  if(D.M===0){await man('她今天沒有跟我頂嘴。一句都沒有。……你給她看了。','d');await nar('你沒有說話。她點點頭，好像你說了。');await man('六千。不是封口，來不及了。是等一下，你站遠一點。','n');}
  else await man('六千。這件事，到這面鏡子為止。','h');
  const a=await UI.ask('她把信封放在化妝台上，壓在口紅下面。',[['收下','六千塊，剛好是十二本半的書'],['「您為什麼不自己告訴她？」','把信封推回去'],['不收，也不說話','讓她自己猜']]);D.O=a;UI.close();
  if(a===0){st({ma:8,sa:-6});await man('謝謝。你收錢的樣子，很讓人放心。','h');}
  if(a===1){D.sn=(D.sn||0)+1;st({ma:-3,sa:12});await you('您為什麼不自己告訴她？','n');await man('告訴她什麼？說媽媽看見妳了，然後媽媽回房間睡覺？','d');await nar('口紅斷了。她把斷掉的那截，仔細地轉回去。');}
  if(a===2){st({ma:-3,sa:4});await man('不收。那你要的，比六千還多。這種人最貴。','s');}
  UI.close();
},
/* 5 發表會 */
async()=>{
  const D=G.d,J=D.J||{};UI.clock('週五 15:00');
  await scene('新書發表會','週五 15:00，大廳，直播中',STAGE({bo:[20.4,29.9,'l'],yi:[17.9,28.7,'d']}),[17.6,29.7]);setStage();LIVE.on(1204);
  LIVE.say('前排！','已買三本，還沒拆','老師好有氣質');
  await nar('燈亮了。第一排有一張空椅子，名牌寫著「前任」。老江說那是付過錢的，不准坐。');got('seat');
  // 沒管到的事、動過手腳的事，都在這裡長出來
  const g=J.gao,z=J.zhe,ph=k=>J[k]===undefined?0:J[k];
  if(ph('gao')===1){await gao('掌聲歡迎，沈老師！','h');await nar('開場只用了兩分鐘。他刪掉的三十八分鐘還含在嘴裡，臉色很不好。');}
  if(ph('gao')===2){await gao('讓我們用最熱烈的……默哀，歡迎沈老師！','h');await nar('六十個人低下頭。沈博文在一片死寂裡走上台，非常感動。');}
  if(ph('gao')===0){await gao('……話說沈老師的曾祖父，那年挑著一擔番薯……','h');await nar('講到祖父出生的時候，已經有來賓去換第二張停車券。');}
  UI.close();await OFF.walk('bo',16.2,28.7);OFF.face('bo','d');
  if(ph('gao')===2){await bo('謝謝。好久沒有人，這麼安靜地聽我說話了。','h');LIVE.say('誰過世了？','節哀','這開場好猛');}
  LIVE.set(2380);await nar('紅布落下，大背板亮相。');OFF.shake(.006,200);
  if(ph('ai')===1){await nar('一家三口，各看各的手機。來賓紛紛點頭，說這張好真實。');}
  if(ph('ai')===2){OFF.emote('man','！');await nar('四公尺寬的沈博文站在馬桶前面，笑得很驕傲。沒有沖水。');await bo('這張好！這張自然！','h');LIVE.say('？？？','他沒沖','原來是這種教養');G.d.hot=1;}
  if(ph('ai')===0){await nar('背板上的若頤有六根手指，右下角寫著「僅供預覽」。');await fang('多的那一根，是誰的？','o');await man('家人的。','h');}
  if(ph('ye')===1)await nar('六十位讀者同時點頭，三百五的點得比三百的深。');
  if(ph('ye')===2){await nar('六十張椅子，坐的全是離職員工。沒有人鬧事。他們坐得很直，手放在膝蓋上，像還在上班。');await ye('哇……好像同學會喔。怎麼大家都瞪著我？','o');}
  if(ph('ye')===0)await nar('沈博文擤了一下鼻涕。六十位臨時演員起立，鼓掌了兩分鐘。');
  if(ph('viv')===2){await say('viv','（從喇叭傳出來）那件衣服顯老，我故意說好看的。沈老師喔？他女兒生日，都是問我的呀。','h');await nar('全場都聽見了，直播也聽見了。只有她自己戴著耳機。');OFF.emote('man','＃');LIVE.say('哈哈哈哈','這個助理好敢','我也有這種同事');}
  if(ph('viv')===0){await nar('直播濾鏡認出一張人臉，替沈博文加了一對兔耳朵。沒有人敢講。');LIVE.say('好可愛','兔兔老師','媽我上電視了');}
  if(ph('viv')===1)await nar('鏡頭每次都早半秒移開。夫人的濕紙巾，一次都沒有入鏡。');
  await man('（對著鏡頭）台上台下，每一位同仁，都是我的孩子。我捨不得他們累。','h');await nar('鏡頭移開。她的笑還留在臉上，只有牙縫在動。');await man('第三排打瞌睡那個，月底處理掉。椅子記得先擦。','s');LIVE.say('夫人好溫柔','好想去這種公司上班');
  LIVE.set(5120);
  if(ph('pao')===1){await pao(`來喔！「${D.slo||'墊著這本，你的桌子會穩很多。'}」`,'h');await nar('十一位媽媽當場刷卡。有兩位問，效果能維持多久。');}
  if(ph('pao')===2){await fang('傳單寫，買一送一位員工。我買兩本，要這位，和那位。','n');await gao('本席？……本席有附保固嗎？','o');await qiu('一本四百八，他一天的薪水五百二。送掉比較划算。','n');}
  if(ph('pao')===0)await nar('大砲喊了一個早上的買一送一，沒有人知道送什麼。有三個人領到別人的雨傘。');
  UI.close();
  if(ph('zhe')===2){await bo('各位好我是沈博文我用三十年學會慢慢聽孩子說話謝謝大家','h');await nar('九秒。「慢慢」兩個字，是最快的。阿哲把速度調回來，朝你比了一個讚。');}
  if(ph('zhe')===0){await bo('我愛我的家人。我愛我的家人。我愛我的家人。','h');await nar('讀稿機卡住了。唸到第三次，若頤看了一眼手錶。');}
  if(ph('zhe')===1){await bo('我……愛我的家人。','h');await nar('停頓的位置剛剛好。看起來，他好像真的想了一下。');}
  if(ph('du')===1)await nar('三十個人同一秒落淚。左眼先，右眼跟上。');
  if(ph('du')===2)await nar('手帕一擦，三十個人哭到停不下來。有一位哭著哭著，說要去打電話給他爸爸，就沒有再回來。');
  if(ph('du')===0)await nar('全場在他說到「定價四百八」的時候哭了。時間不對，但是最真。');
  UI.close();
  // 讀稿機
  await zhe('接下來是正文。我去上廁所，你幫我按。有三個版本，不要按錯。','n');
  await you('（一版是新書。一版是有人補回去的原稿。還有一版，連括號裡的指示都沒刪。）','n');UI.close();
  const R=[
    [['新書版','我每天回家，陪家人吃晚飯。'],['補回「沒有」','我沒有每天回家，陪家人吃晚飯。'],['連括號一起','我每天回家，陪家人吃晚飯。（停兩秒，假裝在回想菜色。）']],
    [['新書版','我問過女兒，她最怕什麼。'],['補回「沒有」','我沒有問過女兒，她最怕什麼。'],['連括號一起','我問過女兒，她最怕什麼。（看右邊。另一個右邊。那是你女兒。）']],
    [['新書版','我把最好的時間，都給了孩子。'],['補回「沒有」','我沒有把最好的時間，給過孩子。'],['連括號一起','我把最好的時間，都給了孩子。（眼藥水在左邊口袋。）']],
    [['新書版','這本書，每一個字都是我寫的。'],['補回「沒有」','這本書，沒有一個字是我寫的。'],['連括號一起','這本書，每一個字都是我寫的。（這句唸快一點。）']]];
  const RE=[
    [()=>nar('若頤低頭看自己的鞋子。夫人笑得很穩。'),()=>yi('……這句倒是真的。','o'),()=>fang('他真的停了兩秒。我數了。','n')],
    [()=>yi('你問的是我的電話號碼。','s'),()=>nar('一位媽媽在台下寫筆記：「不要問。」畫了兩條線。'),async()=>{await nar('沈博文往左看，再往右看，對著一盆植物，慈祥地點頭。');}],
    [()=>qiu('他最好的時間是下午兩點到四點。那段時間，他在午睡。','n'),()=>fang('好誠實！我也是！','o'),()=>nar('他當場從左邊口袋拿出眼藥水，滴了三滴，掌聲更大了。')],
    [()=>nar('第一排傳來一聲咳嗽。很短，像被自己按住了。'),async()=>{await fang('太謙虛了！','h');await nar('全場起立鼓掌。真話就這樣大聲說出來了，沒有一個人相信。');},async()=>{await nar('「這句唸快一點」，他唸得非常慢。');await fang('為什麼要唸快一點？','o');}]];
  D.no=0;D.br=0;
  for(let i=0;i<4;i++){const k=await UI.tele(i+1,4,R[i]);if(k===1){D.no++;G.d.hot=(G.d.hot||0)+1;}if(k===2){D.br++;G.d.hot=(G.d.hot||0)+1;}
    await bo(R[i][k][1],'h');LIVE.set(5120+(i+1)*(k?3100:400));LIVE.say(...(k===1?['等等，他說什麼','這是反省文？','有點感人']:k===2?['他把括號唸出來了','哈哈哈哈','誰在操作啦']:['老師說得好','抄起來','已分享']));await RE[i][k]();UI.close();}
  if(D.no>=3){G.win++;st({mo:10,sa:10,ma:-8});await man('……操作讀稿機的，是哪一位？','h');await nar('她的笑容沒有動。只有眼睛，從你的鞋子，慢慢看到你的脖子。');}
  else if(D.br>=3){G.win++;st({mo:12,sa:12,bo:-3});await bo('（下台一鞠躬，不要再講了。）','h');await nar('他鞠了躬，又繼續講。');}
  else if(!D.no&&!D.br){st({ma:8,bo:8,sa:-8});await man('總召做得很好。整場，沒有一句真話。','h');}
  else await man('今天的稿子，好像有自己的想法。','s');
  UI.close();
},
/* 6 第幾階 */
async()=>{
  const D=G.d;UI.clock('週五 15:50');
  await scene('讀者提問','週五 15:50',STAGE(),[17.6,29.7]);setStage();LIVE.on(18200);
  await gao('讀者提問！限三題！題目已經發給各位了！','h');
  await fang('我這題是自己想的。第八十七頁，我太太看了哭三天。','n');
  await fang('沈老師，那天晚上，您坐在樓梯上聽女兒彈琴，是什麼心情？','n');
  await bo('樓梯？','o');await nar('他看向讀稿機。讀稿機上，什麼都沒有。');
  await bo('我們家有樓梯嗎？我記得是電梯啊！','h');LIVE.say('？','他自己寫的耶','八十七頁誰寫的');
  await nar('台下笑了。若頤沒有笑。她慢慢站了起來，手上沒有稿子。');OFF.face('yi','l');OFF.look(16.9,29.5,400);
  await yi('舊家有。十四階。','n');await yi('我七歲，琴剛拆。你坐在第幾階？','n');
  await bo('七歲？妳那時候，不是五歲嗎？','o');await yi('第幾階。','a');
  await bo('問得好！孩子願意發問，就是教育的成功！來，下一位！','h');
  await nar('有人鼓掌。拍了兩下，發現只有自己。');LIVE.set(64000);UI.close();await wait(500);
  OFF.shake(.008,260);await yi('爸，你根本不懂。','a');LIVE.set(231000);LIVE.say('……','天啊','她在哭嗎');
  await bo('我懂啊，我寫了三十年！','h');await yi('你連你寫過我，都不知道。','d');
  if(D.M===0)await nar('她手上有一疊黃掉的紙，捲成一卷，握得很緊。她沒有看爸爸，她看著第一排。');
  else{await yi('那是我這輩子，唯一覺得有爸爸的一個晚上。','d');await nar('第一排，魏叔的膝蓋上放著那疊黃掉的紙。他摀著嘴，肩膀一直在抖。');}
  if(D.M===2)await viv('（小聲）你那幾張照片，現在值十萬囉。要不要回購？','h');
  const f=await UI.ask('全場都沒有聲音。麥克風、直播開關、讀稿機，三樣都在你手邊。',[['把麥克風遞給魏叔','讓坐在樓梯上的人，自己說'],['切斷直播','這是他們家的事，到這裡就好'],['把黃掉的原稿，放上讀稿機','沈博文什麼都會唸']]);D.F=f;UI.close();
  if(f===0){
    await OFF.walk('you',18.3,30.8);OFF.face('you','l');OFF.look(17.4,30,350);
    await wei('合約說，我不能咳嗽。','n');await wei('沒有說，我不能站起來。','n');UI.close();OFF.burst('wei',10);
    await wei('第四階。第三階會響，我怕她聽見。','d');LIVE.set(402000);
    if(D.M===0){await yi('……有響過。響過一次。','d');await wei('那是我第一天。','d');await yi('我知道有人。我就彈得，比較大聲。','d');await nar('小葉請來的六十個人，忘了點頭。沒有人在演了。');LIVE.say('空氣琴怎麼大聲','嗚嗚嗚嗚','我要打給我爸');st({yi:15,mo:15,sa:10});}
    else{await yi('不要說了。','d');await wei('那天妳彈的是……','d');await yi('我說，不要說了！','a');await nar('她抱緊那本書，像怕有人拿走。已經有人拿走了，是你。');LIVE.say('她不知道？','在直播上才知道','關掉啦');st({yi:-15,mo:5,sa:-14});}
    await man('魏守文。合約第一條。','a');await wei('三十年了。您第一次，把我的名字叫對。','h');
    await man('違約金，三百萬。','n');
    await qiu('等一下。合約寫，他從未寫過任何東西。','n');await qiu('他要是沒寫過，就不算洩密。他要是寫過，合約就是假的。','s');
    await qiu('兩條路，都不用賠。我護貝的時候，就發現了。','h');
    await bo('老魏，你坐過我們家樓梯？怎麼不開燈呢？','o');await wei('怕她停。','d');
    await nar('沈博文張開嘴，又閉上。這是他今天，第一次沒有去看讀稿機。');
  }
  if(f===1){
    LIVE.off();OFF.shake(.006,200);await nar('你按下去。鏡頭的紅燈滅了。六十支手機，還亮著。');
    await man('……謝謝。','n');await nar('她第一次對你說這兩個字。聲音很小，像怕被邱姐聽到要付錢。');
    if(D.M===0){await yi('你明明知道，你還關。','d');await you('……對不起。','d');await yi('不用。關了也好。','n');await yi('不然連那一個晚上，都要變成別人的留言區。','d');await nar('她走到第一排，在魏叔面前站了一下。兩個人都沒有說話。她把那疊紙，放回他的膝蓋上。');st({yi:12,ma:5});}
    else{await yi('他只是忘了。對不對？','d');await nar('她問的不是爸爸，是你。');await you('對。他只是忘了。','n');await nar('你答得很快，很順，沒有一個贅字。魏叔抬起頭，看了你很久。');st({ma:12,sa:-12,yi:3});}
    await bo('喔，結束了嗎？那我可以吃便當了嗎？','h');
  }
  if(f===2){
    await nar('你把紙一張一張放上去。讀稿機亮了。沈博文鬆了一口氣，清了清喉嚨。');
    await bo('「我沒有把孩子教好。」','n');await bo('「女兒的畢業典禮，我沒有去。我在別人家的書房，寫怎麼陪女兒。」','n');
    LIVE.set(980000);await bo('「老師，這一段您不用哭，我已經哭過了。」','n');
    await nar('他連那句也唸了。全場靜了三秒，然後哭成一片。接著是掌聲，公司成立以來，最長的一次。');OFF.shake(.008,400);LIVE.say('他好誠實','我錯怪老師了','已買十本');
    await fang('沈老師！您太勇敢了！','o');await bo('謝謝！「作者，魏守文」！','h');await nar('他把最後一行也唸完了。大家都以為，那是他的筆名。');
    await qiu('這一分鐘，賣了一萬一千本。','n');
    if(D.M===0){await yi('那是你的書。','a');await wei('現在，是他的懺悔了。','d');await wei('我只有那麼一個後悔，他也拿去用了。','d');st({yi:-5});}
    else{await yi('「別人家的書房」……是什麼意思？','o');await nar('沒有人回答她。她順著所有人的眼神，看到了第一排。');await wei('他唸得，比我好。','d');st({yi:-10});}
    st({bo:12,mo:8,sa:-8});
  }
  UI.close();await wait(300);LIVE.off();
  await OFF.walk('you',18.9,30.9);OFF.face('you','d');
  await nar('散場以後，第一排那張空椅子上，多了一本攤開的書。第八十七頁，有人用鉛筆在頁尾寫了一行字。');
  await nar('「校對過。無誤。」');UI.close();
},
/* 7 熱搜 */
async()=>{
  const D=G.d;LIVE.off();UI.clock('週五 21:00');
  await scene('危機處理小組','週五 21:00，會議室',{man:[37,5.2,'r'],bo:[41.6,5.4,'l'],gao:[36.2,7.4,'r'],viv:[42,7.4,'l'],zhe:[40.6,7.8,'u'],ai:[37.6,7.8,'u'],qiu:[42.4,6.4,'l'],you:[39,7.8,'u']},[39,5.6]);
  await nar('「爸，你根本不懂」，熱搜第一名。六小時，四百萬次觀看。');
  await man('影片是誰傳上去的？','h');
  await gao('本席徹查了三個小時！全公司的手機都收了，總機連午餐都搜過！嫌犯，就在這個房間裡！','a');
  await viv('我有五支手機，每一支都有不在場證明喔。','h');
  await zhe('查到了。帳號叫「愛讀書的沈老師」。','n');await nar('所有人慢慢轉頭。');
  await bo('對啊，我傳的！標題也是我想的：「女兒說我不懂，謝謝她的肯定！」','h');
  await gao('……本案，偵結。','d');
  await qiu('書賣了八萬本。罵他的人，每人都買一本回去罵。','n');
  await man('那就讓他們罵久一點。','h');UI.close();
  const a=await UI.ask('小艾把留言區推到你面前：「一秒進來十則……要怎麼辦？」',[['照夫人的意思，刪掉真話','書會賣得更好'],['把真話置頂','讓後面的人看得到']]);D.R=a;UI.close();
  const w=await UI.mod(a?'置頂真話':'刪除真話',`看到說真話的留言，就點下去${a?'置頂':'刪掉'}。稱讚和廣告不要碰。失誤三次就失敗。`,[['沈老師好有風度',0],['他連女兒幾歲都答錯',1],['第一排的老人在哭',1],['書腰好漂亮',0],['我爸也不知道我幾歲',1],['女兒不孝！已買三本',0],['他自己的書他沒看過',1],['求西裝品牌',0],['所以是誰坐在樓梯上',1],['感人！測試帳號二',0]]);
  if(w){G.win++;if(a){st({mo:10,ma:-8,sa:8});await ai('置頂那則「我爸也不知道我幾歲」，有兩萬個人按讚……底下全是年紀。','d');}else{st({ma:8,sa:-10});await ai('刪乾淨了。……剛才有一則，是我用小帳號留的。你也刪掉了。','d');}}
  else{st({sa:-6});await ai('來不及了。留言區現在在團購保溫杯。','d');}
  UI.close();const r=await UI.combo('公司聲明','三欄各選一段，十分鐘後發出去。',[['本公司深感遺憾，','本公司深感榮幸，','本公司沒有感覺，'],['為沈女士當眾說了實話，','為讀者的理解能力，','為一位不願具名的作者，'],['謹此致歉。','並酌收諒解費三百。','並表示書還有貨。']]);
  await man(`「${r.t}」`,'h');await ['還不錯。看完，不知道是誰的錯。','很好。連道歉，都像在打折。','就發這個。最後一句，字放大。'].reduce((p,t,i)=>p.then(()=>i===r.i[2]?man(t,'h'):0),Promise.resolve());
  await ye('策略長送來一張假單，三天。事由寫：「找東西。」','n');
  await nar('夫人把假單拿過去，簽得很快。她身上有兩支筆，這次用的，是黑色的那支。');UI.close();
  // 書房
  await UI.fade(true,'<div>書房<small>週五 22:30</small></div>');OFF.cast({bo:[31,5.8,'d'],wei:[29.4,6.4,'r'],you:[31.6,7.6,'u']});OFF.look(31,6,0);UI.clock('週五 22:30');await UI.fade(false);
  await nar('書房的燈還亮著。沈博文戴著老花眼鏡，在看《教養的根本》。看得很慢，用手指著字。');
  await bo('老魏。這個爸爸，寫得真好。','d');
  if(D.F===0){await bo('你坐在樓梯上的時候，我在哪裡？','d');await wei('在樓上睡覺。','n');await bo('……睡得好嗎？','d');await wei('您打呼。她就是踩著您的呼聲，走下來的。','d');}
  else{await bo('半夜坐在樓梯上，不敢開燈……這個人，是誰啊？','d');await wei('沒有這個人。','n');await bo('可惜。我好想認識他。','d');}
  await bo('若頤……現在還怕黑嗎？','d');await wei('她不怕黑。她怕亮。燈一亮，她就得停。','d');
  await nar('沈博文坐了很久。然後他站起來，把燈關了。');UI.close();document.body.classList.add('dark');
  try{await wait(900);await nar('他在黑暗裡坐了十四分鐘。這次，沒有人在彈琴。');
    await bo('老魏。','d');await wei('在。','n');await bo('剛才這段不錯。幫我寫進下一本。','h');
    if(D.F===0){await wei('這本，您自己寫。','n');await nar('過了一會兒，黑暗裡傳來找筆的聲音。他找了很久。他不知道筆放在哪裡。');}
    else if(D.F===1&&D.M!==0){await wei('我老了。找他吧。','n');await nar('你感覺到，黑暗裡有兩個人，同時轉過頭來看你。');}
    else{await nar('魏叔沒有回答。樓下的影印機，正在加印。');}
    UI.close();}finally{document.body.classList.remove('dark');}
},
/* 8 結算 */
async()=>{
  LIVE.off();UI.close();$('#fade').classList.add('on');UI.clock('');UI.goal('');
  const D=G.d,J=D.J||{},hot=D.hot||0;
  const E=G.dirt>=3?['熱搜第一','viv','h',`這個禮拜，你動了 ${G.dirt} 次手腳，每一次都有人拍手。熱搜掛了三天，沒有人知道是你。Vivian 知道。她替你開了一個資料夾，檔名是你的生日。`]
    :D.F===0&&D.M===0?['作者','wei','d','《我沒有把孩子教好》重新出版，作者：魏守文。首刷三百本，沒有書腰。第一本是策略長買的，付現。隔天他收到一則訊息：「爸，我看到直播了。可以留一本給我嗎？」他看著第一個字，校對了一整晚。']
    :D.F===0?['絕版','yi','d','真相大白了。全國都知道坐在樓梯上的是魏叔，若頤是最後一個知道的，在四十萬人面前。那本黏過三次的初版，後來沒有再黏。她說你沒有做錯，只是沒有先敲門。']
    :D.F===2?['此處停頓','bo','h','沈博文靠著別人的懺悔，拿下年度父親。新書加印十萬本，封面多了一行：「一個男人，最誠實的告白」。魏叔去書店，把自己的一生翻到最後一頁，找到一個錯字。他沒有說。']
    :D.M===0?['第八十七頁','yi','n','全世界都以為她只是在罵爸爸，她沒有解釋。隔週，魏叔桌上多了一本黏過三次的舊書，請他簽名。他寫了又停，最後只寫：「第四階。」她看完，把書收回抽屜，鎖上，鑰匙給了他。']
    :['下一位作者','bo','h','你的那句「他只是忘了」，救了所有人。週一，你桌上多了一份合約，第一條：「乙方從未寫過任何東西。」一本八千，買斷。沈老師說，他從來沒有遇過這麼懂他的人。'];
  const PAY=[['本週薪資',6500],['認購新書二十本，員工價',-9120],['包膜費',-480],['擁抱超時一秒，你沒有提醒',-200],['感動稅（現場落淚，視同福利）',-150]];
  if(D.O===0)PAY.push(['夫人的六千',6000],['夫人的六千，預扣明年',-3000]);if(D.M===2)PAY.push(['二手原稿照片',5000],['收據保管費，每月',-300]);
  if(hot)PAY.push([`讀稿機效果獎金 ${hot} 次`,120*hot]);if(D.F===2)PAY.push(['代客懺悔，抽成',800]);if(D.F===1)PAY.push(['直播中斷，賠觀眾一人一元',-1200]);if(D.F===0)PAY.push(['借用麥克風',-90]);
  if(G.fh)PAY.push([`幫人 ${G.fh} 次，場地復原費`,-40*G.fh]);if(G.dirt)PAY.push([`害人 ${G.dirt} 次，節目效果費`,150*G.dirt]);if(D.sn)PAY.push([`頂嘴 ${D.sn} 次`,-120*D.sn]);
  const net=PAY.reduce((a,b)=>a+b[1],0),sc=(D.F===0&&D.M===0?5:D.M===0?3:0)+(D.R===1?1:0)+(G.win||0)+(G.dirt?0:2)+(G.crack?0:1),R=sc>=7?'乙':sc>=4?'丙':'丁';
  const GN={乙:'讀者評語：「看得出來，這個人有良心。建議下架。」',丙:'讀者評語：「中間很精彩，可惜他一直站在旁邊。」',丁:'讀者評語：「不知道他在這本書裡做什麼。」'}[R];
  const RV=[['bo','這位同仁很用心！我講話的時候，他都有在按按鈕！'],['man',D.O===0?'收錢，不多問。可以用。先不要跟他說，那是他自己的年終。':D.M===0?'他把東西給了她。……她昨天晚上，睡了十個小時。這筆先不算。':'他看過我照鏡子的樣子。記著。'],
    ['yi',D.F===0&&D.M!==0?'他沒有錯。只是我還沒想到，要怎麼跟沒有錯的人說話。':D.M===0?'他先拿給我看。整棟樓，只有他敲門。':D.S===2?'「若」的草字頭沒有斷。他寫的時候，有沒有哭？':'他說我爸只是忘了。他講得很好。太好了。'],
    ['jiang','椅子收好了。第一排那張，坐墊是熱的。可是我一直站在旁邊，沒有人坐過。'],['wei',D.F===1&&D.M!==0?'這孩子天生是寫這個的。我替他難過。':'他把我的字，看完了。這種讀者，三十年一個。']];
  const TIP='本章共有六種結尾。'+(D.F===0&&D.M===0?'試試看，把原稿放上讀稿機，會變成誰的書。':D.M===0?'提示：她已經知道了。那麼，誰還沒有說過話？':'提示：有些話，要先敲門，再打開麥克風。');
  const jn={0:'沒有人管',1:'你辦好了',2:'你動過手腳'};
  const p=UI.open(`<div class="endt"><img src="${ART.face(E[1],E[2])}" alt=""><div><p>第四章結尾</p><h2>${E[0]}</h2></div></div><p style="font-size:19px">${E[3]}</p>
  <div class="two"><div><h2 style="font-size:21px">發表會檢討</h2>${J4.map(k=>`<div class="pur"><span>${CAST[k].name}：${{zhe:'讀稿機',du:'哭場',ye:'讀者',ai:'背板',pao:'攤位',gao:'司儀',viv:'直播'}[k]}</span><b>${jn[J[k]||0]}</b></div>`).join('')}<div class="pur"><span>補回去的「沒有」</span><b>${D.no||0}／4</b></div><h2 style="font-size:21px">本週薪資單</h2><div class="pay"><p><span>姓名：${esc(G.name)}</span><b>總召</b></p>${PAY.map(([t,n])=>`<p><span>${t}</span><b>${n<0?'−':''}${Math.abs(n)}</b></p>`).join('')}<p class="net"><span>${net<0?'倒欠公司':'實領'}</span><b>${Math.abs(net)}</b></p><small>公司備註：${net<0?'可用新書抵。一本抵十元。':'其中一半，將以新書發放。'}</small></div></div>
  <div><h2 style="font-size:21px">讀者票選考績</h2><div class="grade"><b>${R}</b><p>${GN}</p></div>${RV.map(([k,t])=>`<div class="rv"><img src="${ART.face(k,'s')}" alt=""><p><b>${CAST[k].name}</b>${t}</p></div>`).join('')}<h2 style="font-size:21px">23:58，又一封信</h2><div class="quote" style="font-size:22px">刪掉「沒有」那兩個字的人，是我。夫人只說，書名不吉利。我刪了四百零九個。</div><h2 style="font-size:21px">下一章：離職潮</h2><p>看完直播，五十個人裡，有二十七個人回家想了一晚。週一早上，小葉的離職表印不夠了。</p><p style="background:#ffc93c;padding:10px 14px">${TIP}</p></div></div>
  <div class="row"><button class="big" id="nx">進入第五章</button><button class="big b2" id="x">回到標題</button><a class="big b3" href="${KOFI}" target="_blank" rel="noopener">贊助製作</a></div>`);
  $('#fade').classList.remove('on');
  return new Promise(r=>{p.querySelector('#x').onclick=()=>{UI.shut();r();};p.querySelector('#nx').onclick=()=>{UI.shut();r('next');};});
}
];
