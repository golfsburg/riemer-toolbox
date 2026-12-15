// ritl-doc 1.1 · Playwright-Rundlauf ohne Lizenz (A-012): Neu → Daten → Speichern unter → Neu → Öffnen → Vergleich, Strg+S/O, Warnung,
// Zwischenspeicher (30 s bzw. beim Verlassen), beforeunload, Zuletzt geöffnet, Übernahme – mit und ohne File System Access, Hell/Dunkel, 1920/1280/390 px.
// Aufruf aus dem Repo-Stamm: node ritl-doc/tests/rundlauf.mjs [Ausgabeordner, Standard: Temp-Ordner]   (Dauer ca. 2 min, Ergebnis in <Ausgabe>/ergebnis.txt)
import {playwright,starten} from './_server.mjs';const {chromium}=playwright();const SRV=await starten();
import fs from 'fs';import os from 'os';
const URL0=SRV.basis+'/ritl-doc/test.html';
const OUT=process.argv[2]||os.tmpdir()+'/ritl-doc-rundlauf';fs.mkdirSync(OUT,{recursive:true});
const vGE=(v,m)=>{const a=String(v||'').split('.').map(Number),b=m.split('.').map(Number);for(let i=0;i<Math.max(a.length,b.length);i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)}return true};
const res=[];const ok=(m,s,c)=>{res.push(`${c?'✓':'✗'} [${m}] ${s}`);console.log(`${c?'✓':'✗'} [${m}] ${s}`)};
const b=await chromium.launch();
const MOCK=`window.showSaveFilePicker=async o=>{const d=await navigator.storage.getDirectory();window.__SAVED=o.suggestedName;return d.getFileHandle(o.suggestedName,{create:true})};
window.showOpenFilePicker=async()=>{const d=await navigator.storage.getDirectory();return [await d.getFileHandle(window.__SAVED||localStorage.getItem('__saved'))]};`;
const blobHash=async(page)=>page.evaluate(async()=>{const l=[];for(const f of T.dateien){const u=new Uint8Array(await f.blob.arrayBuffer());let h=0;for(const x of u)h=(h*31+x)>>>0;l.push(f.name+':'+u.length+':'+h)}return JSON.stringify({titel:T.titel,notiz:T.notiz,dateien:l})});
const NUR=process.env.RDOC_NUR||''; // z. B. RDOC_NUR=fehler – nur diesen Teil
for(const mode of (!NUR||/fs/.test(NUR)?['fs','nofs']:[])){
 const ctx=await b.newContext({viewport:{width:1280,height:860},acceptDownloads:true});
 if(mode==='fs')await ctx.addInitScript(MOCK);
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
 const url=URL0+(mode==='nofs'?'?nofs=1':'');
 await page.goto(url);await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 await page.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 ok(mode,'Startbildschirm ohne Projekt (Neues Projekt + Zuletzt geöffnet)',await page.evaluate(()=>document.getElementById('rdoc-start').open&&/Zuletzt geöffnet/.test(document.getElementById('rdoc-sb').textContent)));
 ok(mode,'FS API '+(mode==='fs'?'vorhanden':'fehlt'),await page.evaluate(()=>RITL_DOC.fs)===(mode==='fs'));
 ok(mode,'Header-Knöpfe Neu/Öffnen/Speichern/Speichern unter (RITL-UI ≥ 1.7)',await page.evaluate(()=>['neu','auf','spe','unt'].every(k=>document.querySelector('header .ritl-tool #ritl-doc-'+k)))&&vGE(await page.evaluate(()=>RITLUI.version),'1.7'));
 ok(mode,'ritl-bk ≥ 2.14 Modus dokument (Stufe settings)',await page.evaluate(()=>RITLBK.typ==='dokument'&&RITLBK.stand().stufe==='settings')&&vGE(await page.evaluate(()=>RITLBK.version),'2.14'));
 ok(mode,'kein „Backup einrichten“ über dem Startbildschirm',await page.evaluate(()=>new Promise(r=>setTimeout(()=>r(!document.getElementById('bksetup').open),1200))));
 await page.click('#rdoc-sb [data-a="neu"]');
 ok(mode,'Neu → Projekt offen',await page.evaluate(()=>RITL_DOC.offen&&!document.getElementById('rdoc-start').open&&!RITL_DOC.geaendert));
 await page.fill('#t-titel','Angebot Muster');await page.fill('#t-notiz','Zeile 1\nZeile 2 – äöü ß €');
 await page.setInputFiles('#t-file',[{name:'plan.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4 Testinhalt '+'x'.repeat(5000))},{name:'bild.png',mimeType:'image/png',buffer:Buffer.from(Array.from({length:3000},(_, i)=>i%256))}]);
 await page.waitForFunction(()=>T.dateien.length===2,null,{timeout:5000}).catch(()=>{}); // Testseite liest Dateien asynchron ein
 const vorher=await blobHash(page);
 ok(mode,'Daten → „•“ ungespeichert in Titel und Header',await page.evaluate(()=>RITL_DOC.geaendert&&document.title.startsWith('• ')&&/•/.test(document.getElementById('ritl-doc-name').textContent)));
 // Speichern unter
 let dl=null;
 if(mode==='fs'){await page.click('#ritl-doc-unt');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000});await page.evaluate(()=>localStorage.setItem('__saved',window.__SAVED))}
 else{await page.click('#ritl-doc-unt');await page.waitForSelector('#rdoc-frage[open] #rdoc-name');await page.fill('#rdoc-name','Angebot Muster');
  const [d]=await Promise.all([page.waitForEvent('download'),page.click('#rdoc-ff [data-k="ok"]')]);dl=OUT+'/'+d.suggestedFilename();await d.saveAs(dl)}
 const dname=await page.evaluate(()=>RITL_DOC.datei);
 ok(mode,`Speichern unter → „${dname}“ (Endung .test.ritl)`,dname==='Angebot Muster.test.ritl'&&await page.evaluate(()=>!RITL_DOC.geaendert&&RITL_DOC.name==='Angebot Muster'));
 if(dl){const buf=fs.readFileSync(dl);ok(mode,'Datei ist gzip (1f 8b)',buf[0]===0x1f&&buf[1]===0x8b)}
 else{const g=await page.evaluate(async()=>{const d=await navigator.storage.getDirectory();const f=await (await d.getFileHandle(window.__SAVED)).getFile();const u=new Uint8Array(await f.slice(0,2).arrayBuffer());const o=JSON.parse(await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text());return u[0]===0x1f&&u[1]===0x8b&&o.ritl.typ==='dokument'&&o.ritl.tool==='test-ritl'&&o.ritl.sha256.length===64&&o.dateien.length===2&&!!o.dateien[0].b64});ok(mode,'Datei: gzip-JSON, Kopf {tool,typ,sha256}, Dateien base64',g)}
 // Neu → leer
 await page.click('#ritl-doc-neu');
 ok(mode,'Neu → leeres Projekt ohne Warnung',await page.evaluate(()=>T.titel===''&&T.dateien.length===0&&!document.getElementById('rdoc-frage').open));
 // Öffnen
 if(mode==='fs')await page.click('#ritl-doc-auf');
 else{const [fc]=await Promise.all([page.waitForEvent('filechooser'),page.click('#ritl-doc-auf')]);await fc.setFiles(dl)}
 await page.waitForFunction(()=>RITL_DOC.name==='Angebot Muster',null,{timeout:5000}).catch(()=>{});
 const nachher=await blobHash(page);
 ok(mode,'Öffnen → Vergleich Daten + Dateien gleich',vorher===nachher);if(vorher!==nachher)console.log('  vorher:',vorher,'\n  nachher:',nachher);
 // Strg+S
 await page.fill('#t-titel','Angebot Muster 2');
 if(mode==='fs'){await page.keyboard.press('Control+s');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});ok(mode,'Strg+S überschreibt direkt (ohne Dialog)',await page.evaluate(()=>!RITL_DOC.geaendert&&!document.getElementById('rdoc-frage').open))}
 else{const [d]=await Promise.all([page.waitForEvent('download',{timeout:5000}),page.keyboard.press('Control+s')]);ok(mode,'Strg+S → erneuter Download „'+d.suggestedFilename()+'“',d.suggestedFilename()==='Angebot Muster.test.ritl');dl=OUT+'/v2-'+d.suggestedFilename();await d.saveAs(dl)}
 // Warnung
 await page.fill('#t-notiz','ungespeichert');
 await page.click('#ritl-doc-neu');await page.waitForSelector('#rdoc-frage[open]');
 ok(mode,'Warnung vor Neu bei ungespeicherten Änderungen (eigener Dialog)',await page.evaluate(()=>/nicht gespeichert/i.test(document.getElementById('rdoc-frage').textContent)));
 for(const [w,h,n] of [[1920,1080,'1920'],[1280,860,'1280'],[390,844,'390']]){await page.setViewportSize({width:w,height:h});await page.screenshot({path:`${OUT}/${mode}-warnung-${n}-hell.png`})}
 await page.setViewportSize({width:1280,height:860});
 await page.click('#rdoc-ff [data-k="abbr"]');
 ok(mode,'Abbrechen → Daten bleiben',await page.evaluate(()=>T.notiz==='ungespeichert'&&RITL_DOC.geaendert));
 await page.keyboard.press('Control+o');await page.waitForSelector('#rdoc-frage[open]');ok(mode,'Strg+O → Warnung vor Öffnen',true);await page.click('#rdoc-ff [data-k="abbr"]');
 // Screenshots hell/dunkel, 3 Breiten
 for(const th of ['hell','dunkel']){
  if(th==='dunkel')await page.click('#theme-btn');
  for(const [w,h,n] of [[1920,1080,'1920'],[1280,860,'1280'],[390,844,'390']]){await page.setViewportSize({width:w,height:h});await page.waitForTimeout(150);await page.screenshot({path:`${OUT}/${mode}-projekt-${n}-${th}.png`})}
  await page.setViewportSize({width:1280,height:860});
  await page.evaluate(()=>RITLBK.setup());await page.waitForSelector('#bksetup[open]');
  if(th==='hell')ok(mode,'Backup einrichten: nur Spalte settings + Hinweis „Speichern unter …“',await page.evaluate(()=>document.querySelectorAll('#bks-body .bkgh').length===1&&/Projekte speichern Sie als eigene Datei/.test(document.getElementById('bks-body').textContent)));
  for(const [w,h,n] of [[1280,860,'1280'],[390,844,'390']]){await page.setViewportSize({width:w,height:h});await page.screenshot({path:`${OUT}/${mode}-bksetup-${n}-${th}.png`})}
  await page.setViewportSize({width:1280,height:860});await page.click('#bks-later');
 }
 await page.click('#theme-btn');
 // Zwischenspeicher
 if(mode==='fs'){await page.waitForTimeout(31500)}  // 30-s-Takt
 else{/* pagehide beim Neuladen */}
 const zwVor=await blobHash(page);
 page.on('dialog',d=>d.accept().catch(()=>{}));
 await page.reload();await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 const da=await page.waitForSelector('#rdoc-frage[open]',{timeout:5000}).then(()=>true).catch(()=>false);
 const txt=da?await page.textContent('#rdoc-frage'):'';
 ok(mode,`Zwischenspeicher (${mode==='fs'?'30 s':'pagehide'}) → „Nicht gespeicherte Änderungen von … wiederherstellen?“`,da&&/wiederherstellen\?/.test(txt)&&/von heute/.test(txt));
 for(const [w,h,n] of [[1280,860,'1280'],[390,844,'390']]){await page.setViewportSize({width:w,height:h});await page.screenshot({path:`${OUT}/${mode}-zwischen-${n}-hell.png`})}
 await page.setViewportSize({width:1280,height:860});
 if(da)await page.click('#rdoc-ff [data-k="ok"]');
 await page.waitForTimeout(200);
 ok(mode,'Wiederherstellen → Stand inkl. Dateien gleich, weiter „•“',(await blobHash(page))===zwVor&&await page.evaluate(()=>RITL_DOC.geaendert&&RITL_DOC.name==='Angebot Muster'));
 // beforeunload
 let bu=false;page.removeAllListeners('dialog');page.on('dialog',d=>{if(d.type()==='beforeunload')bu=true;d.dismiss().catch(()=>{})});
 await page.close({runBeforeUnload:true});await new Promise(r=>setTimeout(r,800));
 ok(mode,'beforeunload-Warnung beim Schließen',bu);
 // Zuletzt geöffnet nach Verwerfen
 const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto(url);await p2.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 if(await p2.waitForSelector('#rdoc-frage[open]',{timeout:4000}).then(()=>true).catch(()=>false))await p2.click('#rdoc-ff [data-k="weg"]');
 await p2.waitForSelector('#rdoc-start[open]',{timeout:4000}).catch(()=>{});
 ok(mode,'Verwerfen → Startbildschirm mit „Zuletzt geöffnet“: Angebot Muster',await p2.evaluate(()=>!!document.querySelector('#rdoc-sb [data-d="Angebot Muster.test.ritl"]')));
 for(const th of ['hell','dunkel']){if(th==='dunkel')await p2.evaluate(()=>RITLUI.theme('dark'));for(const [w,h,n] of [[1920,1080,'1920'],[1280,860,'1280'],[390,844,'390']]){await p2.setViewportSize({width:w,height:h});await p2.waitForTimeout(120);await p2.screenshot({path:`${OUT}/${mode}-start-${n}-${th}.png`})}}
 await p2.evaluate(()=>RITLUI.theme('light'));await p2.setViewportSize({width:1280,height:860});
 if(mode==='fs'){await p2.click('#rdoc-sb [data-d="Angebot Muster.test.ritl"]');await p2.waitForFunction(()=>RITL_DOC.offen,null,{timeout:5000}).catch(()=>{});
  ok(mode,'Zuletzt geöffnet → Klick öffnet direkt über das gemerkte Handle',await p2.evaluate(()=>RITL_DOC.offen&&T.titel==='Angebot Muster 2'&&T.dateien.length===2))}
 else{const [fc]=await Promise.all([p2.waitForEvent('filechooser'),p2.click('#rdoc-sb [data-d="Angebot Muster.test.ritl"]')]);await fc.setFiles(dl);await p2.waitForFunction(()=>RITL_DOC.offen,null,{timeout:5000}).catch(()=>{});
  ok(mode,'Zuletzt geöffnet (ohne Handle) → Datei wählen → geöffnet',await p2.evaluate(()=>RITL_DOC.offen&&T.titel==='Angebot Muster 2'&&T.dateien.length===2))}
 const zl=await p2.evaluate(()=>RITL_DOC.zuletztExport());ok(mode,'zuletztExport ohne Handles (für ritl-bk)',zl.length>=1&&zl.every(x=>!('handle' in x)));
 // Übernahme
 await p2.evaluate(()=>{localStorage.setItem('riemer-test-alt',JSON.stringify({titel:'Altbestand',notiz:'aus Datenbank-Zeit'}));localStorage.removeItem('riemer-test-doc-uebernahme')});
 const p3=await ctx.newPage();await p2.close();p3.on('pageerror',e=>errs.push(e.message));await p3.goto(url);await p3.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 const ue=await p3.waitForSelector('#rdoc-frage[open]',{timeout:4000}).then(()=>p3.textContent('#rdoc-frage')).catch(()=>'');
 ok(mode,'Übernahme alter Daten angeboten („TEST – übernommen.test.ritl“)',/TEST – übernommen\.test\.ritl/.test(ue));
 await p3.screenshot({path:`${OUT}/${mode}-uebernahme-1280-hell.png`});
 if(mode==='fs'){await p3.click('#rdoc-ff [data-k="ok"]');await p3.waitForFunction(()=>!RITL_DOC.geaendert&&RITL_DOC.offen,null,{timeout:5000}).catch(()=>{});ok(mode,'Übernahme gespeichert als Datei',await p3.evaluate(()=>RITL_DOC.datei==='TEST – übernommen.test.ritl'&&T.titel==='Altbestand'))}
 else{await p3.click('#rdoc-ff [data-k="nie"]');ok(mode,'„Nicht übernehmen“ → nicht mehr fragen',await p3.evaluate(()=>localStorage.getItem('riemer-test-doc-uebernahme')==='nein'))}
 ok(mode,'keine JS-Fehler',errs.length===0);if(errs.length)console.log(errs);
 await ctx.close();
}
// ── Größen-Test (ritl-doc 1.1): Hinweis „Großes Projekt“, Zwischenspeicher seltener/ausgesetzt – künstliche Blobs, kleine Grenzen per URL ──
if(!NUR||NUR==='groesse'){const ctx=await b.newContext({viewport:{width:1280,height:860},acceptDownloads:true});await ctx.addInitScript(MOCK);
 const m='groesse',errs=[];const neuSeite=async q=>{const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept().catch(()=>{}));
  await pg.goto(URL0+q);await pg.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
  if(await pg.waitForSelector('#rdoc-frage[open] [data-k="weg"]',{timeout:1500}).then(()=>true).catch(()=>false))await pg.click('#rdoc-ff [data-k="weg"]');
  await pg.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
  await pg.click('#rdoc-sb [data-a="neu"]');return pg};
 const dazu=async(pg,mb)=>{await pg.fill('#t-mb',String(mb));await pg.click('#t-gross')};
 const hw=pg=>pg.evaluate(()=>{const e=document.getElementById('rdoc-hinweis');return e.hidden?'':e.textContent});
 let page=await neuSeite('');
 ok(m,'Version ≥ 1.3, Standardgrenzen 200 / 500 MB / 5 min',vGE(await page.evaluate(()=>RITL_DOC.version),'1.3')&&await page.evaluate(()=>{const g=RITL_DOC.groesse;return g.warnAbMB===200&&g.zwSeltenAbMB===500&&g.zwGrossMin===5}));
 await page.close();
 page=await neuSeite('?warnmb=2&zwmb=5&zwmin=0.02');
 ok(m,'Grenzen aus dem Adapter (warnAbMB 2 · zwSeltenAbMB 5 · zwGrossMin 0,02)',await page.evaluate(()=>{const g=RITL_DOC.groesse;return g.warnAbMB===2&&g.zwSeltenAbMB===5&&g.zwGrossMin===0.02}));
 await page.fill('#t-titel',"Groß & Klein's");await dazu(page,1);
 await page.click('#ritl-doc-unt');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});
 ok(m,'1 MB → gespeichert, kein Hinweis',await page.evaluate(()=>!RITL_DOC.geaendert)&&!await hw(page));
 await dazu(page,2);await page.keyboard.press('Control+s');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});
 let t=await hw(page);
 ok(m,'3 MB ≥ 2 MB → Hinweis „Großes Projekt“ mit Größe, Speichern trotzdem erledigt (nicht blockiert)',/Großes Projekt/.test(t)&&/3 MB/.test(t)&&/dauert länger/.test(t)&&/entfernen/.test(t)&&await page.evaluate(()=>!RITL_DOC.geaendert&&!document.getElementById('rdoc-frage').open));
 ok(m,'Projektname im Hinweis escaped',await page.evaluate(()=>{const h=document.getElementById('rdoc-hx').innerHTML;return /Groß &amp; Klein(&#39;|')s/.test(h)}));
 const g=await page.evaluate(async()=>{const d=await navigator.storage.getDirectory();const f=await (await d.getFileHandle(window.__SAVED)).getFile();const o=JSON.parse(await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text());return o.ritl.format===1&&o.dateien.length===2&&o.dateien.every(x=>x.b64&&x.size>0)&&/<&>/.test(o.dateien[0].name)});
 ok(m,'Dateiformat unverändert (format 1, base64, Namen roh)',g);
 for(const th of ['hell','dunkel']){if(th==='dunkel')await page.evaluate(()=>RITLUI.theme('dark'));for(const [w,h,n] of [[1280,860,'1280'],[390,844,'390']]){await page.setViewportSize({width:w,height:h});await page.waitForTimeout(120);await page.screenshot({path:`${OUT}/groesse-hinweis-${n}-${th}.png`})}}
 await page.evaluate(()=>RITLUI.theme('light'));await page.setViewportSize({width:1280,height:860});
 await page.click('#rdoc-hz');ok(m,'✕ schließt den Hinweis',!await hw(page));
 await page.fill('#t-notiz','x');await page.keyboard.press('Control+s');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});
 ok(m,'erneutes Speichern → kein zweiter Hinweis (einmal je Projekt)',!await hw(page));
 await dazu(page,3);const z0=await page.evaluate(async()=>{await RITL_DOC._zwischen();return RITL_DOC._state().zwZeit});t=await hw(page);
 ok(m,'6 MB ≥ 5 MB → Zwischenspeicher „selten“, Hinweis nennt Takt',await page.evaluate(()=>RITL_DOC.groesse.zwischenspeicher==='selten')&&/nur noch alle 0,02 Minuten/.test(t)&&z0>0);
 await page.screenshot({path:`${OUT}/groesse-selten-1280-hell.png`});
 const z1=await page.evaluate(async()=>{await RITL_DOC._zwischen();return RITL_DOC._state().zwZeit});
 await page.waitForTimeout(1400);const z2=await page.evaluate(async()=>{await RITL_DOC._zwischen();return RITL_DOC._state().zwZeit});
 ok(m,'Zwischenspeicher gedrosselt (sofort: nein · nach Takt: ja)',z1===z0&&z2>z0);
 await page.close();
 page=await neuSeite('?warnmb=2&zwmb=5&zwmin=0');await dazu(page,6);
 const za=await page.evaluate(async()=>{await RITL_DOC._zwischen();return RITL_DOC._state().zwZeit});t=await hw(page);
 ok(m,'zwGrossMin 0 → Zwischenspeicher ausgesetzt, Hinweis sagt es',za===0&&/ausgesetzt/.test(t)&&await page.evaluate(()=>RITL_DOC.groesse.zwischenspeicher==='aus'));
 await page.screenshot({path:`${OUT}/groesse-aus-1280-hell.png`});
 await page.reload();await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 const wd=await page.waitForSelector('#rdoc-frage[open]',{timeout:2500}).then(()=>page.textContent('#rdoc-frage')).catch(()=>'');
 ok(m,'ausgesetzt → auch beim Verlassen (pagehide) kein Zwischenspeicher',!/wiederherstellen\?/.test(wd));
 await page.close();
 page=await neuSeite('?warnmb=0');await dazu(page,3);await page.evaluate(()=>RITL_DOC._zwischen());
 ok(m,'warnAbMB 0 → kein Hinweis',!await hw(page));await page.close();
 // echte Größe mit Standardgrenzen: 210 MB → Hinweis beim Speichern
 page=await neuSeite('');await page.fill('#t-titel','Gross');await dazu(page,210);const t0=Date.now();
 await page.click('#ritl-doc-unt');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:120000}).catch(()=>{});const dt=((Date.now()-t0)/1000).toFixed(1);
 t=await hw(page);ok(m,`210 MB mit Standardgrenzen → gespeichert in ${dt} s, Hinweis „ca. 210 MB“`,await page.evaluate(()=>!RITL_DOC.geaendert)&&/210 MB/.test(t));
 await page.close();
 ok(m,'keine JS-Fehler',errs.length===0);if(errs.length)console.log(errs);
 await ctx.close()}
