/* KMap: lightweight branded map (no tiles). Pan, wheel/pinch zoom, clustering, price pins, fly-to. */
(function(){
const KX=0.70; // cos(45.47deg)
const ell=(cx,cy,rx,ry,rot=0,n=56)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.cos(a)*rx,y=Math.sin(a)*ry;o.push([cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot)]);}return o;};
const PARKS=[
  ell(9.1745,45.4725,.0066,.0042),ell(9.2020,45.5300,.020,.012),ell(9.2380,45.4930,.0055,.016),ell(9.2520,45.4580,.0065,.010),
  ell(9.0950,45.4850,.025,.011),ell(9.1700,45.3880,.075,.028),ell(9.1370,45.4820,.0045,.003),ell(9.2040,45.4735,.004,.002),
  ell(9.3300,45.4300,.02,.02),ell(9.2450,45.3700,.04,.02),ell(9.0900,45.5250,.02,.012)];
const WATER=[ell(9.2790,45.4620,.0125,.0034,.1)];
const L=(...p)=>p; // polyline helper
const CANALS=[
  L([9.1795,45.4527],[9.1700,45.4500],[9.1560,45.4450],[9.1380,45.4380],[9.1180,45.4300],[9.0900,45.4200],[9.0650,45.4120],[9.0442,45.4066]),
  L([9.1795,45.4527],[9.1850,45.4400],[9.1880,45.4250],[9.1900,45.4050],[9.2000,45.3750],[9.2050,45.3400]),
  L([9.2190,45.4860],[9.2400,45.4900],[9.2650,45.4990],[9.2900,45.5100],[9.3300,45.5250]),
  L([9.1880,45.4540],[9.1850,45.4580],[9.1820,45.4630],[9.1850,45.4690],[9.1920,45.4720])];
const ring=(cx,cy,rx,ry,j=0)=>ell(cx,cy,rx,ry,j,72).concat([ell(cx,cy,rx,ry,j,72)[0]]);
const ROADS_MAJOR=[
  ring(9.1925,45.4685,.0275,.0165,.04),ring(9.1920,45.4700,.054,.034,.05),ring(9.1950,45.4740,.118,.071,.03),
  L([9.1990,45.4720],[9.2150,45.4870],[9.2300,45.5100],[9.2500,45.5400],[9.2740,45.5845]),
  L([9.1800,45.4750],[9.1500,45.4850],[9.1200,45.5000],[9.0800,45.5150],[9.0407,45.5280]),
  L([9.1700,45.4660],[9.1300,45.4640],[9.0900,45.4650],[9.0300,45.4700]),
  L([9.2050,45.4690],[9.2300,45.4650],[9.2650,45.4600],[9.3200,45.4560]),
  L([9.2000,45.4560],[9.2200,45.4350],[9.2500,45.4150],[9.2900,45.3900]),
  L([9.1800,45.4540],[9.1700,45.4250],[9.1600,45.3950],[9.1500,45.3600]),
  L([9.0000,45.5050],[9.0900,45.4950],[9.1500,45.4830],[9.2000,45.4980],[9.2500,45.5250],[9.3100,45.5350])];
const ROADS_MINOR=[
  L([9.1860,45.4650],[9.1860,45.4800],[9.1870,45.4900],[9.1900,45.5100],[9.2000,45.5300]),
  L([9.1860,45.4650],[9.1500,45.4720],[9.1100,45.4780]),
  L([9.1960,45.4650],[9.2300,45.4780],[9.2600,45.4820]),
  L([9.1800,45.4500],[9.1400,45.4300],[9.1000,45.4100]),
  L([9.2000,45.4880],[9.1800,45.5050],[9.1650,45.5300],[9.1650,45.5700]),
  L([9.2250,45.4780],[9.2200,45.5000],[9.2150,45.5300]),
  L([9.1300,45.4850],[9.1300,45.4600],[9.1350,45.4400]),
  L([9.2400,45.4780],[9.2500,45.4600],[9.2550,45.4400])];
