/* 辦公室：Phaser 3 場景。地圖、走動、鏡頭、演出 */
const T=16, MW=44, MH=34;
const ROOMS=[ // 名稱, 內部 x1,x2,y1,y2, 門x[], 門y[], 地板色, 牆色
  ['策略長室',1,8,2,7,[4,5],[8,9],'#d9d3e6','#efeaf7'],['特助室',10,17,2,7,[13,14],[8,9],'#cfd8d2','#e6efe9'],['夫人室',19,26,2,7,[22,23],[8,9],'#d7a9b2','#f1d5da'],['書房',28,33,2,7,[30,31],[8,9],'#b98e63','#d8c3a0'],['會議室',35,42,2,7,[38,39],[8,9],'#b7c4d8','#dfe7f2'],
  ['編輯部',1,8,15,19,[4,5],[13,14],'#cdbf9f','#e9e0c6'],['財務部',10,15,15,19,[12,13],[13,14],'#b9c7dc','#dbe4f0'],['茶水間',21,26,15,19,[23,24],[13,14],'#f0d9a0','#fff0c4'],['人資部',28,32,15,19,[30],[13,14],'#eec5cd','#fbe2e6'],['總務部',34,37,15,19,[35,36],[13,14],'#d9b48a','#f0d8b8'],['資訊部',39,42,15,19,[40,41],[13,14],'#8d97b3','#b3bcd4'],
  ['課程部',1,11,27,31,[5,6],[25,26],'#cdbbdc','#e6daf0'],['大廳',13,23,27,31,[17,18,19],[25,26],'#e7e3dc','#d8322a'],['業務部',25,33,27,31,[29,30],[25,26],'#e2b3a4','#f6d6cb'],['行銷部',35,42,27,31,[38,39],[25,26],'#f1dc8c','#fdf0ba']];
const HALLS=[[1,42,10,12],[17,19,13,21],[1,42,22,24]];
const FURN=[ // 物件, 中心x(格), 底y(格)
  ['window',2.5,2],['window',7,2],['bigdesk',4.5,4.2],['plant',8.3,3.4],['sofa',2.6,7.6],
  ['board',14,2],['desk',11.3,4.4],['desk',16.3,4.4],['ydesk',16.7,7.7],['printer',10.9,7.6],
  ['window',20.5,2],['window',25.3,2],['bigdesk',22.8,4.2],['plant',19.6,3.4],['plant',26.4,3.4],['sofa',25.4,7.6],
  ['shelf',29,3.2],['shelf',33,3.2],['bigdesk',31,5],
  ['board',39,2],['table',39,6],['plant',35.6,3.4],['plant',42.4,3.4],
  ['shelf',2,16.2],['shelf',7.8,16.2],['desk',2.3,19.4],['desk',7.5,19.4],
  ['cabinet',10.8,16.2],['cabinet',15.2,16.2],['desk',11.3,19.4],['desk',14.6,19.4],
  ['coffee',22,16.2],['fridge',26.2,16.2],['stool',22,18.6],['stool',25.2,18.6],['stool',23.6,19.6],
  ['cabinet',28.7,16.2],['plant',32.4,16],['desk',29,19.4],['desk',32,19.4],
  ['boxes',34.8,16.2],['boxes',37.2,19.6],['desk',35,19.4],
  ['server',39.7,16.2],['server',42.3,16.2],['desk',40,19.4],['desk',42,17.9],
  ['board',3,27],['board',9,27],['desk',2.4,29.4],['desk',5.6,31.4],['desk',8.8,29.4],['desk',10.9,31.4],['plant',11.4,28.4],
  ['motto',15.2,26.9],['recep',21,29.2],['sofa',15,31.4],['plant',13.5,28.4],['plant',23.4,31.6],
  ['desk',26,29.4],['desk',28.5,31.4],['desk',32,29.4],['desk',33,31.6],['board',32.3,27],
  ['desk',36.2,29.4],['desk',40.7,29.4],['desk',36.6,31.6],['desk',41.6,31.6],['board',36.5,27],
  ['plant',1.6,11.4],['plant',42.4,11.4],['plant',1.6,23.4],['plant',42.4,23.4]];