// ── ritl-doc 1.3 (A-180): Fehler aus dem Tool nie als unbehandelte Promise-Rejection; Fremdwerte mit "'<> escaped – hell und dunkel ──
if(!NUR||NUR==='fehler'){const m='fehler';const ctx=await b.newContext({viewport:{width:1280,height:860}});await ctx.addInitScript(MOCK);
 await ctx.addInitScript(()=>{window.__REJ=[];addEventListener('unhandledrejection',e=>window.__REJ.push(String(e.reason&&e.reason.message||e.reason)));
  if(localStorage.getItem('__ladenfehler'))window.T_LADENFEHLER=localStorage.getItem('__ladenfehler')});
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',c=>{if(c.type()==='error'&&!/Failed to load resource/.test(c.text()))errs.push('console: '+c.text())}); // Netzwerk (Logo/Fonts offline) zählt nicht
 await page.goto(URL0);await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);await page.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 await page.click('#rdoc-sb [data-a="neu"]');await page.fill('#t-titel','Projekt A');
 await page.click('#ritl-doc-unt');await page.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000});
 const toastTxt=()=>page.evaluate(()=>document.getElementById('rdoc-toast').textContent);
 // 1) Tool weist die Datei beim Öffnen ab (wie WALK360 bei neuerem Format)
 await page.evaluate(()=>{window.T_LADENFEHLER='Diese Projektdatei stammt aus einer neueren Version (Format 9).'});await page.fill('#t-titel','Projekt A geändert');
 await page.click('#ritl-doc-auf');await page.waitForSelector('#rdoc-frage[open]');await page.click('#rdoc-ff [data-k="nein"]');await page.waitForTimeout(600);
 ok(m,'Öffnen: laden verwirft → Meldung, keine unbehandelte Rejection, offenes Projekt bleibt',/neueren Version \(Format 9\)/.test(await toastTxt())&&await page.evaluate(()=>!window.__REJ.length&&RITL_DOC.offen&&T.titel==='Projekt A geändert'&&RITL_DOC.geaendert));
 // 2) Strg+O ebenso
 await page.evaluate(()=>{T.titel='x';document.dispatchEvent(new Event('test:change'))});await page.evaluate(()=>RITL_DOC.speichern());
 await page.keyboard.press('Control+o');await page.waitForTimeout(600);
 ok(m,'Strg+O: laden verwirft → keine unbehandelte Rejection',await page.evaluate(()=>!window.__REJ.length));
 // 3) leer() wirft (Neu im Header)
 await page.evaluate(()=>{window.T_LADENFEHLER='';window.T_LEERFEHLER='leer kaputt'});await page.click('#ritl-doc-neu');await page.waitForTimeout(400);
 ok(m,'Neu: leer() wirft → „Neues Projekt: leer kaputt“, keine Rejection, Rückgabe false',/Neues Projekt: leer kaputt/.test(await toastTxt())&&await page.evaluate(async()=>!window.__REJ.length&&(await RITL_DOC.neu())===false));
 await page.evaluate(()=>{window.T_LEERFEHLER=''});
 // 4) Wiederherstellen schlägt fehl → Meldung, Startbildschirm, Zwischenspeicher bleibt (nächster Start fragt erneut)
 await page.fill('#t-titel','Ungespeichert');await page.evaluate(()=>RITL_DOC._zwischen());await page.waitForTimeout(300);
 await page.evaluate(()=>localStorage.setItem('__ladenfehler','Format 9 – bitte aktualisieren'));
 page.removeAllListeners('dialog');page.on('dialog',d=>d.accept());await page.goto(URL0);await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 await page.waitForSelector('#rdoc-frage[open] [data-k="ok"]',{timeout:5000});await page.click('#rdoc-ff [data-k="ok"]');
 await page.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 ok(m,'Wiederherstellen verwirft → „Wiederherstellen: …“, Startbildschirm, keine Rejection',/Wiederherstellen: Format 9/.test(await toastTxt())&&await page.evaluate(()=>!window.__REJ.length&&document.getElementById('rdoc-start').open));
 await page.evaluate(()=>localStorage.removeItem('__ladenfehler'));await page.goto(URL0);await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 const wieder=await page.waitForSelector('#rdoc-frage[open] [data-k="ok"]',{timeout:5000}).then(()=>true).catch(()=>false);
 if(wieder){await page.click('#rdoc-ff [data-k="ok"]');await page.waitForTimeout(400)}
 ok(m,'Zwischenspeicher blieb erhalten → nächster Start stellt „Ungespeichert“ her',wieder&&await page.evaluate(()=>T.titel==='Ungespeichert'&&RITL_DOC.geaendert));
 // 5) Fremdwerte "'<> in Zuletzt geöffnet, Ordner-Vorgabe (ritl-bk-Lizenz) – nichts wird ausgeführt, Text bleibt lesbar
 const BOES=`A"B'C<img src=x onerror="window.__X=1">&D`;
 await page.evaluate(async b=>{await RITL_DOC.zuletztImport([{name:b,datei:b+'.test.ritl',ordner:'O'+b,zeit:new Date().toISOString()}]);
  localStorage.setItem('riemer-test-bklic',JSON.stringify({ordner:{name:b,link:"https://example.org/a?b='x'&c=\"y\"<z>"}}));localStorage.removeItem('riemer-test-doc-ordner-hinweis');RITL_DOC._state()},BOES);
 await page.evaluate(()=>{RITL_DOC.schliessen()});if(await page.waitForSelector('#rdoc-frage[open] [data-k="nein"]',{timeout:2000}).then(()=>true).catch(()=>false))await page.click('#rdoc-ff [data-k="nein"]');
 await page.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 const zl=await page.evaluate(()=>{const sb=document.getElementById('rdoc-sb');const b=sb.querySelector('.zo');return{img:sb.querySelectorAll('img').length,txt:b&&b.querySelector('b').textContent,d:b&&b.dataset.d,t:b&&b.title}});
 ok(m,'Zuletzt geöffnet: Name/Datei mit "\'<> nur als Text (kein img, Attribute intakt)',zl.img===0&&zl.txt===BOES&&zl.d===BOES+'.test.ritl'&&zl.t===BOES+'.test.ritl'&&await page.evaluate(()=>!window.__X));
 for(const th of ['hell','dunkel']){await page.evaluate(t=>RITLUI.theme(t==='dunkel'?'dark':'light'),th);await page.waitForTimeout(150);await page.screenshot({path:`${OUT}/fehler-zuletzt-${th}.png`})}
 await page.evaluate(()=>RITLUI.theme('light'));
 await page.click('#rdoc-sb [data-a="neu"]');await page.fill('#t-titel','Y');
 await page.click('#ritl-doc-unt');const tip=await page.waitForSelector('#rdoc-frage[open] .tip',{timeout:3000}).then(()=>true).catch(()=>false);
 const ov=tip?await page.evaluate(()=>{const t=document.querySelector('#rdoc-fb .tip'),a=t.querySelector('a');return{img:t.querySelectorAll('img').length,href:a&&a.getAttribute('href'),name:t.querySelector('b')&&t.querySelector('b').textContent}}):{};
 ok(m,'Ordner der Firma: Name und https-Link mit "\'<> escaped, Link unverändert',tip&&ov.img===0&&ov.href==="https://example.org/a?b='x'&c=\"y\"<z>"&&ov.name==='„'+BOES+'“'&&await page.evaluate(()=>!window.__X));
 for(const th of ['hell','dunkel']){await page.evaluate(t=>RITLUI.theme(t==='dunkel'?'dark':'light'),th);await page.waitForTimeout(150);await page.screenshot({path:`${OUT}/fehler-ordner-${th}.png`})}
 await page.evaluate(()=>RITLUI.theme('light'));if(tip)await page.click('#rdoc-ff [data-k="abbr"]');
 await page.evaluate(()=>{localStorage.setItem('riemer-test-bklic',JSON.stringify({ordner:{name:'X',link:'javascript:window.__X=1'}}));localStorage.removeItem('riemer-test-doc-ordner-hinweis')});
 await page.click('#ritl-doc-unt');await page.waitForTimeout(400);
 ok(m,'Ordner-Vorgabe mit javascript:-Link wird ignoriert (kein Hinweis, kein Link)',await page.evaluate(()=>!document.querySelector('#rdoc-fb .tip a[href^="javascript"]')&&!window.__X));
 ok(m,'keine Seitenfehler/Konsolenfehler, keine unbehandelte Rejection',!errs.length&&await page.evaluate(()=>!window.__REJ.length));if(errs.length)console.log(errs);
 await ctx.close()}