const CITIES=[["Milano",9.1900,45.4645,1],["Monza",9.2744,45.5845,1],["Sesto S. Giovanni",9.2330,45.5420,2],["Rho",9.0407,45.5280,2],["Gaggiano",9.0442,45.4066,2],["Rozzano",9.1660,45.3830,2],["Paderno D.",9.1650,45.5700,2],["Assago",9.1340,45.4040,3],["San Donato",9.2620,45.4160,2],["Segrate",9.2950,45.4880,2],["Brugherio",9.3000,45.5560,2],["Opera",9.2200,45.3790,2],["Corsico",9.1100,45.4350,3],["Cinisello B.",9.2160,45.5560,2]];
const DISTR=[["Duomo",9.1919,45.4641],["Navigli",9.1780,45.4510],["Isola",9.1900,45.4850],["Bocconi",9.1900,45.4500],["Brera",9.1880,45.4720],["Porta Venezia",9.2050,45.4730],["Città Studi",9.2260,45.4780],["Loreto",9.2160,45.4850],["Bicocca",9.2110,45.5190],["Gorla",9.2290,45.5000],["Sempione",9.1760,45.4780],["San Siro",9.1230,45.4780],["Garibaldi",9.1870,45.4850],["Centrale",9.2040,45.4860],["Ticinese",9.1800,45.4530],["Porta Genova",9.1690,45.4520],["Forlanini",9.2480,45.4600],["Ortica",9.2470,45.4880],["Porta Romana",9.2020,45.4510],["CityLife",9.1560,45.4780],["Fiera",9.1450,45.4800],["Lambrate",9.2400,45.4830],["Cenisio",9.1670,45.4900],["Wagner",9.1580,45.4670]];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

