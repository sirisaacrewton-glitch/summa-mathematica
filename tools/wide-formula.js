// 描画幅が 690px を超えるディスプレイ数式を探す（START.md 第 6 節「ディスプレイ数式の横幅」の確認用）。
// 使い方（サイトのルートで）:
//   python3 -m http.server 8765 &            # サイトを配信する
//   node tools/wide-formula.js <ページ一覧.txt> <出力.tsv>
// ページ一覧は 1 行に 1 ページ（サイトのルートからのパス）。出力はタブ区切りで「ページ、描画幅 px、欄の幅、数式の先頭 120 字」。
// 幅は .katex-display の中の .katex-html .base の外接幅（欄の幅ではなく数式そのものの幅）。playwright が要る。
const { chromium } = require('playwright');
const fs=require('fs');
(async()=>{
  const pages=fs.readFileSync(process.argv[2],'utf8').trim().split('\n');
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:900}});
  const out=[];
  const conc=6; let idx=0;
  async function worker(){
    const p=await ctx.newPage();
    while(idx<pages.length){
      const f=pages[idx++];
      try{
        await p.goto('http://localhost:'+(process.env.PORT||8765)+'/'+f,{waitUntil:'load',timeout:30000});
        await p.waitForFunction(()=>document.querySelectorAll('.katex').length>0||document.readyState==='complete',{timeout:15000}).catch(()=>{});
        await p.waitForTimeout(300);
        const r=await p.evaluate(()=>[...document.querySelectorAll('.katex-display')].map(d=>{const bs=[...d.querySelectorAll('.katex-html .base')];let L=1e9,R=-1e9;bs.forEach(b=>{const q=b.getBoundingClientRect();if(q.width>0){L=Math.min(L,q.left);R=Math.max(R,q.right);}});return {w:Math.round(R-L),c:d.clientWidth,t:(d.querySelector('annotation')||{}).textContent||''}}).filter(x=>x.w>690));
        r.forEach(x=>out.push(f+'\t'+x.w+'\t'+x.c+'\t'+x.t.replace(/\s+/g,' ').slice(0,120)));
      }catch(e){out.push(f+'\tERR\t'+e.message.slice(0,80));}
    }
    await p.close();
  }
  await Promise.all(Array.from({length:conc},worker));
  fs.writeFileSync(process.argv[3],out.join('\n')+'\n'); await b.close();
})();
