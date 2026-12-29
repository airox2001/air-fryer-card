/* Air Fryer Card — animated air fryer card for Home Assistant, driven by a smart plug
 * (power in W, optional switch and energy total). Styles: futuristic, industrial, sport, retro. */
const AFC_VERSION = "1.0.1";
const AFC_ESC = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const AFC_HAS = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();
const AFC_T = {
  it:{off:'Spenta',standby:'Standby',cooking:'In cottura',ready:'Pronto!',unav:'Non disponibile',plugOff:'Presa spenta',idle:'Accesa · in attesa',
    heatOn:'Resistenza accesa',fanOnly:'Solo ventola',enjoy:'Buon appetito!',cooked:'Cotto in',power:'Potenza',now:'adesso',session:'Cottura',today:'Oggi',
    last:'Ultima',turnOn:'Accendi',turnOff:'Spegni',confirm:'Tocca di nuovo per confermare',sCook:'Cottura',sReady:'Pronto'},
  en:{off:'Off',standby:'Standby',cooking:'Cooking',ready:'Ready!',unav:'Unavailable',plugOff:'Plug off',idle:'On · idle',
    heatOn:'Heater on',fanOnly:'Fan only',enjoy:'Enjoy your meal!',cooked:'Cooked in',power:'Power',now:'now',session:'Session',today:'Today',
    last:'Last',turnOn:'Turn on',turnOff:'Turn off',confirm:'Tap again to confirm',sCook:'Cooking',sReady:'Ready'}
};
const AFC_S = {
  futuristic:{acc:'#00E5FF',acc2:'#C77DFF',txt:'#dff8ff',font:'Orbitron,"Segoe UI",Arial,sans-serif',num:'Orbitron,"Courier New",monospace',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    border:'1px solid #00E5FF66',radius:'18px',btn:'neon',air:['#C77DFF','#00E5FF'],metal:'#5fd8ff',steam:'#e6fbff',in:['#02060f','#0b1630']},
  industrial:{acc:'#E0A800',acc2:'#c0161c',txt:'#f3e7c4',font:'"Arial Black","Arial Bold",Arial,sans-serif',num:'"Courier New",Courier,monospace',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'background:radial-gradient(circle at 14px 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at 14px calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    border:'3px solid #6b6e74',radius:'10px',btn:'metal',air:['#E0A800','#ff7b1c'],metal:'#a4a8b0',steam:'#f3f3f3',in:['#0c0d0f','#1e2024']},
  sport:{acc:'#FF2A2A',acc2:'#FF6A00',txt:'#ffffff',font:'Rajdhani,"Arial Narrow",Arial,sans-serif',num:'Orbitron,"Courier New",monospace',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'background:repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    border:'1px solid #FF2A2A88',radius:'14px',btn:'sport',air:['#FF2A2A','#FF8A00'],metal:'#c8c8c8',steam:'#ffffff',in:['#050505','#1a1a1a']},
  retro:{acc:'#2a9d8f',acc2:'#e76f51',txt:'#3d2b1f',font:'Righteous,"Trebuchet MS",sans-serif',num:'Righteous,"Trebuchet MS",sans-serif',
    bg:'linear-gradient(160deg,#f3e9d2,#e6d9bb)',
    deco:'background:radial-gradient(90% 60% at 12% 0%,#ffffffa0,transparent 60%),radial-gradient(circle at 30% 40%,#3d2b1f08 0 1px,transparent 1.5px) 0 0/9px 9px',
    border:'2px solid #c9ccd1',radius:'22px',btn:'retro',air:['#e76f51','#f4a261'],metal:'#d5d8dc',steam:'#8f8780',in:['#1f1813','#45362a']}
};
const AFC_FRIES=[[49,98,7,30,-20],[58,94,7,33,9],[67,97,7,31,-7],[76,93,7,35,13],[85,96,7,32,-11],[94,95,7,33,7],[103,99,7,29,19],[55,107,6,24,38],[98,107,6,24,-36]];
const AFC_COIL='M34 74q4 -5 8 0'+' t8 0'.repeat(11);
const AFC_ART = {
  futuristic(ph,S){
    const bl=[0,120,240].map(a=>`<path d="M0 0C3 -6 11 -10 14 -4C10 -3 5 -1 0 0Z" transform="translate(80 30) rotate(${a})" fill="#00E5FF33" stroke="#00E5FF" stroke-width=".9"/>`).join('');
    const bars=(x,c)=>[0,1,2].map(i=>`<rect x="${x}" y="${32+i*5}" width="${[22,15,19][i]}" height="2" rx="1" fill="${c}" opacity="${ph==='off'?.25:.65}"/>`).join('');
    return {defs:`<linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#11244a"/><stop offset="1" stop-color="#060e22"/></linearGradient>`,
      clip:`<rect x="30" y="64" width="100" height="72" rx="10"/>`,
      back:`<ellipse cx="80" cy="179" rx="60" ry="3.5" fill="#00E5FF" opacity="${ph==='off'?0:.3}" style="filter:blur(2px)"/>
        <path d="M30 172h16l-3 4H33ZM114 172h16l-3 4h-10Z" fill="#00E5FF66"/>
        <path class="gl" d="M28 6H132L148 22V158L134 172H26L12 158V22Z" fill="url(#bd)" stroke="#00E5FF" stroke-width="1.6"/>
        <path d="M34 10H126L136 20V48H24V20Z" fill="#050c1d" stroke="#00E5FF" stroke-opacity=".35"/>
        <path d="M18 54H142" stroke="#00E5FF" stroke-opacity=".45"/>
        <circle class="pwr" cx="34" cy="22" r="2.6"/><circle class="lamp" cx="126" cy="22" r="2.6"/>${bars(30,'#00E5FF')}${bars(109,'#C77DFF')}
        <circle cx="80" cy="30" r="21" fill="none" stroke="#C77DFF" stroke-dasharray="1.5 3" opacity=".8"/>
        <circle class="gl" cx="80" cy="30" r="17" fill="#030814" stroke="#00E5FF" stroke-width="1.4"/>
        <g class="fan"><circle cx="80" cy="30" r="15" fill="none"/>${bl}<circle cx="80" cy="30" r="3.2" fill="#C77DFF"/></g>`,
      front:`<rect class="gl" x="30" y="64" width="100" height="72" rx="10" fill="none" stroke="#00E5FF" stroke-width="1.5"/>
        <path d="M27 74V61H40M120 61H133V74M133 126V139H120M40 139H27V126" fill="none" stroke="#C77DFF" stroke-width="1.6"/>
        <rect class="gl" x="46" y="146" width="68" height="13" rx="6.5" fill="#071329" stroke="#00E5FF" stroke-width="1.2"/>
        <rect class="lit" x="54" y="150.5" width="52" height="4" rx="2" fill="#C77DFF"/>`};
  },
  industrial(ph,S){
    const rv=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.1" fill="#9a9ea6" stroke="#2a2b2e" stroke-width="1"/>`;
    const bl=[0,60,120,180,240,300].map(a=>`<path d="M-2.4 -3L-3.6 -14Q0 -15.6 3.6 -14L2.4 -3Z" transform="translate(80 30) rotate(${a})" fill="#8a8f98"/>`).join('');
    const bolt=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.2" fill="url(#bs)" stroke="#3a2c08" stroke-width=".6"/><path d="M${x-1.4} ${y}h2.8" stroke="#3a2c08" stroke-width=".7"/>`;
    return {defs:`<linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e7277"/><stop offset=".35" stop-color="#4f5257"/><stop offset=".6" stop-color="#666a6f"/><stop offset="1" stop-color="#3e4145"/></linearGradient>
        <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d27a"/><stop offset="1" stop-color="#b88a2a"/></linearGradient>
        <pattern id="br" width="4" height="3" patternUnits="userSpaceOnUse"><path d="M0 .5H4" stroke="#fff" stroke-opacity=".07"/></pattern>
        <pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#E0A800"/><rect x="4" width="4" height="8" fill="#111"/></pattern>`,
      clip:`<rect x="30" y="64" width="100" height="72" rx="2"/>`,
      back:`<ellipse cx="80" cy="179" rx="64" ry="3" fill="#000" opacity=".45"/>
        <rect x="22" y="171" width="16" height="6" rx="1" fill="#111"/><rect x="122" y="171" width="16" height="6" rx="1" fill="#111"/>
        <rect x="12" y="6" width="136" height="166" rx="5" fill="url(#bd)" stroke="#1d1e20" stroke-width="2"/><rect x="12" y="6" width="136" height="166" rx="5" fill="url(#br)"/>
        <rect x="18" y="11" width="124" height="38" rx="3" fill="#36393d" stroke="#1d1e20" stroke-width="1.5"/>${rv(23,16)+rv(137,16)+rv(23,44)+rv(137,44)}
        ${[0,1,2,3].map(i=>`<rect x="28" y="${17+i*7}" width="26" height="3" rx="1.5" fill="#141518"/>`).join('')}
        <circle class="pwr" cx="104" cy="43" r="2"/>
        <circle cx="122" cy="28" r="7.5" fill="#1a1a1a" stroke="#6b6e74" stroke-width="2"/><circle class="lamp" cx="122" cy="28" r="4.6"/><path d="M114.5 28H129.5M122 20.5V35.5" stroke="#6b6e74" stroke-width=".9"/>
        <circle cx="80" cy="30" r="17" fill="#141518"/>
        <g class="fan"><circle cx="80" cy="30" r="15" fill="none"/>${bl}<circle cx="80" cy="30" r="3.5" fill="url(#bs)"/></g>
        <path d="M63 30H97M80 13V47" stroke="#6b6e74" stroke-width="1.3"/><circle cx="80" cy="30" r="9" fill="none" stroke="#6b6e74"/><circle cx="80" cy="30" r="17" fill="none" stroke="url(#bs)" stroke-width="2.6"/>
        <rect x="12" y="52" width="136" height="5" fill="#1d1e20"/>
        <rect x="17" y="60" width="126" height="105" rx="3" fill="url(#bd)" stroke="#1d1e20" stroke-width="1.5"/><rect x="17" y="60" width="126" height="105" rx="3" fill="url(#br)"/>${rv(22,65)+rv(138,65)+rv(22,160)+rv(138,160)}
        ${ph==='cooking'?`<rect x="13" y="166.5" width="134" height="4.5" fill="url(#hz)"/>`:''}`,
      front:`<rect x="30" y="64" width="100" height="72" rx="2" fill="none" stroke="#6b6e74" stroke-width="5"/><rect x="32.5" y="66.5" width="95" height="67" fill="none" stroke="#111" stroke-width="1"/>
        ${bolt(33,67)+bolt(127,67)+bolt(33,133)+bolt(127,133)}
        <rect x="50" y="141" width="8" height="19" rx="2" fill="#2c2e32"/><rect x="102" y="141" width="8" height="19" rx="2" fill="#2c2e32"/>
        <rect x="44" y="145" width="72" height="10" rx="5" fill="url(#bs)" stroke="#5a4510"/><path d="M49 147.5H111" stroke="#fff6" stroke-width="1.2" stroke-linecap="round"/>`};
  },
  sport(ph,S){
    const body='M30 6H140Q148 6 147 14L139 164Q138 172 130 172H22Q13 172 14 164L22 14Q23 6 30 6Z';
    const sp=[0,72,144,216,288].map(a=>`<path d="M-1.6 -3L-2.6 -12H2.6L1.6 -3Z" transform="translate(80 30) rotate(${a})" fill="#FF2A2A"/>`).join('');
    const lamps=['#3dff6e','#ffd400','#FF2A2A'].map((c,i)=>`<circle class="lamp" style="--lc:${c}" cx="${113+i*9}" cy="23" r="3"/>`).join('');
    return {defs:`<pattern id="cf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#161616"/><rect width="3" height="3" fill="#262626"/><rect x="3" y="3" width="3" height="3" fill="#262626"/></pattern>
        <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient>
        <clipPath id="bc"><path d="${body}"/></clipPath>`,
      clip:`<path d="M38 64H134L128 136H32Z"/>`,
      back:`<ellipse cx="80" cy="180" rx="62" ry="3" fill="#000" opacity=".6"/>
        <rect x="48" y="-3" width="4" height="10" fill="#333"/><rect x="110" y="-3" width="4" height="10" fill="#333"/><path d="M28 -3H144L150 -10H38Z" fill="url(#rd)"/>
        <path d="${body}" fill="url(#cf)" stroke="#FF2A2A" stroke-width="1.3"/>
        <g clip-path="url(#bc)"><path d="M24 6h6l-8 166h-6Z" fill="#FF2A2A"/><path d="M33 6h4l-8 166h-4Z" fill="#FF6A00"/></g>
        <path d="${body}" fill="url(#gs)"/>
        <circle cx="51" cy="30" r="10" fill="#f2f2f2" stroke="#FF2A2A" stroke-width="2"/><text x="51" y="34" text-anchor="middle" font-family="Orbitron,Arial,sans-serif" font-weight="900" font-style="italic" font-size="10.5" fill="#111">AF</text>
        ${lamps}<circle class="pwr" cx="140" cy="36" r="2"/><path d="M110 42l4 -6M117 42l4 -6M124 42l4 -6" stroke="#555" stroke-width="2" stroke-linecap="round"/>
        <circle cx="80" cy="30" r="17" fill="#0d0d0d" stroke="#2a2a2a" stroke-width="3"/><circle cx="80" cy="30" r="12.5" fill="#1b1b1b" stroke="#bfbfbf" stroke-width="1.2"/>
        <g class="fan"><circle cx="80" cy="30" r="12" fill="none"/>${sp}<circle cx="80" cy="30" r="3.4" fill="#d9d9d9"/><circle cx="80" cy="30" r="1.3" fill="#111"/></g>
        <path d="M21 54H146" stroke="#FF2A2A" stroke-width="1.5"/>`,
      front:`<path d="M38 64H134L128 136H32Z" fill="none" stroke="#d9d9d9" stroke-width="1.8"/><path d="M60 66L44 134" stroke="#fff" stroke-opacity=".1" stroke-width="6"/>
        <path d="M50 144H122L116 158H44Z" fill="url(#rd)"/><path d="M62 147l-3 8M68 147l-3 8M104 147l-3 8M110 147l-3 8" stroke="#0007" stroke-width="1.6"/>
        <circle cx="38" cy="173" r="5.5" fill="#0d0d0d" stroke="#3a3a3a" stroke-width="2"/><circle cx="38" cy="173" r="1.8" fill="#FF2A2A"/>
        <circle cx="122" cy="173" r="5.5" fill="#0d0d0d" stroke="#3a3a3a" stroke-width="2"/><circle cx="122" cy="173" r="1.8" fill="#FF2A2A"/>`};
  },
  retro(ph,S){
    const knob=(x,g,r)=>`<circle cx="${x}" cy="30" r="13" fill="none" stroke="#3d2b1f" stroke-width="2" stroke-dasharray="1 3.08" opacity=".45"/><circle cx="${x}" cy="30" r="9.5" fill="url(#${g})" stroke="#0003"/><path d="M${x} 30V22" stroke="#f3e9d2" stroke-width="2" stroke-linecap="round" transform="rotate(${r} ${x} 30)"/><ellipse cx="${x-3}" cy="26.5" rx="3" ry="1.8" fill="#fff" opacity=".3"/>`;
    const bl=[0,90,180,270].map(a=>`<path d="M0 0C-3 -5 -2 -11 3 -12C6 -8 4 -3 0 0Z" transform="translate(80 28) rotate(${a})" fill="#2a9d8f"/>`).join('');
    return {defs:`<linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7cc8bc"/><stop offset=".3" stop-color="#a9ddd3"/><stop offset=".7" stop-color="#7fc6ba"/><stop offset="1" stop-color="#4fa699"/></linearGradient>
        <linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8fa"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#8e939b"/><stop offset="1" stop-color="#e9ecef"/></linearGradient>
        <radialGradient id="bk" cx=".35" cy=".3"><stop offset="0" stop-color="#9a6a48"/><stop offset=".6" stop-color="#5a3624"/><stop offset="1" stop-color="#2e1c12"/></radialGradient>
        <radialGradient id="tk" cx=".35" cy=".3"><stop offset="0" stop-color="#f6a08a"/><stop offset=".6" stop-color="#e76f51"/><stop offset="1" stop-color="#a8432c"/></radialGradient>
        <clipPath id="fc"><circle cx="80" cy="28" r="14.5"/></clipPath>`,
      clip:`<circle cx="80" cy="100" r="33"/>`,
      back:`<ellipse cx="80" cy="180" rx="60" ry="4" fill="#3d2b1f" opacity=".22"/>
        <rect x="30" y="164" width="12" height="13" rx="4" fill="url(#cr)"/><rect x="118" y="164" width="12" height="13" rx="4" fill="url(#cr)"/>
        <rect x="14" y="6" width="132" height="164" rx="28" fill="url(#bd)" stroke="#5a9e94" stroke-width="1.5"/>
        <path d="M18 34C18 18 26 10 42 10H118C134 10 142 18 142 34V50H18Z" fill="#f6eedb" stroke="#d6c9a8"/>
        <path d="M28 30Q30 16 46 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8" fill="none"/>
        ${knob(38,'bk',40)+knob(122,'tk',-35)}
        <circle class="lamp" cx="58" cy="44" r="2.8" stroke="#0002"/><circle class="pwr" cx="102" cy="44" r="2.8" stroke="#0002"/>
        <circle cx="80" cy="28" r="18" fill="url(#cr)"/><circle cx="80" cy="28" r="14.5" fill="#2e2620"/>
        <g class="fan"><circle cx="80" cy="28" r="13" fill="none"/>${bl}<circle cx="80" cy="28" r="3" fill="url(#cr)"/></g>
        <g clip-path="url(#fc)" stroke="#e9ecef" stroke-width=".8" opacity=".55">${[18,22,26,30,34,38].map(y=>`<path d="M64 ${y}H96"/>`).join('')}</g>
        <rect x="13" y="51" width="134" height="7" rx="1.5" fill="url(#cr)"/>
        <path d="M24 70Q24 62 32 62" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6" fill="none"/>`,
      front:`<circle cx="80" cy="100" r="36.5" fill="none" stroke="url(#cr)" stroke-width="7"/><circle cx="80" cy="100" r="33" fill="none" stroke="#6e737a" stroke-width="1"/>
        <path d="M58 82Q66 72 78 70" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".35" fill="none"/>
        <rect x="50" y="141" width="6" height="13" rx="2" fill="url(#cr)"/><rect x="104" y="141" width="6" height="13" rx="2" fill="url(#cr)"/>
        <rect x="45" y="147" width="70" height="11" rx="5.5" fill="url(#tk)" stroke="#a8432c" stroke-width=".8"/><path d="M51 149.6H109" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/>`};
  }
};

class AirFryerCard extends HTMLElement {
  static getStubConfig(){ return {entity:'sensor.friggitrice_potenza'}; }
  setConfig(c){
    if(!c||!c.entity) throw new Error('entity is required (power sensor in W)');
    const n=(v,d)=>{ const x=Number(v); return v!=null&&v!==''&&isFinite(x)?x:d; };
    this.c=Object.assign({style:'futuristic',lang:'it'},c,{cooking_above:n(c.cooking_above,300),idle_below:n(c.idle_below,15)});
    if(!AFC_HAS(AFC_S,this.c.style)) this.c.style='futuristic';
    if(!this.shadowRoot){ this.attachShadow({mode:'open'}); this.shadowRoot.addEventListener('click',e=>this._click(e)); }
    this._k=null; this._m=null; this._today=null; this._tf=0;
  }
  getCardSize(){ return 6; }
  getGridOptions(){ return {columns:12, rows:'auto'}; }
  connectedCallback(){ if(this._h&&this.c) this._update(); }
  disconnectedCallback(){ clearInterval(this._iv); this._iv=null; clearTimeout(this._armT); this._armed=false; }
  set hass(h){ this._h=h; if(this.c) this._update(); }

  _num(id){ const s=id&&this._h.states[id]; if(!s) return null; const v=parseFloat(s.state); return isFinite(v)?v:null; }
  _kwh(id){ const v=this._num(id); if(v==null) return null; const u=(this._h.states[id].attributes||{}).unit_of_measurement; return u==='Wh'?v/1000:u==='MWh'?v*1000:v; }
  _price(){ const p=this.c.price; if(p==null||p==='') return null; const n=Number(p); if(isFinite(n)) return n; return typeof p==='string'?this._num(p):null; }
  _f(v,d){ return v==null||!isFinite(v)?'—':v.toLocaleString(this.c.lang==='en'?'en-GB':'it-IT',{minimumFractionDigits:d,maximumFractionDigits:d}); }
  _eur(v){ if(v==null||!isFinite(v)) return '—'; const s=this._f(v,2); return this.c.lang==='en'?'€'+s:s+' €'; }
  _dur(ms){ const s=Math.max(0,Math.floor(ms/1000)), h=Math.floor(s/3600), m=Math.floor(s%3600/60), p=n=>String(n).padStart(2,'0'); return h?`${h}:${p(m)}:${p(s%60)}`:`${p(m)}:${p(s%60)}`; }
  get _sk(){ return 'air-fryer-card:'+this.c.entity; }
  _load(){ if(!this._m){ try{ this._m=JSON.parse(localStorage.getItem(this._sk))||{}; }catch(e){ this._m={}; } } return this._m; }
  _save(){ this._sv=Date.now(); try{ localStorage.setItem(this._sk,JSON.stringify(this._m)); }catch(e){} }

  // Phases: off (plug off/unavailable) · standby · cooking (session) · ready (2 min after a session ends)
  _logic(now){
    const h=this._h, c=this.c, m=this._load(), pw=h.states[c.entity], sw=c.switch?h.states[c.switch]:null;
    const swOff=!!sw&&['off','unavailable','unknown'].includes(sw.state), unav=c.switch?(!sw||['unavailable','unknown'].includes(sw.state)):false;
    let w=this._num(c.entity); if(w==null&&sw&&sw.state==='off') w=0;
    const E=this._kwh(c.energy); let dirty=false, ses=m.ses;
    if(ses&&now-(ses.seen||ses.s)>3*3600e3){ ses=m.ses=null; dirty=true; }
    if(w!=null){
      if(ses){
        const dt=Math.max(0,now-(ses.lt||now)); ses.wh=(ses.wh||0)+(dt<6e5?ses.lw||0:((ses.lw||0)+w)/2)*dt/3.6e6; ses.lt=now; ses.lw=w;
        if(ses.e0==null&&E!=null){ ses.e0=E; dirty=true; }
        if(w>=c.idle_below){ ses.seen=now; if(ses.low){ ses.low=null; dirty=true; } }
        else if(!ses.low){ const lc=Date.parse(pw&&pw.last_changed)||now; ses.low=Math.min(now,Math.max(ses.seen||ses.s,lc)); dirty=true; }
        if(ses.low&&now-ses.low>=60000){ m.last={end:ses.low+60000,dur:ses.low-ses.s,kwh:this._sk2(ses,E)}; m.ses=ses=null; dirty=true; }
      } else if(w>c.cooking_above&&!swOff){ m.ses=ses={s:now,e0:E,wh:0,lt:now,lw:w,seen:now,low:null}; dirty=true; }
    }
    if(dirty||(ses&&now-(this._sv||0)>10000)) this._save();
    const ph=swOff||w==null?'off':ses?'cooking':m.last&&now<m.last.end+120000?'ready':'standby';
    return {ph,w,ses,last:m.last,E,unav:unav||w==null,heat:ph==='cooking'&&w>c.cooking_above,sw};
  }
  _sk2(ses,E){ return ses.e0!=null&&E!=null&&E>=ses.e0?E-ses.e0:(ses.wh||0)/1000; }

  async _fetchToday(){
    const c=this.c; this._tf=Date.now(); if(!this._h.callWS) return;
    try{ const r=await this._h.callWS({type:'recorder/statistic_during_period',statistic_id:c.energy,calendar:{period:'day'},types:['change']});
      const v=r&&r.change!=null?Number(r.change):NaN, E=this._kwh(c.energy), u=((this._h.states[c.energy]||{}).attributes||{}).unit_of_measurement;
      this._today=isFinite(v)?{v:u==='Wh'?v/1000:v,e:E}:null;
    }catch(e){ this._today=null; }
    this._update();
  }

  _update(){
    if(!this._h||!this.c) return;
    const now=Date.now(), c=this.c, L=this._logic(now), T=AFC_HAS(AFC_T,c.lang)?AFC_T[c.lang]:AFC_T.it, pw=this._h.states[c.entity];
    const name=c.name||(pw&&pw.attributes&&pw.attributes.friendly_name)||c.entity, price=this._price();
    const k=[c.style,c.lang,L.ph,name,!!c.switch,!!c.energy,price!=null].join('|');
    if(k!==this._k){ this._k=k; this._v={}; this._build(L,T,name,price!=null); }
    this._fill(L,T,now,price);
    if(c.energy&&now-this._tf>300000) this._fetchToday();
    const need=this.isConnected&&(L.ph==='cooking'||L.ph==='ready');
    if(need&&!this._iv) this._iv=setInterval(()=>this._update(),1000);
    else if(!need&&this._iv){ clearInterval(this._iv); this._iv=null; }
  }

  _set(id,v,attr){ const key=id+(attr||''); if(this._v[key]===v) return; this._v[key]=v; const e=this.shadowRoot.getElementById(id); if(!e) return; if(attr) e.style.setProperty(attr,v); else e.textContent=v; }

  _fill(L,T,now,price){
    const c=this.c, ph=L.ph, card=this._card, eur=k=>price!=null&&k!=null?this._eur(k*price):'';
    card.classList.toggle('heat',!!L.heat);
    const W=L.w==null?'—':this._f(L.w,L.w>0&&L.w<10?1:0);
    this._set('big',ph==='cooking'?this._dur(now-L.ses.s):ph==='ready'?T.ready:ph==='standby'?T.standby:T.off);
    this._set('lb',ph==='cooking'?T.cooking:ph==='ready'?T.enjoy:ph==='standby'?T.idle:L.unav&&!(L.sw&&L.sw.state==='off')?T.unav:T.plugOff);
    if(ph==='cooking') this._set('chip',L.heat?T.heatOn:T.fanOnly);
    if(ph==='ready') this._set('chip',`${T.cooked} ${this._dur(L.last.dur)}`);
    this._set('tw',W);
    this._set('nd',`rotate(${Math.round(Math.min(1,Math.max(0,(L.w||0)/2000))*180-90)}deg)`,'transform');
    const sk=ph==='cooking'?this._sk2(L.ses,L.E):L.last?L.last.kwh:null;
    this._set('t2k',ph==='cooking'||ph==='ready'?T.session:T.last);
    this._set('t2',sk==null?'—':this._f(sk,2));
    this._set('t2s',ph==='cooking'?eur(sk):L.last?[ph==='ready'?'':`${Math.max(1,Math.round(L.last.dur/60000))} min`,eur(L.last.kwh)].filter(Boolean).join(' · '):'');
    if(c.energy){ const t=this._today, td=t?t.v+(t.e!=null&&L.E!=null&&L.E>=t.e?L.E-t.e:0):null;
      this._set('t3',td==null?'—':this._f(td,2)); this._set('t3s',td==null?'':eur(td)); }
    if(c.switch){ const b=this.shadowRoot.getElementById('bt'), on=L.sw&&L.sw.state==='on', bad=!L.sw||['unavailable','unknown'].includes(L.sw.state);
      if(b){ b.classList.toggle('arm',!!this._armed); b.classList.toggle('on',!!on); b.disabled=bad; }
      this._set('btt',bad?T.unav:this._armed?T.confirm:on?T.turnOff:T.turnOn); }
  }

  _click(e){
    const b=e.target.closest('[data-a]');
    if(b){ e.stopPropagation(); this._toggle(); return; }
    if(e.target.closest('.art,.nm')){ const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:this.c.entity}; this.dispatchEvent(ev); }
  }
  _toggle(){
    const id=this.c.switch, st=id&&this._h&&this._h.states[id]; if(!st||['unavailable','unknown'].includes(st.state)) return;
    clearTimeout(this._armT);
    if(!this._armed){ this._armed=true; this._armT=setTimeout(()=>{ this._armed=false; this._update(); },3000); this._update(); return; }
    this._armed=false; const d=id.split('.')[0];
    this._h.callService(['switch','light','input_boolean','fan'].includes(d)?d:'homeassistant',st.state==='on'?'turn_off':'turn_on',{entity_id:id});
    this._update();
  }

  _svg(ph){
    const st=this.c.style, S=AFC_S[st], A=AFC_ART[st](ph,S), ck=ph==='cooking';
    const fr=ck?['#ffd863','#eda12c','#a85d16']:ph==='ready'?['#f0b13c','#c97418','#7d420e']:['#f7ebc0','#e6cf8a','#b99c5a'];
    const fries=AFC_FRIES.map(([x,y,w,h,r])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.6" transform="rotate(${r} ${x+w/2} ${y+h/2})" fill="url(#fr)" stroke="${fr[2]}" stroke-width=".7"/>`).join('');
    const air=ck?['M74 96C64 78 36 80 36 102C36 124 52 136 66 128','M77 104C71 92 52 92 50 105C49 116 58 122 66 119']
      .map((d,i)=>`<path class="air a${i}" d="${d}"/><path class="air a${i}" d="${d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>(160-x)+' '+y)}"/>`).join('')+`<path class="air a1" d="M80 132V90"/>`
      +[62,80,98].map((x,i)=>`<path class="wv" style="animation-delay:-${i*.5}s" d="M${x} 92q3 -3 0 -6t0 -6"/>`).join(''):'';
    let party='';
    if(ph==='ready'){
      const cols=[S.acc,S.acc2,'#ffd25e',st==='retro'?'#3d2b1f':'#ffffff'];
      party=[64,80,96].map((x,i)=>`<path class="stm" style="animation-delay:-${i*.7}s" d="M${x} 4q-4 -5 0 -10t0 -10" stroke="${S.steam}"/>`).join('')
        +[[10,8,5],[150,18,6],[6,96,4],[154,112,5],[24,-8,4],[136,-4,4]].map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s/6})"><path class="spk" style="animation-delay:-${i*.37}s" d="M0 -6L1.5 -1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5 -1.5Z" fill="${cols[i%3]}"/></g>`).join('')
        +Array.from({length:14},(_,i)=>`<g transform="translate(${8+i*11} 0)"><rect class="cf" x="-1.8" y="-18" width="3.6" height="6.5" rx=".8" fill="${cols[i%4]}" style="animation-delay:-${(i*.53)%2.6}s;animation-duration:${2.2+(i%4)*.35}s"/></g>`).join('')
        +(st==='sport'?`<g class="flag"><path d="M138 -12V8" stroke="#ccc" stroke-width="1.4"/><rect x="138.7" y="-12" width="17" height="11" fill="url(#ck)"/></g>`:'');
    }
    return `<svg viewBox="0 -16 160 200" xmlns="http://www.w3.org/2000/svg"><defs>${A.defs}
      <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S.in[0]}"/><stop offset="1" stop-color="${S.in[1]}"/></linearGradient>
      <radialGradient id="hg" cx=".5" cy="0" r=".8"><stop offset="0" stop-color="#ff7a1f" stop-opacity=".65"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient>
      <linearGradient id="fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${fr[0]}"/><stop offset="1" stop-color="${fr[1]}"/></linearGradient>
      <pattern id="mh" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#0000004d"/><path d="M0 .3H5M.3 0V5" stroke="${S.metal}" stroke-width=".6" opacity=".75"/></pattern>
      <pattern id="ck" width="5.67" height="5.5" patternUnits="userSpaceOnUse" x="138.7" y="-12"><rect width="5.67" height="5.5" fill="#fff"/><rect width="2.83" height="2.75" fill="#111"/><rect x="2.83" y="2.75" width="2.84" height="2.75" fill="#111"/></pattern>
      <clipPath id="wc">${A.clip}</clipPath></defs>
      ${A.back}
      <g clip-path="url(#wc)"><rect x="20" y="58" width="120" height="84" fill="url(#in)"/><rect class="hg" x="20" y="60" width="120" height="56" fill="url(#hg)"/>
        <path class="coil cg" d="${AFC_COIL}"/><path class="coil" d="${AFC_COIL}"/>
        <g class="fries">${fries}</g>
        <path d="M38 112H122L115 137H45Z" fill="url(#mh)" stroke="${S.metal}" stroke-width="1.1"/><path d="M37 112H123" stroke="${S.metal}" stroke-width="2.2" stroke-linecap="round"/>${air}</g>
      ${A.front}${party}</svg>`;
  }

  _build(L,T,name,hasPrice){
    const c=this.c, st=c.style, S=AFC_S[st], ph=L.ph, ck=ph==='cooking', acc=S.acc, a2=S.acc2, R=st==='retro', I=st==='industrial', F=st==='futuristic', P=st==='sport';
    const btn={neon:`border:1.5px solid ${acc};color:${acc};background:${acc}14;box-shadow:0 0 10px ${acc}55,inset 0 0 10px ${acc}22;border-radius:10px`,
      metal:`border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px`,
      sport:`border:none;color:#fff;background:linear-gradient(135deg,${acc},${a2});transform:skewX(-12deg);border-radius:4px;box-shadow:0 0 12px ${acc}66`,
      retro:`border:2px solid #c9ccd1;color:#fffaf0;background:radial-gradient(120% 160% at 30% 15%,#5fc2b5,#2a9d8f 50%,#1d6f65);border-radius:999px;box-shadow:inset 0 2px 0 #ffffff55,inset 0 -3px 0 #0002,0 3px 8px #3d2b1f40;text-shadow:0 1px 0 #0004`}[S.btn];
    const tile=F?`border:1px solid ${acc}44;background:${acc}0d;border-radius:10px;box-shadow:inset 0 0 12px ${acc}14`
      :I?`background:linear-gradient(#25272b,#1b1c1f);border:2px solid #55585e;border-radius:4px;box-shadow:inset 0 2px 4px #000a`
      :P?`background:linear-gradient(135deg,#232323,#121212);border-bottom:2px solid ${a2};clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);padding-left:14px!important`
      :`background:#fffaf0;border:1.5px solid #c9ccd1;border-radius:14px;box-shadow:inset 0 1px 0 #fff,0 2px 5px #3d2b1f1f`;
    const pill=F?[`border:1px solid ${acc}44;color:${acc}99;border-radius:6px`,`background:${acc};color:#04121f;box-shadow:0 0 12px ${acc}`]
      :I?[`background:#1d1e20;border:1px solid #55585e;color:#8f8a78;border-radius:3px`,`background:linear-gradient(#f0d27a,#b88a2a);color:#1a1a1a;border-color:#1a1a1a`]
      :P?[`background:#1d1d1d;color:#8a8a8a;transform:skewX(-12deg);border-radius:2px`,`background:linear-gradient(135deg,${acc},${a2});color:#fff;box-shadow:0 0 10px ${acc}88`]
      :[`background:#fffaf0;border:1.5px solid #c9ccd1;color:#8a7560;border-radius:999px`,`background:${acc};border-color:${acc};color:#fff`];
    const chip=F?`border:1px solid currentColor;border-radius:8px;background:#ffffff0a;box-shadow:0 0 10px currentColor inset`
      :I?`border:1px solid currentColor;border-radius:2px;background:#111;font-family:${S.num};font-weight:700`
      :P?`background:#ffffff10;border-left:3px solid currentColor;transform:skewX(-12deg);border-radius:2px`
      :`border:1.5px solid currentColor;border-radius:999px;background:#fffaf0`;
    const glow=I||R?0:12, big=R?a2:acc;
    const sh=R?'0 6px 18px rgba(61,43,31,.28),inset 0 1px 0 #fff':`0 0 ${ck?24:14}px ${acc}${ck?'66':'2a'}`;
    const flame=`<svg class="if" viewBox="0 0 12 14"><path d="M6 0C7 3 11 5 11 9A5 5 0 0 1 1 9C1 7 2 6 3 5C3 7 4 8 5 8C5 5 4 3 6 0Z" fill="currentColor"/></svg>`;
    const fan=`<svg class="ia" viewBox="-7 -7 14 14"><g fill="currentColor">${[0,120,240].map(a=>`<path d="M0 0C0-4 3-7 5-6 7-4 4-1 0 0Z" transform="rotate(${a})"/>`).join('')}<circle r="1.3"/></g></svg>`;
    const check=`<svg class="ib" viewBox="0 0 14 14"><path d="M2 7.5L5.5 11L12 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const nT=c.energy?3:2;
    const _cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');this.shadowRoot.innerHTML=`<style>
      :host{display:block}
      ha-card{display:block;position:relative;overflow:hidden;container:afc/inline-size;padding:${I?'18px 20px':'14px 16px'}${P?' 24px':''};color:${S.txt};font-family:${S.font};background:${S.bg};border:${S.border};border-radius:${S.radius};box-shadow:${sh}}
      ha-card::before{content:'';position:absolute;inset:0;${S.deco};pointer-events:none}
      ${F&&ck?`ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,${acc}14,transparent);animation:scan 4s linear infinite;pointer-events:none}`:''}
      .hz{position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:hz 1s linear infinite}
      .main{display:grid;grid-template-columns:min(38%,200px) minmax(0,1fr);grid-template-rows:1fr auto auto auto 1fr;column-gap:16px;row-gap:9px;position:relative;z-index:1}
      .art{grid-column:1;grid-row:1/6;align-self:center;cursor:pointer;position:relative}
      .art svg{width:100%;height:auto;display:block}
      .info{grid-column:2;grid-row:2;min-width:0;display:flex;flex-direction:column;gap:5px}
      .tiles{grid-column:2;grid-row:3;display:grid;grid-template-columns:repeat(${nT},minmax(0,1fr));gap:7px}
      .steps{grid-column:2;grid-row:4;display:flex;gap:5px}
      @container afc (max-width:440px){.main{grid-template-columns:42% minmax(0,1fr);grid-template-rows:auto auto auto}.art{grid-row:1}.info{grid-row:1;align-self:center}.tiles,.steps{grid-column:1/3}.tiles{grid-row:2}.steps{grid-row:3}}
      .nm{font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:.75;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
      .big{font:900 38px/1.05 ${S.num};font-size:clamp(26px,8.5cqi,42px);color:${big};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${P?'font-style:italic;':''}text-shadow:${glow?`0 0 ${glow}px ${big}`:R?'0 2px 0 #3d2b1f26':'0 2px 0 #000'};${I&&ck?'letter-spacing:1px;':''}}
      .ph-ready .big{animation:pop 1.3s ease-in-out infinite;transform-origin:left center}
      .ph-off .big{color:${R?'#8a7560':S.txt};opacity:.55;text-shadow:none}
      .lb{font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.85;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .chip{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:4px 10px;font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:700;color:${R?acc:acc};white-space:nowrap;${chip}}
      .heat .chip{color:${R?a2:'#FF8A3D'}} .ph-ready .chip{color:${R?acc:F?a2:I?'#7CD992':'#3dff6e'}}
      .chip svg{width:12px;height:13px;flex:none} .chip .if,.chip .ib,.heat .chip .ia{display:none} .heat .chip .if,.ph-ready .chip .ib{display:block} .ph-ready .chip .ia{display:none}
      .heat .chip .if{animation:flick .5s ease-in-out infinite alternate} .ph-cooking:not(.heat) .chip .ia{animation:spin 1.2s linear infinite}
      .t{padding:7px 10px;min-width:0;${tile}}
      .t .k{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
      .t .v{font:700 ${R?17:16}px/1.25 ${S.num};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${I?`color:${acc};`:''}${P?'font-style:italic;':''}}
      .t .v small{font-size:.6em;opacity:.75;margin-left:3px;letter-spacing:0}
      .t .s{font-size:11px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:13px}
      .dial{display:block;width:100%;max-width:64px;height:auto;margin:-2px 0 0}
      #nd{transform-box:view-box;transform-origin:30px 31px;transition:transform 1s cubic-bezier(.3,1.5,.6,1)}
      .steps span{flex:1;min-width:0;text-align:center;font-size:10px;letter-spacing:1px;text-transform:uppercase;padding:4px 0;font-weight:700;white-space:nowrap;overflow:hidden;${pill[0]}}
      .steps span.on{${pill[1]}}
      .chr{height:6px;border-radius:3px;margin:14px 2px 0;background:linear-gradient(#f7f8fa,#c9ccd1 45%,#8e939b 55%,#e9ecef);box-shadow:0 1px 2px #3d2b1f33;position:relative;z-index:1}
      .b{all:unset;box-sizing:border-box;display:block;width:100%;margin-top:${R?10:13}px;text-align:center;padding:10px 0;cursor:pointer;font:700 ${P?16:14}px ${S.font};letter-spacing:1.5px;text-transform:uppercase;position:relative;z-index:1;${btn}}
      .b>span{display:inline-block;${P?'transform:skewX(12deg)':''}}
      ${R?`.b.on{background:radial-gradient(120% 160% at 30% 15%,#f6a08a,#e76f51 50%,#b9472f)}`:''}
      .b.arm{animation:bl .6s ease-in-out infinite;${F?`border-color:${a2};color:${a2};box-shadow:0 0 14px ${a2}88`:''}}
      .b:disabled{opacity:.45;cursor:default}
      .b:active{filter:brightness(1.25)}
      .art .gl{filter:drop-shadow(0 0 3px ${acc})} .ph-off .art .gl{filter:none}
      .air{fill:none;stroke-width:1.7;stroke-linecap:round;stroke-dasharray:5 7;animation:flow 1.1s linear infinite;opacity:.5}
      .a0{stroke:${S.air[0]}} .a1{stroke:${S.air[1]}} .heat .air{opacity:.95;animation-duration:.7s}
      .coil{fill:none;stroke:#4a4f58;stroke-width:2.4;stroke-linecap:round;transition:stroke .4s}
      .cg{stroke-width:7;opacity:0;filter:blur(2px)} .heat .coil{stroke:#ffc070} .heat .cg{stroke:#ff4d00;opacity:.9;animation:flick .8s ease-in-out infinite alternate}
      .ph-cooking:not(.heat) .coil{stroke:#a3401e} .ph-ready .coil{stroke:#6d3322}
      .hg{opacity:0;transition:opacity .8s} .heat .hg{opacity:1}
      .fan,.fries,.spk,.cf{transform-box:fill-box;transform-origin:center}
      .ph-cooking .fan{animation:spin .55s linear infinite}
      .fries{transform-origin:center bottom} .ph-cooking .fries{animation:jig .4s ease-in-out infinite alternate}
      .wv{fill:none;stroke:#fff;stroke-width:1.1;stroke-linecap:round;opacity:0} .heat .wv{animation:rise 1.5s ease-out infinite}
      .lamp{fill:${R?'#7a5a48':'#2a2020'};transition:fill .3s} .heat .lamp{fill:var(--lc,#ff6a1f);filter:drop-shadow(0 0 3px var(--lc,#ff6a1f))}
      .pwr{fill:${R?'#7a5a48':'#26292e'}} .ph-cooking .pwr,.ph-ready .pwr,.ph-standby .pwr{fill:${R?'#3ddc97':acc};filter:drop-shadow(0 0 2px ${R?'#3ddc97':acc})} .ph-standby .pwr{animation:br 3.2s ease-in-out infinite}
      .lit{opacity:.25} .ph-cooking .lit,.ph-ready .lit{opacity:1;filter:drop-shadow(0 0 4px ${a2})} .ph-cooking .lit{animation:br 1.6s ease-in-out infinite}
      .stm{fill:none;stroke-width:2.4;stroke-linecap:round;opacity:0;animation:rise 2.1s ease-out infinite}
      .spk{animation:tw 1.6s ease-in-out infinite}
      .cf{animation:fall 2.6s linear infinite}
      .flag{transform-box:fill-box;transform-origin:left center;animation:wave .8s ease-in-out infinite alternate}
      .ph-off .art svg{filter:${R?'grayscale(.75) brightness(.78)':'grayscale(.8) brightness(.5)'}}
      @keyframes spin{to{transform:rotate(360deg)}} @keyframes flow{to{stroke-dashoffset:-24}} @keyframes flick{from{opacity:.6}to{opacity:1}}
      @keyframes jig{to{transform:translateY(-1.3px)}} @keyframes rise{0%{transform:translateY(4px);opacity:0}35%{opacity:.75}100%{transform:translateY(-14px);opacity:0}}
      @keyframes tw{0%,100%{transform:scale(.2) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
      @keyframes fall{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translateY(196px) rotate(560deg);opacity:0}}
      @keyframes wave{from{transform:skewY(-5deg)}to{transform:skewY(5deg)}} @keyframes pop{50%{transform:scale(1.06)}}
      @keyframes br{50%{opacity:.35}} @keyframes bl{50%{opacity:.45}} @keyframes scan{to{top:110%}} @keyframes hz{to{background-position:28px 0}}
      @media (prefers-reduced-motion:reduce){*,.art *{animation:none!important}}
    </style><ha-card class="ph-${ph}">${I&&ck?'<span class="hz"></span>':''}
      <div class="main"><div class="art">${this._svg(ph)}</div>
        <div class="info"><div class="nm">${AFC_ESC(name)}</div><div class="big" id="big"></div><div class="lb" id="lb"></div>
          ${ck||ph==='ready'?`<div class="chip">${flame}${fan}${check}<span id="chip"></span></div>`:''}</div>
        <div class="tiles"><div class="t"><div class="k">${T.power}</div>${R?`<svg class="dial" viewBox="0 0 60 34"><path d="M6 31A24 24 0 0 1 54 31" fill="none" stroke="#d6c9a8" stroke-width="5"/><path d="M42 10.2A24 24 0 0 1 54 31" fill="none" stroke="#e76f51" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<path d="M30 31m${(-24*Math.cos(i*Math.PI/4)).toFixed(1)} ${(-24*Math.sin(i*Math.PI/4)).toFixed(1)}l${(5*Math.cos(i*Math.PI/4)).toFixed(1)} ${(5*Math.sin(i*Math.PI/4)).toFixed(1)}" stroke="#3d2b1f" stroke-width="1.2"/>`).join('')}<g id="nd"><path d="M30 31L30 11" stroke="#3d2b1f" stroke-width="2" stroke-linecap="round"/></g><circle cx="30" cy="31" r="3.2" fill="url(#cr2)"/><defs><radialGradient id="cr2"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8e939b"/></radialGradient></defs></svg>`:''}<div class="v"><span id="tw"></span><small>W</small></div>${R?'':`<div class="s">${T.now}</div>`}</div>
          <div class="t"><div class="k" id="t2k"></div><div class="v"><span id="t2"></span><small>kWh</small></div><div class="s" id="t2s"></div></div>
          ${c.energy?`<div class="t"><div class="k">${T.today}</div><div class="v"><span id="t3"></span><small>kWh</small></div><div class="s" id="t3s"></div></div>`:''}</div>
        <div class="steps">${[['standby',T.standby],['cooking',T.sCook],['ready',T.sReady]].map(([k,l])=>`<span class="${ph===k?'on':''}">${l}</span>`).join('')}</div>
      </div>
      ${R?'<div class="chr"></div>':''}
      ${c.switch?`<button class="b" id="bt" data-a="sw"><span id="btt"></span></button>`:''}
    </ha-card>`;_cm.forEach(n=>this.shadowRoot.appendChild(n));
    this._card=this.shadowRoot.querySelector('ha-card');
  }
}
if(!customElements.get('air-fryer-card')) customElements.define('air-fryer-card',AirFryerCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='air-fryer-card')) window.customCards.push({type:'air-fryer-card',name:'Air Fryer Card',description:'Animated air fryer card for a smart plug (watts, switch, energy) with styles: futuristic, industrial, sport, retro'});
console.info(`%c AIR-FRYER-CARD %c v${AFC_VERSION} `,'color:#1a0d00;background:#FF8A3D;font-weight:700','color:#FF8A3D;background:#1a0d00');
