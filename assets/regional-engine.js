/* Mahjong Odds regional rules. No DOM, network or account dependencies. */
(function(root, factory) {
  if (typeof module === 'object' && module.exports) {
    const mcr = require('@masaue/jan-js-lib');
    mcr.isComplete = require('@masaue/jan-js-lib/dist/jan/hand-util').completable;
    module.exports = factory(mcr);
  } else root.RegionalMahjong = factory(root.MCR);
})(globalThis, function(MCR) {
  'use strict';
  const PROFILES = Object.freeze({
    cn: {tiles:144, kinds:34, bonus:8, min:8, cap:null, reserve:0, chow:true, pairs:true, orphans:true, unit:'points'},
    hk: {tiles:136, kinds:34, bonus:0, min:3, cap:10, reserve:0, chow:true, pairs:false, orphans:true, unit:'faan'},
    sg: {tiles:148, kinds:34, bonus:12, min:1, cap:5, reserve:15, chow:true, pairs:false, orphans:true, unit:'tai'},
    sc: {tiles:108, kinds:27, bonus:0, min:0, cap:4, reserve:0, chow:false, pairs:true, orphans:false, unit:'fan'}
  });
  const sum = a => a.reduce((x,y)=>x+y,0);
  const counts = tiles => {const c=Array(34).fill(0); for(const t of tiles)c[t]++; return c;};
  const tilesOf = c => c.flatMap((n,t)=>Array(n).fill(t));
  const ORPHANS=[0,8,9,17,18,26,27,28,29,30,31,32,33];
  const tileCode=t=>t<27?`${t%9+1}${'mps'[Math.floor(t/9)]}`:['東','南','西','北','中','發','白'][t-27];
  const jp=t=>new MCR.Janpai(tileCode(t));
  function deckFor(id) {const p=PROFILES[id];if(!p)throw Error('Unknown rules');return [...Array.from({length:p.kinds},(_,t)=>Array(4).fill(t)).flat(),...Array.from({length:p.bonus},(_,t)=>34+t)];}
  function player() {return {c:Array(34).fill(0),drawn:null,melds:[],bonus:[],missing:null,won:false,winTile:null,blocked:[],passedFan:-1,passedTile:null,lastDiscard:null,pao:null};}
  function handCounts(p) {const c=p.c.slice();if(p.drawn!==null)c[p.drawn]++;return c;}
  function allCounts(p,c) {const a=c.slice();for(const m of p.melds)for(const t of m.tiles)a[t]++;return a;}
  function mcrHand(p) {
    const h=new MCR.Hand(tilesOf(p.c).map(jp));
    for(const m of p.melds)h.fix(m.type==='chow'?MCR.Mentsu.createChowMentsu(jp(Math.min(...m.tiles))):m.type==='kong'?MCR.Mentsu.createKongMentsu(jp(m.tiles[0]),!!m.concealed):MCR.Mentsu.createPungMentsu(jp(m.tiles[0])));
    return h;
  }
  function decompositions(c,needed) {
    const out=[],a=c.slice();
    function sets(groups,pair) {
      const t=a.findIndex(n=>n>0);
      if(t<0){if(groups.length===needed)out.push({pair,groups:groups.slice()});return;}
      if(groups.length>=needed)return;
      if(a[t]>=3){a[t]-=3;groups.push({type:'pung',tiles:[t,t,t],concealed:true});sets(groups,pair);groups.pop();a[t]+=3;}
      if(t<27&&t%9<=6&&a[t+1]&&a[t+2]){a[t]--;a[t+1]--;a[t+2]--;groups.push({type:'chow',tiles:[t,t+1,t+2],concealed:true});sets(groups,pair);groups.pop();a[t]++;a[t+1]++;a[t+2]++;}
    }
    for(let t=0;t<34;t++)if(a[t]>=2){a[t]-=2;sets([],t);a[t]+=2;}
    return out;
  }
  function shape(id,p,tile) {
    if(!Number.isInteger(tile)||tile<0||tile>=PROFILES[id].kinds||p.won)return null;
    const c=p.c.slice();c[tile]++;
    const all=allCounts(p,c);
    if(all.some(n=>n>4)||sum(c)!==14-3*p.melds.length)return null;
    if(id==='sc'&&(p.missing===null||all.some((n,t)=>n&&(t>=27||Math.floor(t/9)===p.missing))))return null;
    if(id==='cn')return MCR.isComplete(mcrHand(p),jp(tile))?{c,all,kind:'mcr'}:null;
    if(!p.melds.length&&PROFILES[id].orphans&&ORPHANS.every(t=>c[t])&&ORPHANS.reduce((n,t)=>n+c[t],0)===14)return {c,all,kind:'orphans'};
    if(!p.melds.length&&PROFILES[id].pairs&&c.every(n=>n%2===0))return {c,all,kind:'pairs'};
    const forms=decompositions(c,4-p.melds.length);
    return forms.length?{c,all,kind:'standard',forms}:null;
  }
  function score(id,p,tile,event={}) {
    const s=shape(id,p,tile);if(!s)return null;
    const e={selfDraw:false,seat:0,round:0,last:false,replacement:false,robbing:false,lastCopy:false,heaven:false,earth:false,kongChain:0,afterKong:false,...event};
    if(id==='cn') {
      const ct=e.robbing?MCR.COMPLETE_TYPE.ROBBING_A_KONG:e.selfDraw?(e.last&&e.replacement?MCR.COMPLETE_TYPE.FINAL_DRAW_AND_WIN_ON_KONG:e.last?MCR.COMPLETE_TYPE.FINAL_DRAW:e.replacement?MCR.COMPLETE_TYPE.WIN_ON_KONG:MCR.COMPLETE_TYPE.DRAW):(e.last?MCR.COMPLETE_TYPE.FINAL_DISCARD:MCR.COMPLETE_TYPE.DISCARD);
      const result=MCR.McrUtil.complete(mcrHand(p),new MCR.CompleteInfo(jp(tile),e.lastCopy,['東','南','西','北'][e.round],['東','南','西','北'][e.seat],ct));
      const entries=result.yakuList.map(y=>({key:'mcr.'+Object.keys(MCR.MCR_YAKU).find(k=>MCR.MCR_YAKU[k]===y),points:y.point}));
      const nonFlower=result.point,flower=p.bonus.length;
      if(flower)entries.push({key:'mcr.FLOWER_TILES',points:flower});
      return {fan:nonFlower,total:nonFlower+flower,flower,entries,legal:nonFlower>=8,kind:s.kind};
    }
    const suited=new Set(tilesOf(s.all).filter(t=>t<27).map(t=>Math.floor(t/9))),honors=s.all.slice(27).some(Boolean);
    const full=suited.size===1&&!honors,half=suited.size===1&&honors;
    const terminalOnly=tilesOf(s.all).every(t=>t<27&&(t%9===0||t%9===8));
    const terminalHonor=tilesOf(s.all).every(t=>t>=27||t%9===0||t%9===8);
    const nineGates=!p.melds.length&&full&&[...Array(9).keys()].every(n=>s.all[[...suited][0]*9+n]>=(n===0||n===8?3:1));
    let best=null;
    for(const form of s.forms||[{pair:-1,groups:[]}]) {
      const groups=[...p.melds,...form.groups],pungs=groups.filter(g=>g.type!=='chow'),chows=groups.filter(g=>g.type==='chow');
      const pungIds=pungs.map(g=>g.tiles[0]),dragons=pungIds.filter(t=>t>=31).length,winds=pungIds.filter(t=>t>=27&&t<=30).length;
      let entries=[];const add=(key,points)=>{if(points)entries.push({key:'pattern.'+key,points});};
      if(id==='sc') {
        if(s.kind==='pairs')add('pairs',2);else if(pungs.length===4)add('pungs',1);
        if(full)add('flush',2);
        if(p.melds.length===4)add('golden',1);
        add('root',s.all.filter(n=>n===4).length);
        if(e.replacement)add('replacement',1);if(e.robbing)add('robbing',1);if(e.afterKong)add('afterKong',1);if(e.last)add('last',1);
      } else if(id==='hk') {
        const concealedPungs=!p.melds.length&&pungs.length===4&&(e.selfDraw||form.pair===tile);
        const nineWait=nineGates&&(e.selfDraw||p.c[[...suited][0]*9]===3&&p.c[[...suited][0]*9+8]===3&&p.c.slice([...suited][0]*9+1,[...suited][0]*9+8).every(n=>n===1));
        const limit=s.kind==='orphans'?'orphans':suited.size===0?'honors':winds===4?'winds':winds===3&&form.pair>=27&&form.pair<=30?'smallWinds':concealedPungs?'concealedPungs':p.melds.filter(m=>m.type==='kong').length===4?'kongs':terminalOnly?'terminals':e.heaven?'heaven':e.earth?'earth':e.kongChain>=2?'doubleKong':nineWait?'nineGates':null;
        if(limit)add(limit,10);else {
          if(full)add('flush',7);if(half)add('half',3);
          if(chows.length===4)add('chows',1);if(pungs.length===4)add('pungs',3);
          if(!p.melds.length)add('concealed',1);if(e.selfDraw)add('selfDraw',1);
          add('dragon',dragons);if(pungIds.includes(27+e.seat))add('seat',1);if(pungIds.includes(27+e.round))add('round',1);
          if(dragons===3)add('dragons',5);else if(dragons===2&&form.pair>=31)add('smallDragons',3);
          if(terminalHonor)add('terminalHonor',1);if(e.robbing)add('robbing',1);if(e.replacement)add('replacement',1);if(e.last&&e.selfDraw)add('last',1);
        }
      } else {
        if(s.kind==='orphans')add('orphans',8);
        else {
          if(full||suited.size===0)add('flush',4);if(half)add('half',2);
          if(pungs.length===4)add('pungs',2);
          let waits=0;if(chows.length===4&&!e.selfDraw)for(let t=0;t<34;t++)if(shape(id,p,t))waits++;
          if(chows.length===4&&form.pair<31&&form.pair!==27+e.seat&&form.pair!==27+e.round&&(e.selfDraw||waits>1))add(p.bonus.length?'chows':'pinghu',p.bonus.length?1:4);
          if(terminalOnly)add('terminals',9);else if(terminalHonor)add('terminalHonor',2);
          add('dragon',dragons);if(pungIds.includes(27+e.seat))add('seat',1);if(pungIds.includes(27+e.round))add('round',1);
          if(dragons===2&&form.pair>=31)add('smallDragons',1);
          if(winds===3&&form.pair>=27&&form.pair<=30)add('smallWinds',4);
        }
        add('animal',p.bonus.filter(t=>t>=42).length);
        for(const first of [34,38]){add('flower',p.bonus.includes(first+e.seat)?1:0);if([0,1,2,3].every(n=>p.bonus.includes(first+n)))add('flowers',1);}
        if([42,43,44,45].every(t=>p.bonus.includes(t)))add('animals',1);
        if(e.replacement||e.bonusReplacement)add('replacement',1);if(e.last)add('last',1);if(e.robbing)add('robbing',1);
      }
      const total=sum(entries.map(x=>x.points)),fan=Math.min(total,PROFILES[id].cap);
      if(!entries.length)entries=[{key:'pattern.plain',points:0}];
      const result={fan,total:fan,entries,legal:fan>=PROFILES[id].min,kind:s.kind};
      if(!best||fan>best.fan||fan===best.fan&&total>best.raw)best={...result,raw:total};
    }
    return best;
  }
  function winPayments(id,winner,from,selfDraw,result,active=[0,1,2,3],stake=1,pao=null) {
    const d=[0,0,0,0],pay=(i,n)=>{d[i]-=n*stake;d[winner]+=n*stake;};
    const f=result.fan;
    if(id==='cn')for(const i of active)if(i!==winner)pay(i,8+(selfDraw||i===from?result.total:0));
    if(id==='hk') {const base=[0,0,0,16,32,48,64,96,128,192,256][f];if(selfDraw&&pao!==null)pay(pao,base*3);else if(selfDraw){for(const i of active)if(i!==winner)pay(i,base);}else pay(from,base*2);}
    if(id==='sg') {if(pao!==null&&(selfDraw||from===pao))pay(pao,2**f*(selfDraw||result.kind==='orphans'?6:4));else for(const i of active)if(i!==winner)pay(i,2**f*(selfDraw||i===from||result.kind==='orphans'?2:1));}
    if(id==='sc') {if(selfDraw){for(const i of active)if(i!==winner)pay(i,2**f+1);}else pay(from,2**f);}
    return d;
  }
  class Table {
    constructor(id,{rng=Math.random,bank=1000,stake=1,dealer=0,round=0,manualDrawSeat=null}={}) {
      if(!PROFILES[id])throw Error('Unknown rules');this.id=id;this.profile=PROFILES[id];this.rng=rng;this.stake=stake;this.dealer=dealer;this.round=round;
      if(manualDrawSeat!==null&&![0,1,2,3].includes(manualDrawSeat))throw Error('Invalid practice seat');
      this.manualDrawSeat=manualDrawSeat;this.pendingReplacement=false;
      this.players=Array.from({length:4},player);this.wall=[];this.river=[[],[],[],[]];this.bank=[bank,bank,bank,bank];this.turn=dealer;this.phase='idle';this.last=null;this.responses={};this.events=[];this.winners=[];this.kongPayments=[];this.discards=0;this.kongCount=0;this.turnEvent={};this.drawnFrom=null;
    }
    active(){return [0,1,2,3].filter(i=>!this.players[i].won);}
    seat(i){return (i-this.dealer+4)%4;}
    next(i){for(let n=1;n<=4;n++){const j=(i+n)%4;if(!this.players[j].won)return j;}return i;}
    available(){return Math.max(0,this.wall.length-this.profile.reserve);}
    transfer(to,payers,amount,kind) {const delta=[0,0,0,0];for(const i of payers){delta[i]-=amount*this.stake;delta[to]+=amount*this.stake;}this.applyDelta(delta);const event={kind,to,delta};this.events.push(event);return event;}
    applyDelta(d){for(let i=0;i<4;i++)this.bank[i]+=d[i];}
    start(deck=null) {
      if(this.phase!=='idle')throw Error('Hand already started');
      this.wall=deck?deck.slice():deckFor(this.id);
      if(!deck)for(let i=this.wall.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[this.wall[i],this.wall[j]]=[this.wall[j],this.wall[i]];}
      for(let n=0;n<13;n++)for(let step=0;step<4;step++){const i=(this.dealer+step)%4;const t=this.takeTile(i,false,true);if(t===null)throw Error('Insufficient deal');this.players[i].c[t]++;}
      this.phase=this.id==='sc'?'missing':'draw';
      if(this.id==='sg')for(let i=0;i<4;i++)if(this.players[i].bonus.filter(t=>t<42).length===8){this.acceptWin(i,null,true,i,{fan:5,total:5,entries:[{key:'pattern.eightFlowers',points:5}],legal:true,kind:'bonus'});break;}
      return this;
    }
    chooseMissing(i,suit) {if(this.phase!=='missing'||![0,1,2].includes(suit)||this.players[i].missing!==null)throw Error('Invalid missing suit');this.players[i].missing=suit;if(this.players.every(p=>p.missing!==null))this.phase='draw';}
    takeTile(i,replacement=false,initial=false) {
      let tail=replacement&&this.id!=='sc';this.bonusReplacement=false;this.justDrawnBonuses=[];
      while(this.available()>0) {
        const t=tail?this.wall.pop():this.wall.shift();
        if(t<34)return t;
        if(this.id==='sg'&&!initial&&t<42){const seven=this.players.findIndex(q=>q.bonus.filter(x=>x<42).length===7);if(seven>=0){this.players[seven].bonus.push(t);this.acceptWin(seven,null,seven===i,i,{fan:5,total:5,entries:[{key:'pattern.eightFlowers',points:5}],legal:true,kind:'bonus'});return null;}}
        const p=this.players[i];p.bonus.push(t);this.justDrawnBonuses.push(t);this.bonusReplacement=true;tail=true;
        this.events.push({kind:'bonus',seat:i,tile:t});
        if(this.id==='sg')this.bonusPayments(i,t,initial);
      }
      return null;
    }
    bonusPayments(i,t,initial) {
      const b=this.players[i].bonus,others=[0,1,2,3].filter(j=>j!==i);
      const pair=t>=42?(t%2===0?t+1:t-1):(t<38?t+4:t-4);
      if(b.includes(pair)&&(t>=42||(t-34)%4===this.seat(i)))this.transfer(i,others,initial?4:2,'bonus-pair');
      const base=t>=42?42:t<38?34:38;
      if([0,1,2,3].every(n=>b.includes(base+n)))this.transfer(i,others,4,'bonus-set');
    }
    event(i,selfDraw,extra={}) {
      const known=this.visibleCounts(i),tile=selfDraw?this.players[i].drawn:this.last?.tile;
      const priorCopies=known[tile]-(this.phase==='claim'&&this.last?.tile===tile?1:0);
      return {seat:this.seat(i),round:this.round,selfDraw,last:this.available()===0,lastCopy:tile!==null&&priorCopies>=3,
        replacement:selfDraw&&!!this.turnEvent.replacement,bonusReplacement:selfDraw&&!!this.turnEvent.bonusReplacement,
        kongChain:selfDraw?(this.turnEvent.kongChain||0):0,afterKong:!selfDraw&&!!this.last?.afterKong,
        heaven:selfDraw&&i===this.dealer&&this.discards===0&&this.kongCount===0,
        earth:!selfDraw&&this.discards===1&&this.last?.from===this.dealer&&this.kongCount===0,...extra};
    }
    visibleCounts(forSeat=-1) {
      const c=Array(34).fill(0);for(const r of this.river)for(const t of r)c[t]++;
      for(let i=0;i<4;i++)for(const m of this.players[i].melds)if(!m.concealed||i===forSeat)for(const t of m.tiles)c[t]++;
      return c;
    }
    drawChoiceIndices(replacement=this.pendingReplacement) {
      if(this.phase!=='draw'||this.turn!==this.manualDrawSeat)return [];
      const tail=replacement&&this.id!=='sc',start=tail?this.profile.reserve:0;
      return Array.from({length:this.available()},(_,n)=>start+n);
    }
    drawChoices() {return [...new Set(this.drawChoiceIndices().map(i=>this.wall[i]))].sort((a,b)=>a-b);}
    queueReplacementDraw() {
      this.phase='draw';this.pendingReplacement=true;
      if(this.turn!==this.manualDrawSeat||!this.available())this.draw();
    }
    draw(replacement=this.pendingReplacement,selectedTile=null) {
      if(this.phase!=='draw')throw Error('Not a draw phase');const i=this.turn,p=this.players[i];
      if(selectedTile!==null){
        const index=this.drawChoiceIndices(replacement).find(n=>this.wall[n]===selectedTile);
        if(index===undefined)throw Error('Tile is not available for this practice draw');
        const end=replacement&&this.id!=='sc'?this.wall.length-1:0;
        [this.wall[index],this.wall[end]]=[this.wall[end],this.wall[index]];
      }
      this.pendingReplacement=false;
      p.blocked=[];p.passedFan=-1;p.passedTile=null;
      const chain=replacement?(this.turnEvent.kongChain||0)+1:0;
      const t=this.takeTile(i,replacement);if(this.phase==='ended')return;if(t===null){this.finishDraw();return;}
      p.drawn=t;this.turnEvent={replacement,bonusReplacement:this.bonusReplacement,kongChain:chain};this.phase='discard';
      if(this.id==='sg') {
        this.checkBonusWin(i);
        if(this.phase!=='ended'&&!this.available()&&!this.selfScore()?.legal)this.finishDraw();
      }
    }
    checkBonusWin(i) {
      const p=this.players[i],flowers=p.bonus.filter(t=>t<42).length;
      if(flowers===8){this.acceptWin(i,null,true,i,{fan:5,total:5,entries:[{key:'pattern.eightFlowers',points:5}],legal:true,kind:'bonus'});return true;}
      // The eight-flower convention: a player with seven may claim the final flower.
      const seven=this.players.findIndex(q=>q.bonus.filter(t=>t<42).length===7);
      if(seven>=0&&seven!==i&&this.justDrawnBonuses.some(t=>t<42)) {
        const t=this.justDrawnBonuses.find(t=>t<42);p.bonus.splice(p.bonus.indexOf(t),1);this.players[seven].bonus.push(t);
        this.acceptWin(seven,null,false,i,{fan:5,total:5,entries:[{key:'pattern.eightFlowers',points:5}],legal:true,kind:'bonus'});return true;
      }
      return false;
    }
    legalDiscards(i=this.turn) {
      if(this.phase!=='discard'||i!==this.turn)return [];
      const c=handCounts(this.players[i]),ids=c.flatMap((n,t)=>n?[t]:[]),missing=this.players[i].missing;
      return this.id==='sc'&&ids.some(t=>Math.floor(t/9)===missing)?ids.filter(t=>Math.floor(t/9)===missing):ids;
    }
    ownKongs(i=this.turn) {
      if(this.phase!=='discard'||i!==this.turn||(!this.available()&&this.id!=='sg'))return [];
      const p=this.players[i];if(p.drawn===null)return [];const c=handCounts(p),out=[];
      for(let t=0;t<this.profile.kinds;t++) {
        if(this.id==='sc'&&Math.floor(t/9)===p.missing)continue;
        if(c[t]===4)out.push({type:'concealed',tile:t});
        if(c[t]&&p.melds.some(m=>m.type==='pung'&&m.tiles[0]===t))out.push({type:'added',tile:t});
      }
      return out;
    }
    selfScore(i=this.turn) {return this.phase==='discard'&&i===this.turn&&this.players[i].drawn!==null?score(this.id,this.players[i],this.players[i].drawn,this.event(i,true)):null;}
    discard(tile) {
      if(!this.legalDiscards().includes(tile))throw Error('Illegal discard');const i=this.turn,p=this.players[i];
      if(this.id==='sg'&&!this.available()){this.finishDraw();return;}
      p.c=handCounts(p);p.c[tile]--;p.drawn=null;p.lastDiscard=tile;
      this.river[i].push(tile);this.discards++;this.last={from:i,tile,afterKong:!!this.turnEvent.replacement};this.responses={};this.phase='claim';
      this.events.push({kind:'discard',seat:i,tile});
    }
    claimOptions(i) {
      if(!['claim','rob'].includes(this.phase)||this.players[i].won||i===this.last.from)return {win:null,pung:false,kong:false,chows:[]};
      const p=this.players[i],t=this.last.tile,robbing=this.phase==='rob';
      let result=score(this.id,p,t,this.event(i,false,{robbing}));
      if(result&&!result.legal)result=null;
      if(result&&this.id==='sg'&&(p.blocked.includes(t)||p.lastDiscard===t))result=null;
      if(result&&this.id==='sc'&&p.passedTile===t&&p.passedFan>=result.fan)result=null;
      if(robbing&&this.pendingKong.type==='concealed'&&result?.kind!=='orphans')result=null;
      const missing=this.id==='sc'&&(Math.floor(t/9)===p.missing||p.c.some((n,k)=>n&&Math.floor(k/9)===p.missing));
      const blocked=this.id==='sg'&&(p.blocked.includes(t)||p.lastDiscard===t);
      const canMeld=!robbing&&!missing&&!blocked&&this.available()>0;
      const chows=[];
      if(canMeld&&this.profile.chow&&i===(this.last.from+1)%4&&t<27)for(let start=t-2;start<=t;start++)if(start>=0&&Math.floor(start/9)===Math.floor(t/9)&&start%9<=6){const others=[start,start+1,start+2];others.splice(others.indexOf(t),1);if(others.every(x=>p.c[x]>0))chows.push(others);}
      return {win:result,pung:canMeld&&p.c[t]>=2,kong:canMeld&&p.c[t]>=3,chows};
    }
    respond(i,action='pass',choice=0) {
      if(this.responses[i]||!this.active().includes(i)||i===this.last?.from)throw Error('Invalid responder');
      const o=this.claimOptions(i);
      if(action!=='pass'&&!(action==='win'?o.win:action==='pung'?o.pung:action==='kong'?o.kong:action==='chow'?o.chows[choice]:false))throw Error('Illegal claim');
      this.responses[i]={action,choice,score:o.win};
      if(action!=='win'&&o.win){if(this.id==='sc'){this.players[i].passedFan=o.win.fan;this.players[i].passedTile=this.last.tile;}if(this.id==='sg')this.players[i].blocked.push(this.last.tile);}
      if(this.id==='sg'&&action==='pass'&&o.pung)this.players[i].blocked.push(this.last.tile);
    }
    resolveClaims() {
      if(!['claim','rob'].includes(this.phase))throw Error('Not a claim phase');
      const from=this.last.from,tile=this.last.tile,order=[1,2,3].map(n=>(from+n)%4).filter(i=>!this.players[i].won);
      if(order.some(i=>!this.responses[i]))throw Error('Wait for all responses');
      const winners=order.filter(i=>this.responses[i].action==='win');
      if(winners.length) {
        if(this.phase==='rob'){const p=this.players[from];p.c=handCounts(p);p.c[tile]--;p.drawn=null;this.river[from].push(tile);this.pendingKong=null;}
        const accepted=this.id==='sc'?winners:winners.slice(0,1);
        if(this.id==='sc'&&this.last.afterKong)this.refundLastKong(from);
        for(const i of accepted)this.acceptWin(i,tile,false,from,this.responses[i].score);
        if(this.phase!=='ended'){this.turn=this.next(accepted[accepted.length-1]);this.phase='draw';}
        return;
      }
      if(this.phase==='rob'){this.completeKong();return;}
      const meldSeat=order.find(i=>['kong','pung'].includes(this.responses[i].action))??order.find(i=>this.responses[i].action==='chow');
      if(meldSeat!==undefined) {
        const p=this.players[meldSeat],r=this.responses[meldSeat],o=this.claimOptions(meldSeat);
        this.river[from].pop();p.blocked=[];p.passedFan=-1;p.passedTile=null;
        let m;
        if(r.action==='chow'){const a=o.chows[r.choice];a.forEach(t=>p.c[t]--);m={type:'chow',tiles:[...a,tile].sort((a,b)=>a-b),from,concealed:false};}
        else {const n=r.action==='kong'?3:2;p.c[tile]-=n;m={type:r.action,tiles:Array(n+1).fill(tile),from,concealed:false};}
        p.melds.push(m);this.turn=meldSeat;this.turnEvent={};this.setLiability(meldSeat,from);
        this.phase='discard';
        if(r.action==='kong'){this.kongCount++;this.payKong(meldSeat,'exposed',from);}
        if(this.id==='sg')this.checkExposedWin(meldSeat);
        if(r.action==='kong'&&this.phase!=='ended')this.queueReplacementDraw();
        return;
      }
      this.turn=this.next(from);this.phase='draw';
    }
    singaporeExposedFan(i) {
      const p=this.players[i],ids=p.melds.filter(m=>m.type!=='chow').map(m=>m.tiles[0]);let n=ids.filter(t=>t>=31).length;
      if(ids.includes(27+this.seat(i)))n++;if(ids.includes(27+this.round))n++;
      n+=p.bonus.filter(t=>t>=42).length;
      for(const base of [34,38]){if(p.bonus.includes(base+this.seat(i)))n++;if([0,1,2,3].every(x=>p.bonus.includes(base+x)))n++;}
      if([42,43,44,45].every(t=>p.bonus.includes(t)))n++;return n;
    }
    setLiability(i,from) {
      const p=this.players[i],ids=p.melds.filter(m=>m.type!=='chow').map(m=>m.tiles[0]);
      if(this.id==='hk'&&(p.melds.length===4||ids.filter(t=>t>=31).length===3))p.pao=from;
      if(this.id==='sg') {const m=p.melds[p.melds.length-1],tile=m.tiles[0];if([31,32,33].every(t=>ids.includes(t))||[27,28,29,30].every(t=>ids.includes(t))||m.type!=='chow'&&(tile>=31||tile===27+this.seat(i)||tile===27+this.round)&&this.singaporeExposedFan(i)>=5)p.pao=from;}
    }
    singaporeWinLiability(i,tile,selfDraw,from) {
      const p=this.players[i];if(selfDraw||tile===null)return p.pao;
      const exposed=p.melds.filter(m=>!m.concealed),ids=exposed.filter(m=>m.type!=='chow').map(m=>m.tiles[0]);
      const valueTile=tile>=31||tile===27+this.seat(i)||tile===27+this.round;
      const added=p.c[tile]>=2&&valueTile?(tile>=31?1:Number(tile===27+this.seat(i))+Number(tile===27+this.round)):0;
      const dragonFinish=tile>=31&&p.c[tile]>=2&&ids.filter(t=>t>=31).length===2;
      const windFinish=tile>=27&&tile<31&&p.c[tile]>=2&&ids.filter(t=>t>=27&&t<31).length===3;
      const full=tile<27&&exposed.length>=3&&exposed.every(m=>m.tiles.every(t=>t<27&&Math.floor(t/9)===Math.floor(tile/9)))&&tilesOf(p.c).every(t=>t<27&&Math.floor(t/9)===Math.floor(tile/9));
      const fresh=this.available()<4&&this.river.flat().filter(t=>t===tile).length===(this.phase==='claim'?1:0);
      return dragonFinish||windFinish||added&&this.singaporeExposedFan(i)+added>=5||full||fresh?from:p.pao;
    }
    checkExposedWin(i) {const p=this.players[i],ids=p.melds.filter(m=>m.type!=='chow').map(m=>m.tiles[0]);const key=[31,32,33].every(t=>ids.includes(t))?'dragons':[27,28,29,30].every(t=>ids.includes(t))?'winds':null;if(key)this.acceptWin(i,null,false,this.last.from,{fan:5,total:5,entries:[{key:'pattern.'+key,points:5}],legal:true,kind:'bonus'});}
    declareKong(tile,type) {
      if(!this.ownKongs().some(k=>k.tile===tile&&k.type===type))throw Error('Illegal kong');
      this.pendingKong={seat:this.turn,tile,type,immediate:this.players[this.turn].drawn===tile};
      this.last={from:this.turn,tile};this.responses={};this.phase='rob';
      // Concealed kongs can only be robbed for thirteen orphans in the HK profile.
      if(type==='concealed'&&this.id!=='hk')this.completeKong();
    }
    completeKong() {
      const k=this.pendingKong,p=this.players[k.seat];p.c=handCounts(p);p.drawn=null;
      if(k.type==='concealed'){p.c[k.tile]-=4;p.melds.push({type:'kong',tiles:Array(4).fill(k.tile),concealed:true,from:k.seat});}
      else {p.c[k.tile]--;const m=p.melds.find(m=>m.type==='pung'&&m.tiles[0]===k.tile);m.type='kong';m.tiles.push(k.tile);}
      this.kongCount++;this.payKong(k.seat,k.type,k.seat,k.immediate);this.pendingKong=null;this.turn=k.seat;this.queueReplacementDraw();
    }
    payKong(i,type,from,immediate=true) {
      if(this.id==='sc') {
        const amount=type==='added'?1:2,others=this.active().filter(j=>j!==i);
        if(type==='added'&&!immediate)return;
        const event=this.transfer(i,type==='exposed'?[from]:others,amount,'kong');this.kongPayments.push({...event,refunded:false});
      } else if(this.id==='sg')this.transfer(i,[0,1,2,3].filter(j=>j!==i),type==='concealed'?4:2,'kong');
    }
    refundLastKong(i) {let k=null;for(let n=this.kongPayments.length-1;n>=0;n--)if(this.kongPayments[n].to===i&&!this.kongPayments[n].refunded){k=this.kongPayments[n];break;}if(k){this.applyDelta(k.delta.map(n=>-n));k.refunded=true;this.events.push({kind:'kong-refund',to:i,delta:k.delta.map(n=>-n)});}}
    winSelf() {const r=this.selfScore();if(!r?.legal)throw Error('Invalid win');this.acceptWin(this.turn,this.players[this.turn].drawn,true,this.turn,r);if(this.phase!=='ended'){this.turn=this.next(this.turn);this.phase='draw';}}
    acceptWin(i,tile,selfDraw,from,result) {
      const active=this.active(),p=this.players[i];const liability=this.id==='sg'?this.singaporeWinLiability(i,tile,selfDraw,from):p.pao;
      const delta=winPayments(this.id,i,from,selfDraw,result,active,this.stake,liability);
      this.applyDelta(delta);p.won=true;p.winTile=tile;
      if(selfDraw&&p.drawn!==null){p.c[p.drawn]++;p.drawn=null;}
      this.winners.push(i);this.events.push({kind:'win',winner:i,from,tile,selfDraw,result,delta});
      if(this.id!=='sc'||this.active().length<=1)this.phase='ended';
    }
    finishDraw() {
      if(this.id==='sc')this.settleSichuanDraw();this.phase='ended';this.events.push({kind:'draw'});
    }
    settleSichuanDraw() {
      const active=this.active(),ready=new Map(),pigs=[];
      for(const i of active) {
        const p=this.players[i];let best=null;
        const c=handCounts(p);if(sum(c)%3===2&&p.drawn!==null){p.c=c;p.c[p.drawn]--;p.drawn=null;}
        if(new Set(tilesOf(p.c).map(t=>Math.floor(t/9))).size===3&&this.river[i].some(t=>Math.floor(t/9)!==p.missing))pigs.push(i);
        for(let t=0;t<27;t++){const r=score('sc',p,t,{seat:this.seat(i),round:this.round});if(r?.legal&&(!best||r.fan>best.fan))best=r;}
        if(best)ready.set(i,best);
      }
      for(const k of this.kongPayments)if(!k.refunded&&active.includes(k.to)&&!ready.has(k.to)){this.applyDelta(k.delta.map(n=>-n));k.refunded=true;this.events.push({kind:'kong-refund',to:k.to,delta:k.delta.map(n=>-n)});}
      for(const pig of pigs)for(const j of active)if(!pigs.includes(j))this.transfer(j,[pig],48,'missing-penalty');
      for(const i of active)if(!ready.has(i)&&!pigs.includes(i))for(const [j,r] of ready)this.transfer(j,[i],2**r.fan,'ready-payment');
    }
    toJSON() {
      return {
        v:1,id:this.id,stake:this.stake,dealer:this.dealer,round:this.round,
        manualDrawSeat:this.manualDrawSeat,pendingReplacement:this.pendingReplacement,
        players:this.players.map(p=>({...p,c:p.c.slice(),melds:p.melds.map(m=>({...m,tiles:m.tiles.slice()})),bonus:p.bonus.slice(),blocked:p.blocked.slice()})),
        wall:this.wall.slice(),river:this.river.map(r=>r.slice()),bank:this.bank.slice(),
        turn:this.turn,phase:this.phase,last:this.last?{...this.last}:null,
        responses:JSON.parse(JSON.stringify(this.responses)),
        events:JSON.parse(JSON.stringify(this.events)),
        winners:this.winners.slice(),
        kongPayments:JSON.parse(JSON.stringify(this.kongPayments)),
        discards:this.discards,kongCount:this.kongCount,
        turnEvent:{...this.turnEvent},
        bonusReplacement:!!this.bonusReplacement,
        justDrawnBonuses:(this.justDrawnBonuses||[]).slice(),
        pendingKong:this.pendingKong?{...this.pendingKong}:null
      };
    }
    static fromJSON(data,opts={}) {
      if(!data||data.v!==1||!PROFILES[data.id]||!Array.isArray(data.players)||data.players.length!==4)throw Error('Invalid table snapshot');
      const t=new Table(data.id,{rng:opts.rng||Math.random,stake:data.stake,dealer:data.dealer,round:data.round,manualDrawSeat:data.manualDrawSeat??null});
      t.pendingReplacement=!!data.pendingReplacement;
      t.players=data.players.map(p=>({...player(),...p,c:p.c.slice(0,34),melds:(p.melds||[]).map(m=>({...m,tiles:m.tiles.slice()})),bonus:(p.bonus||[]).slice(),blocked:(p.blocked||[]).slice()}));
      t.wall=(data.wall||[]).slice();
      t.river=(data.river||[[],[],[],[]]).map(r=>r.slice());
      t.bank=(data.bank||[1000,1000,1000,1000]).slice(0,4);
      t.turn=data.turn;t.phase=data.phase;t.last=data.last?{...data.last}:null;
      t.responses=data.responses?JSON.parse(JSON.stringify(data.responses)):{};
      t.events=Array.isArray(data.events)?JSON.parse(JSON.stringify(data.events)):[];
      t.winners=Array.isArray(data.winners)?data.winners.slice():[];
      t.kongPayments=Array.isArray(data.kongPayments)?JSON.parse(JSON.stringify(data.kongPayments)):[];
      t.discards=data.discards||0;t.kongCount=data.kongCount||0;
      t.turnEvent=data.turnEvent?{...data.turnEvent}:{};
      t.bonusReplacement=!!data.bonusReplacement;
      t.justDrawnBonuses=Array.isArray(data.justDrawnBonuses)?data.justDrawnBonuses.slice():[];
      t.pendingKong=data.pendingKong?{...data.pendingKong}:null;
      return t;
    }
  }

  // Variant-aware shanten, acceptance, discard ranking, and regional AI helpers.
  function shantenStandard(c,open=0,maxKind=34,missing=null) {
    let best=8-2*open;
    const a=c.slice(0,34);
    if(maxKind<34)for(let k=maxKind;k<34;k++)a[k]=0;
    if(missing!==null)for(let k=missing*9;k<missing*9+9;k++)a[k]=0;
    function rec(i,m,tt,pair) {
      while(i<maxKind&&a[i]===0)i++;
      if(i>=maxKind){let t=tt;if(m+t>4)t=4-m;const s=8-2*m-t-(pair?1:0);if(s<best)best=s;return;}
      if(a[i]>=3){a[i]-=3;rec(i,m+1,tt,pair);a[i]+=3;}
      if(i<27&&i%9<=6&&a[i+1]>0&&a[i+2]>0){a[i]--;a[i+1]--;a[i+2]--;rec(i,m+1,tt,pair);a[i]++;a[i+1]++;a[i+2]++;}
      if(a[i]>=2){a[i]-=2;if(!pair)rec(i,m,tt,true);rec(i,m,tt+1,pair);a[i]+=2;}
      if(i<27&&i%9<=7&&a[i+1]>0){a[i]--;a[i+1]--;rec(i,m,tt+1,pair);a[i]++;a[i+1]++;}
      if(i<27&&i%9<=6&&a[i+2]>0){a[i]--;a[i+2]--;rec(i,m,tt+1,pair);a[i]++;a[i+2]++;}
      a[i]--;rec(i,m,tt,pair);a[i]++;
    }
    rec(0,open,0,false);
    return best;
  }
  function shantenPairs(c,maxKind=34,missing=null,allowQuads=false) {
    let pairs=0,kinds=0;
    for(let i=0;i<maxKind;i++) {
      if(missing!==null&&i<27&&Math.floor(i/9)===missing)continue;
      const n=c[i];
      if(allowQuads){pairs+=Math.floor(n/2);}
      else {if(n>=2)pairs++;if(n>0)kinds++;}
    }
    if(allowQuads)return 6-pairs;
    let s=6-pairs;if(kinds<7)s+=7-kinds;return s;
  }
  function shantenOrphans(c) {
    let kinds=0,pair=0;
    for(const i of ORPHANS){if(c[i]>0)kinds++;if(c[i]>=2)pair=1;}
    return 13-kinds-pair;
  }
  function shantenFor(id,c,open=0,missing=null) {
    const prof=PROFILES[id]||PROFILES.cn;
    const miss=id==='sc'?missing:null;
    let best=shantenStandard(c,open,prof.kinds,miss);
    if(!open&&prof.pairs)best=Math.min(best,shantenPairs(c,prof.kinds,miss,id==='sc'));
    if(!open&&prof.orphans)best=Math.min(best,shantenOrphans(c));
    return best;
  }
  function acceptanceFor(id,c13,seen,open=0,missing=null) {
    const prof=PROFILES[id]||PROFILES.cn;
    const miss=id==='sc'?missing:null;
    const base=shantenFor(id,c13,open,miss);
    let outs=0;const types=[],countsByTile=[];
    const work=c13.slice();
    for(let i=0;i<prof.kinds;i++) {
      if(miss!==null&&i<27&&Math.floor(i/9)===miss)continue;
      if(work[i]>=4)continue;
      work[i]++;const s=shantenFor(id,work,open,miss);work[i]--;
      if(s<base){const left=Math.max(0,4-work[i]-(seen[i]||0));if(left>0){outs+=left;types.push(i);countsByTile.push({tile:i,left});}}
    }
    return {outs,types,countsByTile,base};
  }
  function rankDiscards(id,c14,seen,open=0,missing=null,allow=null) {
    const prof=PROFILES[id]||PROFILES.cn;
    const miss=id==='sc'?missing:null;
    const work=c14.slice(),results=[];
    for(let i=0;i<prof.kinds;i++) {
      if(!work[i]||(allow&&!allow.includes(i)))continue;
      work[i]--;
      const afterSeen=seen.slice();afterSeen[i]=(afterSeen[i]||0)+1;
      const a=acceptanceFor(id,work,afterSeen,open,miss);
      work[i]++;
      results.push({tile:i,shanten:a.base,outs:a.outs,types:a.types,countsByTile:a.countsByTile});
    }
    results.sort((x,y)=>{
      if(x.shanten!==y.shanten)return x.shanten-y.shanten;
      if(y.outs!==x.outs)return y.outs-x.outs;
      // Tie-break: prefer discarding missing suit, isolated terminals/honors over middle tiles.
      const xm=miss!==null&&x.tile<27&&Math.floor(x.tile/9)===miss?0:1;
      const ym=miss!==null&&y.tile<27&&Math.floor(y.tile/9)===miss?0:1;
      if(xm!==ym)return xm-ym;
      const xEdge=x.tile>=27?0:Math.min(x.tile%9,8-(x.tile%9));
      const yEdge=y.tile>=27?0:Math.min(y.tile%9,8-(y.tile%9));
      return xEdge-yEdge;
    });
    return results;
  }
  function regionalValueHeuristic(id,p,c13,seatWind,roundWind) {
    // Subtle tie-breaking/strategy score for Hard AI: encourages regional fan potential.
    let val=0;
    const all=allCounts(p,c13);
    const suitCounts=[0,0,0];let honorCount=0;
    for(let t=0;t<27;t++)suitCounts[Math.floor(t/9)]+=all[t];
    for(let t=27;t<34;t++)honorCount+=all[t];
    const maxSuit=Math.max(...suitCounts),total=suitCounts[0]+suitCounts[1]+suitCounts[2]+honorCount;
    if(total>0){
      if(maxSuit/total>=0.65)val+=3.5; // flush / half-flush affinity
      if(id!=='sc'&&(maxSuit+honorCount)/total>=0.8)val+=2.5;
    }
    if(id!=='sc'){
      // Value dragons and seat/round winds
      for(let d=31;d<=33;d++){if(all[d]>=3)val+=4;else if(all[d]===2)val+=1.8;}
      const sw=27+seatWind,rw=27+roundWind;
      if(all[sw]>=3)val+=3;else if(all[sw]===2)val+=1.2;
      if(all[rw]>=3)val+=3;else if(all[rw]===2)val+=1.2;
    } else {
      // Sichuan roots (4-of-a-kind) and pair-heavy hands
      for(let t=0;t<27;t++){if(all[t]===4)val+=3.5;else if(all[t]>=2)val+=0.4;}
    }
    return val;
  }
  function chooseSmartDiscard(table,seat,diff='medium') {
    const legal=table.legalDiscards(seat),p=table.players[seat],c=handCounts(p),seen=table.visibleCounts(seat);
    if(!legal.length)throw Error('No legal discard');
    if(seat!==0&&diff==='easy'&&table.rng()<0.5)return legal[Math.floor(table.rng()*legal.length)];
    let allowed=legal;
    if(seat!==0&&diff==='hard'){
      const safe=legal.filter(tile=>table.active().every(j=>j===seat||!score(table.id,table.players[j],tile,table.event(j,false))?.legal));
      if(safe.length)allowed=safe;
    }
    const ranked=rankDiscards(table.id,c,seen,p.melds.length,p.missing,allowed);
    if(!ranked.length)return allowed[0];
    if(seat!==0&&diff==='hard'&&ranked.length>1){
      const bestS=ranked[0].shanten;
      const top=ranked.filter(r=>r.shanten===bestS&&ranked[0].outs-r.outs<=3);
      if(top.length>1){
        const sw=table.seat(seat),rw=table.round||0;
        let pick=top[0],bestScore=-1e9;
        for(const cand of top){
          const after=c.slice();after[cand.tile]--;
          const sc=cand.outs*1.2+regionalValueHeuristic(table.id,p,after,sw,rw);
          if(sc>bestScore){bestScore=sc;pick=cand;}
        }
        return pick.tile;
      }
    }
    return ranked[0].tile;
  }
  return {PROFILES,Table,deckFor,player,counts,tilesOf,handCounts,shape,score,winPayments,decompositions,shantenStandard,shantenPairs,shantenOrphans,shantenFor,acceptanceFor,rankDiscards,chooseSmartDiscard};
});