// ── ritl-doc 1.4/1.4.1 (A-198): Esc im Startbildschirm löscht nie einen vorhandenen Stand; Neu/Öffnen fragen nach ──
if(!NUR||NUR==='esc'){const m='esc';
 const seite=async(q)=>{q=q.replace(/^&/,'?');const ctx=await b.newContext({viewport:{width:1280,height:860}});await ctx.addInitScript(MOCK);
  await ctx.addInitScript(()=>{window.__REJ=[];addEventListener('unhandledrejection',e=>window.__REJ.push(String(e.reason&&e.reason.message||e.reason)))});
  const page=await ctx.newPage();page.__errs=[];page.on('pageerror',e=>page.__errs.push(e.message));
  await page.goto(URL0+q);await page.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);await page.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
  page.__ctx=ctx;return page};
 const zu=async p=>{const e=p.__errs.length||await p.evaluate(()=>window.__REJ.length);await p.__ctx.close();return !e};
 const st=p=>p.evaluate(()=>({titel:T.titel,notiz:T.notiz,offen:RITL_DOC.offen,geaendert:RITL_DOC.geaendert,name:RITL_DOC.name,start:document.getElementById('rdoc-start').open,frage:document.getElementById('rdoc-frage').open,datei:RITL_DOC.datei}));
 let p,s,fehlerfrei=true;
 // 1) Stand im Tool → Startbildschirm zeigt Hinweis + Knopf → Esc → Stand bleibt, als ungespeichertes Projekt offen
 p=await seite('?stand=Wichtig&ohneistleer=1');
 ok(m,'Startbildschirm mit Stand: Hinweis „Mit diesem Stand weiterarbeiten“',await p.evaluate(()=>!!document.querySelector('#rdoc-sb [data-a="weiter"]')));
 for(const [w,h,n] of [[1280,860,'1280'],[390,844,'390']])for(const th of ['hell','dunkel']){await p.setViewportSize({width:w,height:h});await p.evaluate(t=>RITLUI.theme(t==='dunkel'?'dark':'light'),th);await p.waitForTimeout(150);await p.screenshot({path:`${OUT}/esc-start-stand-${n}-${th}.png`})}
 await p.evaluate(()=>RITLUI.theme('light'));await p.setViewportSize({width:1280,height:860});
 await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'Esc mit Stand → Stand bleibt, Projekt offen, „•“ ungespeichert, keine Rückfrage',s.titel==='Wichtig'&&s.notiz==='Stand aus dem Tool'&&s.offen&&s.geaendert&&!s.start&&!s.frage);
 await p.evaluate(()=>RITL_DOC._zwischen());await p.waitForTimeout(300);
 ok(m,'… Zwischenspeicher sichert den übernommenen Stand',await p.evaluate(async()=>{const r=indexedDB.open('ritl-doc',1);const d=await new Promise(o=>r.onsuccess=()=>o(r.result));return new Promise(o=>{const q=d.transaction('kv').objectStore('kv').getAll();q.onsuccess=()=>o(q.result.some(x=>x&&x.daten&&x.daten.titel==='Wichtig'))})}));
 fehlerfrei=await zu(p)&&fehlerfrei;
 // 2) Knopf „Mit diesem Stand weiterarbeiten“
 p=await seite('?stand=Wichtig&ohneistleer=1');await p.click('#rdoc-sb [data-a="weiter"]');await p.waitForTimeout(300);s=await st(p);
 ok(m,'Knopf „Mit diesem Stand weiterarbeiten“ → Stand bleibt, Projekt offen',s.titel==='Wichtig'&&s.offen&&s.geaendert&&!s.start);fehlerfrei=await zu(p)&&fehlerfrei;
 // 3) Neues Projekt mit Stand → Rückfrage; Esc/Abbrechen → nichts passiert; Verwerfen → leer
 p=await seite('?stand=Wichtig&ohneistleer=1');await p.click('#rdoc-sb [data-a="neu"]');await p.waitForSelector('#rdoc-frage[open]',{timeout:3000}).catch(()=>{});s=await st(p);
 ok(m,'Neues Projekt mit Stand → Rückfrage „Nicht gespeicherter Stand“',s.frage&&await p.evaluate(()=>/Nicht gespeicherter Stand/.test(document.getElementById('rdoc-frage').textContent)));
 for(const th of ['hell','dunkel']){await p.evaluate(t=>RITLUI.theme(t==='dunkel'?'dark':'light'),th);await p.waitForTimeout(150);await p.screenshot({path:`${OUT}/esc-frage-stand-${th}.png`})}
 await p.evaluate(()=>RITLUI.theme('light'));
 await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'… Esc in der Rückfrage → Stand bleibt, Startbildschirm bleibt offen',s.titel==='Wichtig'&&!s.offen&&s.start&&!s.frage);
 await p.click('#rdoc-sb [data-a="neu"]');await p.waitForSelector('#rdoc-frage[open]');await p.click('#rdoc-ff [data-k="abbr"]');await p.waitForTimeout(300);s=await st(p);
 ok(m,'… Abbrechen → Stand bleibt',s.titel==='Wichtig'&&!s.offen&&s.start);
 await p.click('#rdoc-sb [data-a="neu"]');await p.waitForSelector('#rdoc-frage[open]');await p.click('#rdoc-ff [data-k="nein"]');await p.waitForTimeout(300);s=await st(p);
 ok(m,'… Verwerfen → neues leeres Projekt',s.titel===''&&s.notiz===''&&s.offen&&!s.geaendert&&!s.start);fehlerfrei=await zu(p)&&fehlerfrei;
 // 4) Neues Projekt mit Stand → Speichern → Datei mit dem Stand, danach neues leeres Projekt
 p=await seite('?stand=Wichtig&ohneistleer=1');await p.click('#rdoc-sb [data-a="neu"]');await p.waitForSelector('#rdoc-frage[open]');await p.click('#rdoc-ff [data-k="ja"]');
 await p.waitForFunction(()=>RITL_DOC.zuletzt.length>0&&T.titel==='',null,{timeout:5000}).catch(()=>{});s=await st(p);
 const inh=await p.evaluate(async()=>{const d=await navigator.storage.getDirectory();const f=await (await d.getFileHandle(window.__SAVED)).getFile();const o=JSON.parse(await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text());return o.daten.titel});
 ok(m,'… Speichern → „Wichtig.test.ritl“ enthält den Stand, danach neues leeres Projekt',inh==='Wichtig'&&s.titel===''&&s.offen&&!s.geaendert);fehlerfrei=await zu(p)&&fehlerfrei;
 // 5) Öffnen mit Stand → Rückfrage
 p=await seite('?stand=Wichtig&ohneistleer=1');await p.click('#rdoc-sb [data-a="auf"]');await p.waitForSelector('#rdoc-frage[open]',{timeout:3000}).catch(()=>{});s=await st(p);
 ok(m,'Öffnen mit Stand → Rückfrage, Abbrechen lässt den Stand',s.frage&&(await p.click('#rdoc-ff [data-k="abbr"]'),await p.waitForTimeout(300),(await st(p)).titel==='Wichtig'));fehlerfrei=await zu(p)&&fehlerfrei;
 // 6) Strg+S im Startbildschirm mit Stand → speichert den Stand (vorher: erst geleert, dann leeres Projekt gespeichert)
 p=await seite('?stand=Wichtig&ohneistleer=1');await p.keyboard.press('Control+s');await p.waitForFunction(()=>RITL_DOC.offen&&!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});s=await st(p);
 ok(m,'Strg+S im Startbildschirm mit Stand → Stand gespeichert, nicht geleert',s.titel==='Wichtig'&&s.offen&&!s.geaendert&&s.datei==='Wichtig.test.ritl');fehlerfrei=await zu(p)&&fehlerfrei;
 // 7) ohne Stand: Esc und Neu wie bisher (neues leeres Projekt, keine Rückfrage)
 p=await seite('');ok(m,'Startbildschirm ohne Stand (istLeer): kein Hinweis',await p.evaluate(()=>!document.querySelector('#rdoc-sb [data-a="weiter"]')));
 await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'Esc ohne Stand → neues leeres Projekt ohne Rückfrage, nicht „ungespeichert“',s.offen&&!s.geaendert&&!s.frage&&!s.start&&s.titel==='');fehlerfrei=await zu(p)&&fehlerfrei;
 p=await seite('');await p.click('#rdoc-sb [data-a="neu"]');await p.waitForTimeout(300);s=await st(p);
 ok(m,'Neues Projekt ohne Stand (istLeer) → ohne Rückfrage',s.offen&&!s.frage&&!s.start);fehlerfrei=await zu(p)&&fehlerfrei;
 // 8) Adapter mit istLeer(): Stand → Esc behält ihn; leer → Esc ruft leer() (neues Projekt)
 p=await seite('?stand=Wichtig');await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'istLeer(): Esc mit Stand → Stand bleibt',s.titel==='Wichtig'&&s.offen&&s.geaendert);fehlerfrei=await zu(p)&&fehlerfrei;
 p=await seite('');await p.evaluate(()=>{window.__LEER=0;const l=RITL_DOC_ADAPTER.leer;RITL_DOC_ADAPTER.leer=()=>{window.__LEER++;return l()}});
 await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'istLeer(): Esc ohne Stand → neues leeres Projekt (leer() aufgerufen)',s.offen&&!s.geaendert&&await p.evaluate(()=>window.__LEER===1));fehlerfrei=await zu(p)&&fehlerfrei;
 // 9) Rest-Stand nach Schließen gilt als leer (Vergleich mit dem Stand nach leer()) – nur Einstellungen-Text o. Ä. löst keine Rückfrage aus
 const neuOhneFrage=async pg=>{await pg.click('#rdoc-sb [data-a="neu"]');if(await pg.waitForSelector('#rdoc-frage[open] [data-k="nein"]',{timeout:1500}).then(()=>true).catch(()=>false))await pg.click('#rdoc-ff [data-k="nein"]');await pg.waitForTimeout(200)};
 p=await seite('?ohneistleer=1');await neuOhneFrage(p);await p.fill('#t-titel','A');await p.evaluate(()=>RITL_DOC.speichern());await p.waitForFunction(()=>!RITL_DOC.geaendert,null,{timeout:5000}).catch(()=>{});
 await p.evaluate(()=>RITL_DOC.schliessen());await p.waitForSelector('#rdoc-start[open]',{timeout:3000}).catch(()=>{});await p.click('#rdoc-sb [data-a="neu"]');await p.waitForTimeout(300);s=await st(p);
 ok(m,'nach Schließen → Neues Projekt ohne Rückfrage',s.offen&&!s.frage);fehlerfrei=await zu(p)&&fehlerfrei;
 // ── 1.4.1 (Abnahme A-198): M2 leeres Tool → leer() wird aufgerufen · M1 Kennung/Zeitstempel zählen nicht · M3 Einstellungen zählen als Stand ──
 const zaehlen=pg=>pg.evaluate(()=>{window.__LEER=0;const l=RITL_DOC_ADAPTER.leer;RITL_DOC_ADAPTER.leer=()=>{window.__LEER++;return l()}});
 p=await seite('?ohneistleer=1');await neuOhneFrage(p);await p.evaluate(()=>RITL_DOC.schliessen());await p.waitForSelector('#rdoc-start[open]',{timeout:3000}).catch(()=>{});await zaehlen(p);await p.keyboard.press('Escape');await p.waitForTimeout(400);s=await st(p);
 ok(m,'M2: Esc ohne Stand (ohne istLeer) → leer() aufgerufen, Standardwerte gesetzt',s.offen&&!s.geaendert&&await p.evaluate(()=>window.__LEER===1&&T.ansicht==='standard'));
 await p.evaluate(()=>RITL_DOC.schliessen());await p.waitForTimeout(300);
 await p.evaluate(()=>{window.__LEER=0});await p.evaluate(()=>RITL_DOC.speichern());await p.waitForTimeout(600);
 ok(m,'M2: Speichern ohne Projekt bei leerem Tool → leer() aufgerufen',await p.evaluate(()=>window.__LEER===1&&RITL_DOC.offen));
 const ctx41=p.__ctx;
 // gleicher Browser (Leer-Stand gemerkt), neue Kennung/Zeitstempel → gilt weiter als leer
 const p2=await ctx41.newPage();p2.__errs=[];p2.on('pageerror',e=>p2.__errs.push(e.message));
 await p2.goto(URL0+'?ohneistleer=1');await p2.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 if(await p2.waitForSelector('#rdoc-frage[open] [data-k="weg"]',{timeout:2500}).then(()=>true).catch(()=>false))await p2.click('#rdoc-ff [data-k="weg"]');
 await p2.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 ok(m,'M1: neue Zufalls-Kennung + Zeitstempel → kein Hinweis „Stand“, Neu ohne Rückfrage',await p2.evaluate(()=>!document.querySelector('#rdoc-sb [data-a="weiter"]'))&&(await p2.click('#rdoc-sb [data-a="neu"]'),await p2.waitForTimeout(300),!(await st(p2)).frage));
 fehlerfrei=!p2.__errs.length&&fehlerfrei;await p2.close();
 // M3: Stand nur in den Einstellungen (gleicher Browser, Vergleich mit dem gemerkten Leer-Stand)
 const p3=await ctx41.newPage();p3.__errs=[];p3.on('pageerror',e=>p3.__errs.push(e.message));
 await p3.goto(URL0+'?einst=kompakt&ohneistleer=1');await p3.waitForFunction(()=>window.TEST_BEREIT&&window.RITL_DOC);
 if(await p3.waitForSelector('#rdoc-frage[open] [data-k="weg"]',{timeout:2500}).then(()=>true).catch(()=>false))await p3.click('#rdoc-ff [data-k="weg"]');
 await p3.waitForSelector('#rdoc-start[open]',{timeout:5000}).catch(()=>{});
 ok(m,'M3: Stand nur in Einstellungen → Hinweis im Startbildschirm',await p3.evaluate(()=>!!document.querySelector('#rdoc-sb [data-a="weiter"]')));
 await p3.click('#rdoc-sb [data-a="neu"]');await p3.waitForSelector('#rdoc-frage[open]',{timeout:3000}).catch(()=>{});
 ok(m,'M3: … Neu fragt nach, Abbrechen lässt die Einstellung',(await st(p3)).frage&&(await p3.click('#rdoc-ff [data-k="abbr"]'),await p3.waitForTimeout(300),await p3.evaluate(()=>T.ansicht==='kompakt')));
 await p3.keyboard.press('Escape');await p3.waitForTimeout(400);
 ok(m,'M3: … Esc behält die Einstellung',await p3.evaluate(()=>T.ansicht==='kompakt'&&RITL_DOC.offen&&RITL_DOC.geaendert));
 fehlerfrei=!p3.__errs.length&&fehlerfrei;fehlerfrei=await zu(p)&&fehlerfrei;
 p=await seite('?einst=kompakt');await p.click('#rdoc-sb [data-a="neu"]');await p.waitForSelector('#rdoc-frage[open]',{timeout:3000}).catch(()=>{});
 ok(m,'M3: istLeer() mit Einstellung → Neu fragt nach',(await st(p)).frage);fehlerfrei=await zu(p)&&fehlerfrei;
 // ── 1.4.2 (Nachprüfung A-198): Notnagel ohne istLeer() fail-safe ──
 const notnagel=async(q,titel,erwartLeer)=>{p=await seite(q+(q?'&':'?')+'ohneistleer=1');const l=await p.evaluate(()=>RITL_DOC._standLeer());const w=await p.evaluate(()=>!!document.querySelector('#rdoc-sb [data-a="weiter"]'));
  await p.keyboard.press('Escape');await p.waitForTimeout(400);const z=await p.evaluate(()=>({b:T.betrag,a:T.aktiv,d:JSON.stringify(T.datum),g:RITL_DOC.geaendert}));
  ok(m,titel,erwartLeer?(l&&!w&&!z.g):(!l&&w&&z.g));fehlerfrei=await zu(p)&&fehlerfrei;return z};
 await notnagel('?ohneeinst=1','Notnagel: eindeutig leer (nur Kennung/Zeitstempel als Text) → leer, Esc ohne Rückfrage',true);
 let z=await notnagel('?ohneeinst=1&zahl=5','Notnagel: nur Zahl {betrag:5} → nicht leer, Esc behält sie',false);ok(m,'… betrag bleibt 5',z.b===5);
 z=await notnagel('?ohneeinst=1&aktiv=1','Notnagel: nur {aktiv:true} → nicht leer, Esc behält es',false);ok(m,'… aktiv bleibt true',z.a===true);
 z=await notnagel('?ohneeinst=1&datumobj=1','Notnagel: Objekt unter Schlüssel „datum“ → nicht leer (nur Text-Werte dort sind Nebensache)',false);ok(m,'… datum bleibt erhalten',/Mo/.test(z.d));
 await notnagel('','Notnagel ohne gemerkten Leer-Stand, Einstellungen mit Text → nicht eindeutig leer → gilt als Stand (lieber fragen)',false);
 ok(m,'keine Seitenfehler, keine unbehandelte Rejection',fehlerfrei)}
await b.close();SRV.stop();
fs.writeFileSync(OUT+'/ergebnis.txt',res.join('\n'));process.exitCode=res.some(x=>x.startsWith('✗'))?1:0;
