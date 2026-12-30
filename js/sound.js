/* 聲音：全部即時合成，不需音檔 */
const SND=(()=>{
  let ac,master,on=true,timer,step=0,next=0;try{on=localStorage.jj_mute!=='1';}catch(e){}
  const hz=n=>440*Math.pow(2,(n-69)/12);
  function init(){if(ac){if(ac.state==='suspended')ac.resume();return;}try{ac=new (window.AudioContext||webkitAudioContext)();}catch(e){return;}master=ac.createGain();master.gain.value=on?.5:0;master.connect(ac.destination);next=ac.currentTime+.1;timer=setInterval(seq,60);}
  function tone(f,t,d,type,v,f2){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02);}
  const BASS=[45,0,52,0,45,0,51,0,43,0,50,0,44,0,51,52, 41,0,48,0,41,0,47,0,40,0,47,0,40,44,47,50];
  const MEL=[0,0,69,0,72,0,71,69,0,0,67,0,68,0,0,0, 0,0,65,0,69,0,68,65,0,64,0,68,71,0,0,0];
  function seq(){if(!ac||ac.state!=='running')return;if(next<ac.currentTime)next=ac.currentTime+.05;while(next<ac.currentTime+.2){const i=step%32,bar=Math.floor(step/32)%4;
      if(BASS[i])tone(hz(BASS[i]),next,.2,'triangle',.13);
      if(MEL[i]&&bar!==3)tone(hz(MEL[i]+(bar===2?12:0)),next,.13,'square',.018);
      if(i%4===2)tone(5200,next,.025,'square',.006);
      step++;next+=.172;}}
  const P={frm:0};
  return {init,
    mute(){on=!on;try{localStorage.jj_mute=on?'0':'1';}catch(e){}if(master)master.gain.value=on?.5:0;return !on;},muted:()=>!on,
    blip(id){if(!ac)return;const p={man:560,yi:640,bo:210,gao:260,viv:600,jiang:180,qiu:430,ye:680,wei:200,fang:230}[id]||380;tone(p*(.94+Math.random()*.12),ac.currentTime,.05,'square',.022);},
    ok(){if(!ac)return;[72,76,79,84].forEach((n,i)=>tone(hz(n),ac.currentTime+i*.07,.18,'square',.05));},
    bad(){if(!ac)return;tone(200,ac.currentTime,.4,'sawtooth',.07,70);},
    get(){if(!ac)return;tone(hz(79),ac.currentTime,.08,'square',.05);tone(hz(86),ac.currentTime+.08,.2,'square',.05);},
    hit(){if(!ac)return;tone(150,ac.currentTime,.22,'square',.11,45);},
    note(n){if(ac)tone(hz(n),ac.currentTime,.5,'triangle',.14);},
    tick(){if(ac)tone(900,ac.currentTime,.03,'square',.02);}
  };
})();
