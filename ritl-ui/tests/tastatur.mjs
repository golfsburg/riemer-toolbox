// Rundlauf Tastatur-Muster (RITL-UI 1.10, Regel S-33): node ritl-ui/tests/tastatur.mjs [--shots]
// iPhone 13 (iOS-Verhalten simuliert: visualViewport schrumpft, Layout bleibt – ?sim=iphone), Pixel 7 (Android: Fenster schrumpft mit), Desktop.
import {playwright,starten} from '../../ritl-doc/tests/_server.mjs';
const {chromium,devices}=playwright();const SHOTS=process.argv.includes('--shots');
const srv=await starten();let fehler=0;
const ok=(profil,schritt,b,info='')=>{if(!b)fehler++;console.log(`${b?'✓':'✗'} [${profil}] ${schritt}${info?' – '+info:''}`)};
const warte=ms=>new Promise(r=>setTimeout(r,ms));
const KB=336;
async function lauf(profil,ctxOpt,art){
 const br=await chromium.launch();const ctx=await br.newContext(ctxOpt);const p=await ctx.newPage();
 const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(srv.basis+'/ritl-ui/test-tastatur.html'+(art==='ios'?'?sim=iphone':''));await p.waitForFunction(()=>window.TEST_BEREIT&&window.RITLUI&&RITLUI.tastatur);
 ok(profil,'RITL-UI 1.10 geladen, API RITLUI.tastatur()',await p.evaluate(()=>RITLUI.version==='1.10'&&RITLUI.tastatur()===0));
 // sichtbar = innerhalb des sichtbaren Bereichs (visualViewport bzw. simuliert) und nicht unter der Tastatur
 const lage=sel=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect(),vv=window.visualViewport;const unten=vv?vv.offsetTop+vv.height:innerHeight;
  return {top:Math.round(r.top),bottom:Math.round(r.bottom),unten:Math.round(unten),sichtbar:r.top>=-1&&r.bottom<=unten+1}},sel);
 const ev=[];await p.exposeFunction('meldeKb',h=>ev.push(h));await p.evaluate(()=>document.addEventListener('ritl:tastatur',e=>meldeKb(e.detail.hoehe)));
 const y0=await p.evaluate(()=>{scrollTo(0,300);return Math.round(scrollY)});
 // 1 „Speichern unter …“ – Dateiname
 await p.evaluate(()=>$('b-unter').click());await warte(150);
 if(art==='android')await p.setViewportSize({width:ctxOpt.viewport.width,height:ctxOpt.viewport.height-KB});
 await p.focus('#f-name');await warte(450);
 let l=await lage('#f-name'),d=await lage('#dlg-unter');
 if(art==='ios'){
  ok(profil,'Tastatur erkannt: --ritl-kb, html[data-ritl-kb], Ereignis',await p.evaluate(k=>RITLUI.tastatur()===k&&document.documentElement.hasAttribute('data-ritl-kb')&&getComputedStyle(document.documentElement).getPropertyValue('--ritl-kb').trim()===k+'px',KB)&&ev.includes(KB),`Ereignisse ${ev}`);
  ok(profil,'Speichern unter: Bottom-Sheet sitzt auf der Tastatur',Math.abs(d.bottom-d.unten)<=2&&d.top>=0,JSON.stringify(d));
 }else ok(profil,'keine Tastatur-Verschiebung nötig (Höhe 0)',await p.evaluate(()=>RITLUI.tastatur()===0&&!document.documentElement.hasAttribute('data-ritl-kb')));
 ok(profil,'Speichern unter: Dateiname über der Tastatur sichtbar',l.sichtbar,JSON.stringify(l));
 if(art==='ios'){ // Gegenprobe: ohne RITL-UI-Muster läge das Feld unter der Tastatur
  const g=await p.evaluate(()=>{const r=document.documentElement;r.removeAttribute('data-ritl-kb');const b=document.querySelector('#f-name').getBoundingClientRect().bottom;r.setAttribute('data-ritl-kb','');return Math.round(b)});
  ok(profil,'Gegenprobe ohne Muster: Feld wäre verdeckt',g>l.unten,`unten ${g} > ${l.unten}`);
 }
 if(SHOTS)await p.screenshot({path:`dist/tastatur-${profil}-speichern.png`}).catch(()=>{});
 ok(profil,'Seite dahinter steht (Overlay-Sperre)',(await p.evaluate(()=>Math.round(scrollY)))===y0);
 await p.evaluate(()=>{document.activeElement.blur();document.querySelector('#dlg-unter').close()});
 if(art==='android')await p.setViewportSize(ctxOpt.viewport);await warte(450);
 ok(profil,'Tastatur zu → Höhe 0, Merkmal weg',await p.evaluate(()=>RITLUI.tastatur()===0&&!document.documentElement.hasAttribute('data-ritl-kb')));
 // 2 Dialog mit vielen Feldern – letztes Feld
 await p.click('#b-lang');await warte(150);if(art==='android')await p.setViewportSize({width:ctxOpt.viewport.width,height:ctxOpt.viewport.height-KB});
 await p.focus('#lf8');await warte(500);l=await lage('#lf8');ok(profil,'Langer Dialog: letztes Feld sichtbar',l.sichtbar,JSON.stringify(l));
 await p.focus('#lf0');await warte(500);l=await lage('#lf0');ok(profil,'Langer Dialog: erstes Feld sichtbar (zurückgescrollt)',l.sichtbar,JSON.stringify(l));
 if(SHOTS)await p.screenshot({path:`dist/tastatur-${profil}-lang.png`}).catch(()=>{});
 await p.evaluate(()=>{document.activeElement.blur();document.querySelector('#dlg-lang').close()});if(art==='android')await p.setViewportSize(ctxOpt.viewport);await warte(450);
 // 3 eigenes Bottom-Sheet mit data-ritl-sheet
 await p.click('#b-sheet');await warte(100);if(art==='android')await p.setViewportSize({width:ctxOpt.viewport.width,height:ctxOpt.viewport.height-KB});
 await p.focus('#f-notiz');await warte(450);l=await lage('#f-notiz');const s=await lage('#sheet');
 ok(profil,'Eigenes Sheet (data-ritl-sheet): Notiz sichtbar'+(art==='ios'?', Sheet auf der Tastatur':''),l.sichtbar&&(art!=='ios'||Math.abs(s.bottom-s.unten)<=2),JSON.stringify({l,s}));
 if(SHOTS)await p.screenshot({path:`dist/tastatur-${profil}-sheet.png`}).catch(()=>{});
 await p.evaluate(()=>{document.activeElement.blur();document.querySelector('#sheet').hidden=true});if(art==='android')await p.setViewportSize(ctxOpt.viewport);await warte(450);
 // 3b Pinch-Zoom ohne Tastatur → keine Anhebung (Leitstand A-174)
 if(art==='ios'){await p.evaluate(()=>$('b-unter').click());await warte(100);await p.evaluate(()=>simZoom(2.2));await warte(200);
  const z=await p.evaluate(()=>({kb:RITLUI.tastatur(),attr:document.documentElement.hasAttribute('data-ritl-kb'),mb:getComputedStyle($('dlg-unter')).marginBottom}));
  ok(profil,'Pinch-Zoom ohne Tastatur: kein data-ritl-kb, Dialog unverändert',z.kb===0&&!z.attr&&z.mb==='0px',JSON.stringify(z));
  await p.evaluate(()=>{simZoom(1);$('dlg-unter').close()});await warte(150);
  // Feld schon sichtbar → kein Nachspringen beim vv-scroll
  await p.evaluate(()=>$('b-unter').click());await p.focus('#f-name');await warte(450);
  const st0=await p.evaluate(()=>{const d=document.querySelector('#dlg-unter .db');let n=0;d.addEventListener('scroll',()=>n++);window.__n=()=>n;visualViewport.dispatchEvent(new Event('scroll'));return 0});
  await warte(300);ok(profil,'Feld sichtbar: vv-scroll scrollt nicht nach',(await p.evaluate(()=>__n()))===0);
  await p.evaluate(()=>{document.activeElement.blur();$('dlg-unter').close()});await warte(450);}
 // 4 „⋯“-Sheet rückt mit (nur Handy)
 if(art==='ios'){await p.evaluate(k=>{RITLUI.mehr(true);simTastatur(k)},KB);await warte(500);const m=await lage('#ritl-more-sh>div');
  ok(profil,'„⋯“-Sheet rückt über die Tastatur',Math.abs(m.bottom-m.unten)<=2&&m.top>=0,JSON.stringify(m));await p.evaluate(()=>{simTastatur(0);RITLUI.mehr(false)});}
 ok(profil,'keine JS-Fehler',!err.length,err.join(' | '));
 await br.close();
}
try{
 await lauf('iPhone13',{...devices['iPhone 13']},'ios');
 await lauf('Pixel7',{...devices['Pixel 7']},'android');
 await lauf('Desktop',{viewport:{width:1280,height:800}},'desktop');
}finally{srv.stop()}
console.log(fehler?`\n✗ ${fehler} Fehler`:'\n✓ alle Prüfungen bestanden');process.exit(fehler?1:0);