const EXTRA=[[2.3,19],[7.5,19],[14.6,19],[32,18.9],[42,17.4],[2.4,29],[5.6,31],[8.8,29],[26,29],[28.5,31],[33,31.2],[36.2,29],[36.6,31.2],[41.6,31.2],[11.3,19]];

const OFF=(()=>{
  let props=[],sc,pl,grid,solids=[],A={},marks={},free=false,ready,readyP=new Promise(r=>ready=r),keys,joy={x:0,y:0},near=null,machine,vin,emos=[],signs=[],dlgH=0,focusT=null,route=null;
  const ov=()=>document.getElementById('ov');
  const px=v=>v*T;
  class S extends Phaser.Scene{
    create(){
      sc=this;
      for(const id in CAST){const t=this.textures.addCanvas('c_'+id,ART.sheet(id));for(let r=0;r<4;r++)for(let f=0;f<3;f++)t.add(r*3+f,0,f*16,r*24,16,24);}
      for(const k in ART.F)this.textures.addCanvas('f_'+k,ART.furn(k));
      this.textures.addCanvas('map',drawMap());
      this.add.image(0,0,'map').setOrigin(0).setDepth(-10);
      for(const [k,x,y] of FURN){const f=ART.F[k];
        const im=this.add.image(Math.round(px(x)),Math.round(px(y)),'f_'+k).setOrigin(.5,1).setDepth(f[2]?px(y):-5);
        if(k==='coffee')machine=im;
        if(k==='stool')(this.stools=this.stools||[]).push(im);
        if(f[2]){const s={x:im.x-f[0]/2,y:im.y-f[2],w:f[0],h:f[2],im};solids.push(s);}
      }
      vin=this.add.image(px(23.1),px(15.3),'f_vinegar').setOrigin(.5,1).setDepth(px(16.3));
      EXTRA.forEach(([x,y],i)=>{const a=actor('ex'+i,x,y,'d');a.s.setDepth(a.s.y-6);this.tweens.add({targets:a.s,y:'-=1',yoyo:true,repeat:-1,duration:500+i*70,hold:300+i*50,ease:'Stepped'});});
      keys=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT',false);
      this.cameras.main.setBackgroundColor('#1c1420').setBounds(0,-50,MW*T,MH*T+170).setRoundPixels(true);
      zoom();this.scale.on('resize',zoom);
      ROOMS.forEach(r=>{const e=document.createElement('b');e.className='sign';e.textContent=r[0];ov().append(e);signs.push([e,(r[5][0]+r[5].length/2)*T,r[6][0]===8?(r[6][1]+1)*T-6:r[6][0]*T+4]);});
      // 點人：走過去說話；點地板：走過去
      this.input.on('pointerdown',p=>{if(!free||!pl)return;const x=p.worldX,y=p.worldY;let id=null,bd=18;
        for(const k in A){if(k==='you'||!A[k].s.visible)continue;const d=Math.hypot(A[k].s.x-x,A[k].s.y-12-y);if(d<bd){bd=d;id=k;}}
        if(!id&&Math.hypot(px(22)-x,px(15.6)-y)<16)id='machine';
        if(id)api.goto(id);else plan(x,y,14,null);});
      ready();
    }
    update(t,dt){
      dt=Math.min(dt,50);
      if(pl&&free){
        let x=(keys.D.isDown||keys.RIGHT.isDown)-(keys.A.isDown||keys.LEFT.isDown)+joy.x,y=(keys.S.isDown||keys.DOWN.isDown)-(keys.W.isDown||keys.UP.isDown)+joy.y;
        const m=Math.hypot(x,y);
        if(m>.2)route=null;
        if(route)step(dt);
        else if(m>.2){x/=Math.max(1,m);y/=Math.max(1,m);const v=.105*dt;
          if(!hit(pl.s.x+x*v,pl.s.y))pl.s.x+=x*v; if(!hit(pl.s.x,pl.s.y+y*v))pl.s.y+=y*v;
          pl.dir=Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):(y>0?'d':'u');pl.mv=true;}
        else pl.mv=false;
        near=null;let bd=30;
        for(const id in A){if(id==='you'||!A[id].s.visible)continue;const d=Math.hypot(A[id].s.x-pl.s.x,A[id].s.y-pl.s.y);if(d<bd){bd=d;near=id;}}
        const md=Math.hypot(px(22.5)-pl.s.x,px(16.9)-pl.s.y);if(md<26&&(!near||marks.machine)){near='machine';}
      }
      for(const id in A){const a=A[id];if(id.startsWith('ex'))continue;a.s.setDepth(a.s.y);frame(a,t);}
      UI.near(free?near:null);
      overlay(t);
    }
  }
  // 自動走路：8px 格點的廣度優先搜尋
  function open(x,y,skip){
    for(const [dx,dy] of [[-5,-1],[5,-1],[-5,-5],[5,-5]]){const gx=Math.floor((x+dx)/T),gy=Math.floor((y+dy)/T);if(!grid[gy]||!grid[gy][gx])return false;}
    for(const s of solids)if(s.im.visible&&x+5>s.x&&x-5<s.x+s.w&&y>s.y&&y-5<s.y+s.h)return false;
    for(const id in A){if(id==='you'||id===skip||id.startsWith('ex')||!A[id].s.visible)continue;const s=A[id].s;if(Math.abs(s.x-x)+Math.abs(s.y-y)*1.4<10)return false;}
    return true;}
  function plan(tx,ty,rad,id){
    const W=MW*2,H=MH*2,from=new Int32Array(W*H).fill(-1),q=[];let sx=Math.round(pl.s.x/8),sy=Math.round(pl.s.y/8),best=null;
    for(let r=0;r<4&&!best;r++){let bd=1e9;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const x=sx+i,y=sy+j,d=Math.hypot(x*8-pl.s.x,y*8-pl.s.y);if(d<bd&&open(x*8,y*8)){bd=d;best=[x,y];}}}
    if(!best)return false;
    const s=best[1]*W+best[0];from[s]=s;q.push(s);
    for(let h=0;h<q.length;h++){const n=q[h],x=n%W,y=n/W|0;
      if(Math.hypot(x*8-tx,y*8-ty)<=rad){const ps=[];let k=n;for(;;){ps.unshift([k%W*8,(k/W|0)*8]);if(from[k]===k)break;k=from[k];}route={ps,id};return true;}
      for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+i,b=y+j,k=b*W+a;if(a<1||b<1||a>=W||b>=H||from[k]>=0||!open(a*8,b*8))continue;from[k]=n;q.push(k);}}
    return false;}
  function step(dt){let v=.17*dt*(UI.fast()?4:1);
    while(v>0&&route.ps.length){const [x,y]=route.ps[0],dx=x-pl.s.x,dy=y-pl.s.y,d=Math.hypot(dx,dy);
      if(d>.5)pl.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');
      if(d<=v){pl.s.setPosition(x,y);route.ps.shift();v-=d;}else{pl.s.x+=dx/d*v;pl.s.y+=dy/d*v;v=0;}}
    pl.mv=true;
    if(!route.ps.length){const id=route.id;route=null;pl.mv=false;if(id){const a=id==='machine'?{x:px(22),y:px(15)}:A[id].s,dx=a.x-pl.s.x,dy=a.y-pl.s.y;pl.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');if(UI.onAct)UI.onAct(id);}}}
  function frame(a,t){const r={d:0,l:1,r:2,u:3}[a.dir];const f=a.mv?[1,0,2,0][Math.floor(t/110)%4]:0;a.s.setFrame(r*3+f);}
  function actor(id,x,y,dir='d'){
    let a=A[id];
    if(!a){a=A[id]={s:sc.add.sprite(0,0,'c_'+id,0).setOrigin(.5,1),dir,mv:false};}
    a.s.setPosition(px(x),px(y)).setVisible(true).setAngle(0).setScale(a.k=id==='kid'?.75:1);a.dir=dir;a.mv=false;a.home=[x,y];if(id==='you')pl=a;return a;
  }
  function hit(x,y){
    for(const [dx,dy] of [[-5,-1],[5,-1],[-5,-5],[5,-5]]){const gx=Math.floor((x+dx)/T),gy=Math.floor((y+dy)/T);if(!grid[gy]||!grid[gy][gx])return true;}
    for(const s of solids)if(s.im.visible&&x+5>s.x&&x-5<s.x+s.w&&y>s.y&&y-5<s.y+s.h)return true;
    for(const id in A){if(id==='you'||id.startsWith('ex')||!A[id].s.visible)continue;const s=A[id].s,d=Math.abs(s.x-x)+Math.abs(s.y-y)*1.4;if(d<10&&d<Math.abs(s.x-pl.s.x)+Math.abs(s.y-pl.s.y)*1.4)return true;}
    return false;
  }
  function drawMap(){
    grid=Array.from({length:MH},()=>Array(MW).fill(0));
    const c=ART.mk(MW*T,MH*T),g=c.getContext('2d'),R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h);};
    R(0,0,MW*T,MH*T,'#3a2a3e');
    const floor=(x1,x2,y1,y2,k,kind)=>{for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++){grid[y][x]=1;
      R(x*T,y*T,T,T,k);
      if(kind==='wood'){R(x*T,y*T+7,T,1,ART.hex(k,.88));R(x*T,y*T+15,T,1,ART.hex(k,.88));R(x*T+((y%2)?4:11),y*T,1,7,ART.hex(k,.9));}
      else if(kind==='tile'){if((x+y)%2)R(x*T,y*T,T,T,ART.hex(k,.94));}
      else {R(x*T+((x*5+y*3)%13),y*T+((x*3+y*7)%13),1,1,ART.hex(k,.86));R(x*T+((x*7+y*5)%13),y*T+((x+y*11)%13),1,1,ART.hex(k,1.1));}
    }};
    HALLS.forEach(h=>floor(h[0],h[1],h[2],h[3],'#c9ccd6','tile'));
    const kinds={書房:'wood',編輯部:'wood',夫人室:'x',茶水間:'tile',大廳:'tile',總務部:'wood'};
    ROOMS.forEach(r=>{const [n,x1,x2,y1,y2,dx,dy,fc,wc]=r;
      floor(x1,x2,y1,y2,fc,kinds[n]);
      // 北牆面
      R(x1*T,(y1-1)*T-8,(x2-x1+1)*T,T+8,wc);R(x1*T,(y1-1)*T-8,(x2-x1+1)*T,2,ART.hex(wc,1.08));R(x1*T,y1*T-3,(x2-x1+1)*T,3,ART.hex(wc,.72));
      R(x1*T,y1*T,(x2-x1+1)*T,3,'rgba(28,20,32,.18)');
      if(r[0]==='大廳'){for(let x=x1;x<=x2;x++)R(x*T,(y1-1)*T-8,1,T+5,'#b82620');}
      dx.forEach(x=>dy.forEach(y=>{grid[y][x]=1;R(x*T,y*T,T,T,ART.hex('#c9ccd6',.93));}));
      const a=dx[0]*T,w=dx.length*T,y0=dy[0]*T;R(a-2,y0,2,2*T,'#7d4f25');R(a+w,y0,2,2*T,'#7d4f25');
      if(dy[0]===8)R(a,y0,w,2,'#7d4f25');
    });
    // 上排房間的南牆（走廊看得到的牆面）
    for(let x=1;x<=42;x++){if(!grid[9][x]){R(x*T,9*T-4,T,T+4,'#aab0c2');R(x*T,9*T-4,T,2,'#d4d8e4');R(x*T,10*T-3,T,3,'#737a92');}R(x*T,10*T,T,3,grid[9][x]?'rgba(0,0,0,0)':'rgba(28,20,32,.18)');
      if(!grid[21][x]){R(x*T,21*T-4,T,T+4,'#aab0c2');R(x*T,21*T-4,T,2,'#d4d8e4');R(x*T,22*T-3,T,3,'#737a92');R(x*T,22*T,T,3,'rgba(28,20,32,.18)');}}
    // 大廳地毯
    R(17*T,27*T,3*T,5*T,'#d8322a');R(17*T+2,27*T,1,5*T,'#ffc93c');R(20*T-3,27*T,1,5*T,'#ffc93c');
    return c;
  }
  let Z=3;
  function zoom(){const w=innerWidth,h=innerHeight;Z=Math.max(2,Math.min(4,Math.round(Math.min(w/250,h/200))));sc.cameras.main.setZoom(Z);if(pl&&!focusT)follow();else if(focusT)look(...focusT,0);}
  function follow(){focusT=null;sc.cameras.main.stopFollow();sc.cameras.main.startFollow(pl.s,true,.18,.18,0,8);}
  function look(x,y,ms=350){ // 對話時把焦點往上抬，不被對話框擋住
    focusT=[x,y];const c=sc.cameras.main;c.stopFollow();const off=Math.min(innerHeight*.17,150)/Z;
    if(ms)c.pan(px(x),px(y)+off-10,ms,'Sine.easeInOut',true);else{c.panEffect.reset();c.centerOn(px(x),px(y)+off-10);}
  }
  const scr=(x,y)=>{const v=sc.cameras.main.worldView;return[(x-v.x)*Z,(y-v.y)*Z];};
  function put(e,x,y,pad=0){const[a,b]=scr(x,y);const vis=a>-90&&b>-40&&a<innerWidth+90&&b<innerHeight+40;e.style.display=vis?'':'none';if(vis)e.style.transform=`translate(${Math.round(a)}px,${Math.round(b)}px) translate(-50%,-100%)`;}
  function overlay(t){
    signs.forEach(([e,x,y])=>put(e,x,y));
    for(const id in marks){const m=marks[id],p=id==='machine'?{x:px(22),y:px(14.5)}:A[id]&&{x:A[id].s.x,y:A[id].s.y-26};if(p){m.im.setPosition(p.x,p.y+Math.round(Math.sin(t/180)*2)).setVisible(free);
      const[a,b]=scr(p.x,p.y),W=innerWidth,H=innerHeight,out=a<20||b<70||a>W-20||b>H-30;m.e.style.display=free&&out&&(m.main)?'':'none';
      if(out){const cx=W/2,cy=H/2,an=Math.atan2(b-cy,a-cx),k=Math.min((W/2-44)/Math.abs(Math.cos(an)||.001),(H/2-100)/Math.abs(Math.sin(an)||.001));m.e.style.transform=`translate(${cx+Math.cos(an)*k}px,${cy+Math.sin(an)*k}px) translate(-50%,-50%) rotate(${an}rad)`;}}}
    emos=emos.filter(o=>{if(t>o.t){o.e.remove();return false;}const a=A[o.id];if(a)put(o.e,a.s.x,a.s.y-24);return true;});
  }
  const api={
    readyP,A,joy,
    boot(){new Phaser.Game({type:Phaser.AUTO,parent:'game',pixelArt:true,backgroundColor:'#1c1420',scale:{mode:Phaser.Scale.RESIZE,width:'100%',height:'100%'},input:{keyboard:{capture:[]}},scene:S,banner:false,audio:{noAudio:true}});return readyP;},
    /* cast({man:[x,y,dir]}) 換場：沒列到的主要角色全部退場 */
    // 臨時道具，換場時自動收掉
    prop(k,x,y,d){const im=sc.add.image(Math.round(px(x)),Math.round(px(y)),'f_'+k).setOrigin(.5,1).setDepth(d??px(y));props.push(im);sc.tweens.add({targets:im,y:{from:im.y-14,to:im.y},alpha:{from:0,to:1},duration:260,ease:'Bounce.easeOut'});return im;},
    cast(o){props.forEach(p=>p.destroy());props=[];for(const id in A)if(!id.startsWith('ex')&&!(id in o))A[id].s.setVisible(false);for(const id in o)actor(id,...o[id]);},
    add(id,...p){actor(id,...p);},hide(id){if(A[id])A[id].s.setVisible(false);},
    look,follow,zoomOf:()=>Z,
    going:()=>!!route,
    goto(id){if(!free)return false;const a=id==='machine'?{x:px(22.5),y:px(16.9)}:A[id]&&A[id].s;return !!a&&plan(a.x,a.y,20,id);},
    free(v){free=v;route=null;if(pl)pl.mv=false;if(v)follow();},isFree:()=>free,
    near:()=>near,
    face(id,d){if(A[id])A[id].dir=d;},
    walk(id,x,y,sp=70){const a=A[id];if(!a)return Promise.resolve();const d=Math.hypot(px(x)-a.s.x,px(y)-a.s.y);a.dir=Math.abs(px(x)-a.s.x)>Math.abs(px(y)-a.s.y)?(px(x)>a.s.x?'r':'l'):(px(y)>a.s.y?'d':'u');a.mv=true;
      return new Promise(r=>sc.tweens.add({targets:a.s,x:px(x),y:px(y),duration:Math.max(60,d/sp*1000/(UI.fast()?4:1)),onComplete(){a.mv=false;r();}}));},
    async path(id,...ps){for(const p of ps)await api.walk(id,...p);},
    mark(ids,main=true){for(const k in marks){marks[k].im.destroy();marks[k].e.remove();delete marks[k];}
      ids.forEach(id=>{const e=document.createElement('i');e.className='arrow';ov().append(e);marks[id]={im:sc.add.image(0,0,'f_mark').setOrigin(.5,1).setDepth(9999),e,main};});},
    talk(id){const a=A[id];if(!a||!a.s.visible||id.startsWith('ex'))return;sc.tweens.add({targets:a.s,scaleY:{from:1.12*a.k,to:a.k},scaleX:{from:.94*a.k,to:a.k},duration:160});},
    emote(id,txt,ms=1300){const e=document.createElement('b');e.className='emo';e.textContent=txt;ov().append(e);emos.push({id,e,t:sc.time.now+ms});},
    shake(n=.006,ms=220){sc.cameras.main.shake(ms,n);},
    burst(id,n=14){const a=A[id];if(!a)return;for(let i=0;i<n;i++){const f=sc.add.image(a.s.x,a.s.y-14,'f_feather').setDepth(9998).setScale(.7).setAngle(Math.random()*360);const an=Math.random()*6.28,d=20+Math.random()*50;
      sc.tweens.add({targets:f,x:f.x+Math.cos(an)*d,y:f.y+Math.sin(an)*d*.6-20,angle:'+=200',duration:380,ease:'Quad.easeOut',onComplete(){sc.tweens.add({targets:f,y:f.y+60,x:f.x+(Math.random()*30-15),alpha:0,angle:'+=160',duration:1200+Math.random()*700,onComplete(){f.destroy();}});}});}},
    machine(v){machine.setTexture(v?'f_coffee':'f_counter');vin.setVisible(v);},
    stools(n){sc.stools.forEach((s,i)=>s.setVisible(i<n));},
    fade(on){return UI.fade(on);},
    roomOf(id){const[x,y]=A[id].home,r=ROOMS.find(r=>x>=r[1]&&x<r[2]+1&&y>=r[3]-1&&y<=r[4]+1.2);return r?r[0]:'走廊';},
    roomAt(){if(!pl)return'';const x=pl.s.x/T,y=pl.s.y/T;const r=ROOMS.find(r=>x>=r[1]&&x<r[2]+1&&y>=r[3]-1&&y<=r[4]+1.2);return r?r[0]:'走廊';},
    tp(x,y){pl.s.setPosition(px(x),px(y));}
  };
  return api;
})();
