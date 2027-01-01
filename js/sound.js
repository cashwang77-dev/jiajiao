/* 聲音：全部即時合成，不需音檔。配樂依場景換（MOOD），由 plus.js 看時鐘、場景標題和小遊戲決定 */
const SND=(()=>{
  let ac,master,mus,on=true,step=0,next=0,cur='lobby',want='lobby',hush=0,noiseB;try{on=localStorage.jj_mute!=='1';}catch(e){}
  const hz=n=>440*Math.pow(2,(n-69)/12),K={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  // 樂譜：音名＋八度，點是休止。C#4＝升、Bb3＝降
  const P=s=>s.trim().split(/\s+/).map(x=>{if(x==='.')return 0;const m=/^([A-G])([#b]?)(\d)$/.exec(x);if(!m)throw new Error('音名 '+x);return 12*(+m[3]+1)+K[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);});
  const MOOD={
    // 大廳：電梯裡那種，幸福得有點過頭
    lobby:{t:.17,w:'sine',v:.05,b:P('C3 . G3 . E3 . G3 . A2 . E3 . C3 . E3 . D3 . A3 . F3 . A3 . G2 . D3 . B2 . D3 .'),m:P('E5 . G5 . . E5 . C5 . . A4 . C5 . . . F5 . A5 . . F5 . D5 . . B4 . D5 . G5 .'),h:.004},
    // 辦公室：走音的爵士
    office:{t:.172,w:'square',v:.018,b:P('A2 . E3 . A2 . Eb3 . G2 . D3 . G#2 . Eb3 E3 F2 . C3 . F2 . B2 . E2 . B2 . E2 G#2 B2 D3'),m:P('. . A4 . C5 . B4 A4 . . G4 . G#4 . . . . . F4 . A4 . G#4 F4 . E4 . G#4 B4 . . .'),h:.006,key:1},
    // 打聽：踮著腳走
    sneak:{t:.19,w:'triangle',v:.05,b:P('D3 . . A3 . . D3 . C3 . . G3 . . C3 . Bb2 . . F3 . . Bb2 . A2 . . E3 . C#3 . .'),m:P('. . F4 . . E4 . . . . E4 . . D4 . . . . D4 . F4 . . . . . C#4 . E4 . A4 .'),h:.005},
    // 開會：沒有人敢先咳嗽
    tense:{t:.15,w:'sawtooth',v:.014,b:P('D2 D2 . D2 D2 . D2 . D2 D2 . D2 Eb2 . D2 . Bb1 Bb1 . Bb1 Bb1 . Bb1 . A1 A1 . A1 C#2 . E2 .'),m:P('. . . . D4 . . . . . . . Eb4 . D4 . . . . . F4 . . . . . E4 . . . C#4 .'),h:.007},
    // 小遊戲：手忙腳亂
    game:{t:.115,w:'square',v:.016,b:P('C3 . G3 . C3 . G3 . F2 . C3 . G2 . D3 . A2 . E3 . A2 . E3 . D3 . A3 . G2 . B2 .'),m:P('G4 C5 E5 . G5 . E5 C5 A4 . C5 . B4 . D5 . C5 E5 A5 . E5 . C5 . F5 E5 D5 . B4 . G4 .'),h:.008},
    // 活動與直播：典禮進行曲
    show:{t:.145,w:'square',v:.018,b:P('C3 . G2 . C3 . G2 . F3 . C3 . G2 . D3 . E3 . B2 . A2 . E3 . D3 . G2 . C3 . G2 .'),m:P('C5 . C5 D5 E5 . G5 . A5 . G5 . D5 . . . E5 . E5 G5 C5 . . . F5 . D5 B4 C5 . . .'),h:.008},
    // 下班以後
    night:{t:.3,w:'sine',v:.055,b:P('A2 . . . E3 . . . F2 . . . C3 . . . C3 . . . G3 . . . E2 . . . B2 . . .'),m:P('. . C5 . B4 . A4 . . . A4 . G4 . . . . . E4 . G4 . C5 . . . B4 . G#4 . . .'),h:0}
  };
  function init(){if(ac){if(ac.state==='suspended'&&!document.hidden)ac.resume();return;}try{ac=new (window.AudioContext||webkitAudioContext)();}catch(e){return;}
    master=ac.createGain();master.gain.value=on?.5:0;master.connect(ac.destination);mus=ac.createGain();mus.connect(master);
    noiseB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    next=ac.currentTime+.1;setInterval(seq,60);}
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();});
  function tone(f,t,d,type,v,f2,to=master){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(to);o.start(t);o.stop(t+d+.02);}
  function noise(t,d,v,f,q=1,type='bandpass',to=master){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseB;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(to);s.start(t,Math.random()*.5);s.stop(t+d+.02);}
  function seq(){if(!ac||ac.state!=='running')return;const now=ac.currentTime;
    if(now<hush){next=hush;return;}
    if(want!==cur){cur=want;step=0;next=now+.12;mus.gain.cancelScheduledValues(now);mus.gain.setValueAtTime(.0001,now);mus.gain.linearRampToValueAtTime(1,now+.9);}
    if(next<now)next=now+.05;const M=MOOD[cur];
    while(next<now+.2){const i=step%32,bar=Math.floor(step/32)%4;
      if(M.b[i])tone(hz(M.b[i]),next,M.t*1.3,'triangle',.13,0,mus);
      if(M.m[i]&&bar!==3)tone(hz(M.m[i]+(bar===2&&cur!=='show'?12:0)),next,M.w==='sine'?M.t*2.4:M.t*.8,M.w,M.v,0,mus);
      if(M.h&&i%4===2)tone(5200,next,.025,'square',M.h,0,mus);
      if(M.key&&Math.random()<.22)noise(next+Math.random()*.1,.03,.03,2600+Math.random()*900,3,'bandpass',mus); // 遠處打字聲
      step++;next+=M.t;}}
  const api={init,MOOD,
    mood(m){if(MOOD[m])want=m;},now:()=>want,
    // 音樂驟停幾秒，再從頭來
    cut(s=2){if(!ac)return;const t=ac.currentTime;hush=t+s;mus.gain.cancelScheduledValues(t);mus.gain.setValueAtTime(0,t);mus.gain.setValueAtTime(1,t+s);step=0;},
    mute(){on=!on;try{localStorage.jj_mute=on?'0':'1';}catch(e){}if(master)master.gain.value=on?.5:0;return !on;},muted:()=>!on,
    blip(id){if(!ac)return;const p={man:560,yi:640,bo:210,gao:260,viv:600,jiang:180,qiu:430,ye:680,wei:200,fang:230}[id]||380;tone(p*(.94+Math.random()*.12),ac.currentTime,.05,'square',.022);},
    ok(){if(!ac)return;[72,76,79,84].forEach((n,i)=>tone(hz(n),ac.currentTime+i*.07,.18,'square',.05));},
    bad(){if(!ac)return;tone(200,ac.currentTime,.4,'sawtooth',.07,70);},
    get(){if(!ac)return;tone(hz(79),ac.currentTime,.08,'square',.05);tone(hz(86),ac.currentTime+.08,.2,'square',.05);},
    hit(){if(!ac)return;tone(150,ac.currentTime,.22,'square',.11,45);},
    note(n){if(ac)tone(hz(n),ac.currentTime,.5,'triangle',.14);},
    tick(){if(ac)tone(900,ac.currentTime,.03,'square',.02);},
    fx(n){if(!ac||ac.state!=='running')return;const t=ac.currentTime;({
      cold(){tone(62,t,1.5,'sine',.3,40);tone(hz(61),t,1.1,'sine',.03);tone(hz(62),t,1.1,'sine',.03);},
      phone(){for(const a of [0,.5])for(let i=0;i<6;i++)tone(i%2?1180:940,t+a+i*.05,.05,'square',.03);},
      clap(){for(let i=0;i<26;i++)noise(t+Math.random()*1.1,.05,.09,1100+Math.random()*900,1.2);},
      stamp(){tone(95,t,.13,'sine',.4,50);noise(t,.05,.2,700);},
      door(){noise(t,.22,.07,380,2);tone(80,t+.2,.12,'sine',.3,45);},
      paper(){noise(t,.14,.07,3800,.8);noise(t+.1,.12,.05,5200,.8);},
      snap(){noise(t,.03,.16,3000,2);noise(t+.08,.05,.12,2200,2);},
      print(){for(let i=0;i<7;i++)noise(t+i*.11,.08,.05,i%2?1500:900,4);},
      whoosh(){noise(t,.2,.06,900,1);},
      bone(){for(const a of [0,.07,.16])noise(t+a,.025,.22,1700,5);},
      coin(){tone(hz(88),t,.06,'square',.04);tone(hz(93),t+.06,.25,'square',.04);},
      sad(){[67,66,65,64].forEach((x,i)=>tone(hz(x-12),t+i*.26,i===3?.9:.24,'sawtooth',.045));}
    })[n]?.();}
  };
  return api;
})();
