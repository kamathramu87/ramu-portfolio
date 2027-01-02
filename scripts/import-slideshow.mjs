// Turns the loadx click-through slideshow into the page behind the "Start the presentation" button.
// Usage: node scripts/import-slideshow.mjs <loadx-click-through.html>
// Keeps the slides. Replaces the rehearsal page around them (script list, script window) with a small
// control bar, and leaves the speaker's script out, because everything in public/ can be read by anyone.
import { readFileSync, writeFileSync } from 'node:fs';

let page = readFileSync(process.argv[2], 'utf8');

/** Replaces the text from `start` up to `end`, and stops if the slideshow no longer has it. */
function replace(start, end, text) {
  const from = page.indexOf(start);
  const to = end === '' ? from + start.length : page.indexOf(end, from + start.length);
  if (from < 0 || to < 0) throw new Error(`Not found in the slideshow: ${start}`);
  page = page.slice(0, from) + text + page.slice(to);
}

function editJson(id, edit) {
  const start = `<script type="application/json" id="${id}">`;
  const from = page.indexOf(start) + start.length;
  const to = page.indexOf('</script>', from);
  const data = JSON.parse(page.slice(from, to));
  edit(data);
  replace(start, '</script>', start + JSON.stringify(data).replaceAll('<', '\\u003c'));
}

// A line still needs some text to count as a click.
editJson('data', ({ T }) => T.forEach((scene) => scene.lines.forEach((line) => { line.text &&= '-'; })));
editJson('shots', (shots) => shots.forEach((shot) => { shot[3] = ''; }));

replace('<title>', '<meta name="viewport"', `<title>Data loading patterns using Spark – Ramu Kamath</title>
<meta name="description" content="A click-through presentation of loadx, an open source library for loading Delta tables with Spark.">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
`);
replace('kamathramu87.github.io/loadx', '', 'www.ramukamath.com/loadx');

replace('</style>', '', `
html,body{height:100%}
body{background:#fff;color-scheme:light;overflow:hidden;touch-action:manipulation}
main{max-width:none;height:100vh;height:100dvh;padding:0;display:flex;flex-direction:column}
#frame{flex:1;aspect-ratio:auto;border-radius:0;margin:0;width:100%}
#nav{position:fixed;right:20px;bottom:20px;display:flex;align-items:center;gap:4px;padding:6px;border-radius:30px;background:#16181d;color:#fff;transition:opacity .2s}
#nav button{min-width:44px;min-height:44px;padding:0 16px;border:0;border-radius:22px;background:none;font-size:16px;white-space:nowrap}
#nav button:hover{background:#3a3e48}
#nav #next{background:#ffc42e;color:#16181d}
#nav button:focus-visible{outline:3px solid #ffc42e;outline-offset:2px}
#pos{min-width:64px;font-size:15px}
#turn{display:none}
.idle+#nav:not(:hover,:has(:focus-visible)){opacity:0}
/* Touch screens: the bar stays, next to the slide instead of over it. */
@media (hover:none){
 #nav{order:2;position:static;opacity:1!important;border-radius:0;justify-content:center;padding:8px}
 #full{display:none}
}
@media (hover:none) and (orientation:portrait){
 #turn{display:block;order:1;margin:0;padding:0 24px 20px;text-align:center;color:#555b66}
}
@media (hover:none) and (orientation:landscape){
 main{flex-direction:row}#frame{width:auto}
 #nav{flex-direction:column}#nav button{padding:0 10px}
}
</style>`);

replace('<main>', '</main>', `<main>
<div id="frame"><div id="stage"><div id="scenes"></div></div></div>
<div id="nav"><button id="prev">Back</button><button id="next">Next</button><span id="pos" aria-live="polite"></span><button id="full">Full screen</button><button id="close">Close</button></div>
<p id="turn">Turn your phone sideways for bigger slides.</p>
`);

replace('const script=()=>', "const fit=", 'const script=()=>{};\n');
replace('const full=()=>', 'let idle;', `// On the website this page sits in a frame, and the website itself is what goes full screen.
const host=parent.document,framed=parent!==window;
const full=()=>host.fullscreenElement?host.exitFullscreen():host.documentElement.requestFullscreen?.()?.catch(()=>{});
const close=()=>framed?parent.postMessage('close-talk',location.origin):location.assign('/');
const showFull=()=>{$('full').hidden=!host.fullscreenEnabled||!!host.fullscreenElement};
host.addEventListener('fullscreenchange',showFull);showFull();
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key;
 if([' ','Enter'].includes(k)&&e.target.closest?.('button'))return;
 if([' ','Enter','ArrowRight','ArrowDown','PageDown'].includes(k)){e.preventDefault();go(n+1)}
 else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();go(n-1)}
 else if(k=='Home')go(0,1);else if(k=='End')go(steps.length-1,1);
 else if(k.toLowerCase()=='f')full();else if(k=='Escape')close()});
$('frame').onclick=()=>go(n+1);$('next').onclick=()=>go(n+1);$('prev').onclick=()=>go(n-1);$('full').onclick=full;$('close').onclick=close;
// After a mouse click on a button, the space bar should go on, not press that button again.
$('nav').addEventListener('click',e=>{if(e.detail)document.activeElement?.blur()});
let touch=null;
$('frame').addEventListener('touchstart',e=>{touch=e.touches.length==1?e.touches[0]:null},{passive:true});
$('frame').addEventListener('touchend',e=>{if(!touch)return;const x=e.changedTouches[0].clientX-touch.clientX;touch=null;if(Math.abs(x)>40){e.preventDefault();go(n+(x<0?1:-1))}});
`);
replace("$('frame').addEventListener('mousemove',wake)", '', "document.addEventListener('mousemove',wake)");

writeFileSync(new URL('../public/talks/loadx.html', import.meta.url), page);