class KMap{
  constructor(el,opt={}){
    this.el=el;this.opt=Object.assign({interactive:true,pad:()=>({t:0,r:0,b:0,l:0}),showPins:true},opt);
    el.classList.add('kmap');
    this.cv=document.createElement('canvas');this.ctx=this.cv.getContext('2d');
    this.pinsEl=document.createElement('div');this.pinsEl.className='pins';
    el.append(this.cv,this.pinsEl);
    this.cx=9.19;this.cy=45.47;this.k=9000;this.items=[];this.sel=null;this.hov=null;this.cache=new Map();
    this.anim=null;this.raf=0;this.ptrs=new Map();
    this.ro=new ResizeObserver(()=>this.resize());this.ro.observe(el);
    if(this.opt.interactive)this.bind();
    this.resize();
  }
  destroy(){this.ro.disconnect();cancelAnimationFrame(this.raf);if(this._anim)cancelAnimationFrame(this._anim);}
  resize(){const r=this.el.getBoundingClientRect();this.W=Math.max(1,r.width);this.H=Math.max(1,r.height);this.dpr=Math.min(2,window.devicePixelRatio||1);
    this.cv.width=this.W*this.dpr;this.cv.height=this.H*this.dpr;this.invalidate();}
  origin(){const p=this.opt.pad();return{x:(p.l+this.W-p.r)/2,y:(p.t+this.H-p.b)/2,p};}
  pr(lng,lat,o){return[o.x+(lng-this.cx)*this.k*KX,o.y-(lat-this.cy)*this.k];}
  inv(x,y,o){return[this.cx+(x-o.x)/(this.k*KX),this.cy-(y-o.y)/this.k];}
  getBounds(){const o=this.origin(),p=o.p;const a=this.inv(p.l,p.t,o),b=this.inv(this.W-p.r,this.H-p.b,o);return{w:a[0],n:a[1],e:b[0],s:b[1]};}
  setItems(items){this.items=items;this.invalidate();}
  setSelected(id,pan){this.sel=id;if(pan&&id){const it=this.items.find(i=>i.id===id);if(it)this.flyTo(it.lat,it.lng,Math.max(this.k,16000));}this.invalidate();}
  setHover(id){if(this.hov===id)return;this.hov=id;this.cache.forEach((el,key)=>{el.classList.toggle('hover',key==='p'+id);});}
  fit(items,pad=60,quick){
    items=items||this.items;if(!items.length)return;
    let a=1e9,b=-1e9,c=1e9,d=-1e9;items.forEach(i=>{a=Math.min(a,i.lat);b=Math.max(b,i.lat);c=Math.min(c,i.lng);d=Math.max(d,i.lng);});
    const p=this.opt.pad(),w=this.W-p.l-p.r-pad*2,h=this.H-p.t-p.b-pad*2;
    let k=Math.min(h/Math.max(b-a,.004),w/(Math.max(d-c,.004)*KX));k=clamp(k,2200,38000);
    this.flyTo((a+b)/2,(c+d)/2,k,quick);
  }
  flyTo(lat,lng,k,quick){
    if(this._anim)cancelAnimationFrame(this._anim);
    if(quick||matchMedia('(prefers-reduced-motion: reduce)').matches){this.cy=lat;this.cx=lng;this.k=k;this.invalidate();this.emitEnd();return;}
    const s={cy:this.cy,cx:this.cx,lk:Math.log(this.k)},e={cy:lat,cx:lng,lk:Math.log(k)},t0=performance.now(),D=650;
    const step=t=>{let u=clamp((t-t0)/D,0,1);u=1-Math.pow(1-u,3);
      this.cy=s.cy+(e.cy-s.cy)*u;this.cx=s.cx+(e.cx-s.cx)*u;this.k=Math.exp(s.lk+(e.lk-s.lk)*u);this.invalidate();
      if(u<1)this._anim=requestAnimationFrame(step);else{this._anim=0;this.emitEnd();}};
    this._anim=requestAnimationFrame(step);
  }
  emitEnd(){this.opt.onMoveEnd&&this.opt.onMoveEnd(this.getBounds());}
  zoomBy(f,fx,fy){
    const o=this.origin();if(fx==null){fx=o.x;fy=o.y;}
    const before=this.inv(fx,fy,o);this.k=clamp(this.k*f,2000,80000);
    const after=this.inv(fx,fy,o);this.cx+=before[0]-after[0];this.cy+=before[1]-after[1];this.invalidate();
  }
  bind(){
    const el=this.el;let last=0,vx=0,vy=0,moved=false,pd=0;
    el.addEventListener('pointerdown',e=>{if(e.target.closest('.pin,.clu'))return;if(this._anim){cancelAnimationFrame(this._anim);this._anim=0;}
      el.setPointerCapture(e.pointerId);this.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});el.classList.add('drag');moved=false;vx=vy=0;pd=0;this.opt.onUser&&this.opt.onUser();});
    el.addEventListener('pointermove',e=>{const p=this.ptrs.get(e.pointerId);if(!p)return;const r=el.getBoundingClientRect();
      if(this.ptrs.size===2){const [a,b]=[...this.ptrs.values()];const d0=Math.hypot(a.x-b.x,a.y-b.y);p.x=e.clientX;p.y=e.clientY;const [c,d]=[...this.ptrs.values()];const d1=Math.hypot(c.x-d.x,c.y-d.y);
        if(d0>0&&pd!==undefined){this.zoomBy(d1/d0,(c.x+d.x)/2-r.left,(c.y+d.y)/2-r.top);}moved=true;return;}
      const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(Math.abs(dx)+Math.abs(dy)>0)moved=true;
      this.cx-=dx/(this.k*KX);this.cy+=dy/this.k;vx=dx;vy=dy;this.invalidate();});
    const up=e=>{if(!this.ptrs.has(e.pointerId))return;this.ptrs.delete(e.pointerId);if(!this.ptrs.size){el.classList.remove('drag');
      if(moved){let v=Math.hypot(vx,vy);if(v>3){const f=()=>{vx*=.92;vy*=.92;this.cx-=vx/(this.k*KX);this.cy+=vy/this.k;this.invalidate();if(Math.hypot(vx,vy)>.4)this._anim=requestAnimationFrame(f);else{this._anim=0;this.emitEnd();}};this._anim=requestAnimationFrame(f);}else this.emitEnd();}}};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('wheel',e=>{e.preventDefault();const r=el.getBoundingClientRect();this.opt.onUser&&this.opt.onUser();this.zoomBy(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0017)),e.clientX-r.left,e.clientY-r.top);clearTimeout(this._wt);this._wt=setTimeout(()=>this.emitEnd(),220);},{passive:false});
    el.addEventListener('dblclick',e=>{if(e.target.closest('.pin,.clu'))return;const r=el.getBoundingClientRect();this.zoomBy(1.8,e.clientX-r.left,e.clientY-r.top);this.emitEnd();});
    el.addEventListener('keydown',e=>{const s=60/this.k;if(e.key==='+'||e.key==='=')this.zoomBy(1.4);else if(e.key==='-')this.zoomBy(1/1.4);else if(e.key==='ArrowLeft')this.cx-=s/KX;else if(e.key==='ArrowRight')this.cx+=s/KX;else if(e.key==='ArrowUp')this.cy+=s;else if(e.key==='ArrowDown')this.cy-=s;else return;e.preventDefault();this.invalidate();});
    el.tabIndex=0;el.setAttribute('role','application');el.setAttribute('aria-label','Mappa delle location. Usa i tasti freccia per spostarti, più e meno per lo zoom.');
  }
  invalidate(){if(this.raf)return;this.raf=requestAnimationFrame(()=>{this.raf=0;this.draw();this.layoutPins();});}
  draw(){
    const c=this.ctx,o=this.origin(),k=this.k,dpr=this.dpr;
    c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,this.W,this.H);
    c.fillStyle='#EEEBE7';c.fillRect(0,0,this.W,this.H);
    const poly=(pts,close)=>{c.beginPath();pts.forEach((p,i)=>{const q=this.pr(p[0],p[1],o);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});if(close)c.closePath();};
    // dense urban tint
    poly(ell(9.19,45.478,.12,.072,0,64),true);c.fillStyle='#E6E1DB';c.fill();
    c.fillStyle='#D6E5CC';PARKS.forEach(p=>{poly(p,true);c.fill();});
    c.fillStyle='#BCD6E8';WATER.forEach(p=>{poly(p,true);c.fill();});
    const s=clamp(Math.sqrt(k/12000),.55,2.2);
    c.lineCap='round';c.lineJoin='round';
    // minor roads
    c.strokeStyle='#fff';c.lineWidth=1.6*s;ROADS_MINOR.forEach(r=>{poly(r);c.stroke();});
    // canals
    c.strokeStyle='#A9CCE3';c.lineWidth=3.2*s;CANALS.forEach(r=>{poly(r);c.stroke();});
    // major roads: casing + fill
    c.strokeStyle='#D9D3CC';c.lineWidth=5.6*s;ROADS_MAJOR.forEach(r=>{poly(r);c.stroke();});
    c.strokeStyle='#fff';c.lineWidth=3.6*s;ROADS_MAJOR.forEach(r=>{poly(r);c.stroke();});
    // labels
    c.textAlign='center';c.textBaseline='middle';
    const W=this.W,H=this.H;
    if(k>=5200){c.font='600 11px Poppins,sans-serif';c.fillStyle='#8A8F98';
      CITIES.forEach(([n,lng,lat,t])=>{if(t===1)return;if(k>9000&&t===3&&k<16000)return;const q=this.pr(lng,lat,o);if(q[0]<-40||q[0]>W+40||q[1]<-20||q[1]>H+20)return;c.fillText(n,q[0],q[1]);});}
    c.font='700 '+clamp(14*Math.sqrt(k/6000),14,30)+'px Poppins,sans-serif';c.fillStyle='rgba(37,42,51,.55)';
    CITIES.filter(x=>x[3]===1).forEach(([n,lng,lat])=>{const q=this.pr(lng,lat,o);c.fillText(n.toUpperCase().split('').join(k<9000?' ':''),q[0],q[1]-(n==='Milano'&&k>11000?44:0));});
    if(k>=14000){c.font='600 11px Poppins,sans-serif';c.fillStyle='#7D838D';
      DISTR.forEach(([n,lng,lat])=>{const q=this.pr(lng,lat,o);if(q[0]<-40||q[0]>W+40||q[1]<-20||q[1]>H+20)return;c.fillText(n,q[0],q[1]+(k>19000?22:0));});}
    if(k>=9000){const q=this.pr(9.1919,45.4641,o);c.fillStyle='#252A33';c.beginPath();c.arc(q[0],q[1],4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],1.6,0,7);c.fill();}
  }
  layoutPins(){
    if(!this.opt.showPins)return;
    const o=this.origin(),k=this.k,W=this.W,H=this.H,cell=k<7000?70:k<14000?52:k<26000?40:0;
    const vis=[];for(const it of this.items){const q=this.pr(it.lng,it.lat,o);if(q[0]>-60&&q[0]<W+60&&q[1]>-40&&q[1]<H+80)vis.push({it,x:q[0],y:q[1]});}
    const groups=new Map();let n=0;
    for(const v of vis){if(v.it.id===this.sel||!cell){groups.set('p'+v.it.id,[v]);continue;}
      const key='c'+Math.floor((v.x-o.x+this.cx*k*KX)/cell)+'_'+Math.floor((v.y-o.y-this.cy*k)/cell);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(v);}
    const next=new Set();
    groups.forEach((arr,key)=>{
      let el,k2;
      if(arr.length===1){const v=arr[0];k2='p'+v.it.id;el=this.cache.get(k2);
        if(!el){el=document.createElement('button');el.type='button';el.className='pin'+(v.it.top?' top':'');el.dataset.id=v.it.id;
          el.setAttribute('aria-label',v.it.name+', '+v.it.price);el.innerHTML='<span class="nm"></span><span class="b"></span>';
          el.querySelector('.nm').textContent=v.it.name;el.querySelector('.b').textContent=v.it.price;
          el.addEventListener('click',e=>{e.stopPropagation();this.opt.onSelect&&this.opt.onSelect(v.it.id);});
          el.addEventListener('mouseenter',()=>this.opt.onHover&&this.opt.onHover(v.it.id));el.addEventListener('mouseleave',()=>this.opt.onHover&&this.opt.onHover(null));
          this.cache.set(k2,el);this.pinsEl.append(el);}
        el.classList.toggle('sel',v.it.id===this.sel);el.classList.toggle('hover',v.it.id===this.hov);
        el.style.translate=v.x.toFixed(1)+'px '+v.y.toFixed(1)+'px';el.style.zIndex=v.it.id===this.sel?1000:Math.round(v.y);
      }else{
        const sx=arr.reduce((a,v)=>a+v.x,0)/arr.length,sy=arr.reduce((a,v)=>a+v.y,0)/arr.length;
        k2='c:'+arr.map(v=>v.it.id).sort().join('|');el=this.cache.get(k2);
        if(!el){el=document.createElement('button');el.type='button';el.className='clu'+(arr.length>9?' m':'');el.setAttribute('aria-label',arr.length+' location, zoom');el.innerHTML='<span class="b">'+arr.length+'</span>';
          const items=arr.map(v=>v.it);el.addEventListener('click',e=>{e.stopPropagation();this.fit(items,90);});this.cache.set(k2,el);this.pinsEl.append(el);}
        el.style.translate=sx.toFixed(1)+'px '+sy.toFixed(1)+'px';el.style.zIndex=500;
      }
      next.add(k2);
    });
    this.cache.forEach((el,key)=>{if(!next.has(key)){el.remove();this.cache.delete(key);}});
  }
}
window.KMap=KMap;
})();
