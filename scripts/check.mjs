import {readFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const files=await readdir(root),headers=await readFile(path.join(root,'_headers'),'utf8');
let checked=0;
for(const file of files.filter(x=>x.endsWith('.html'))){
  const html=await readFile(path.join(root,file),'utf8');
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${file}: exactly one h1`);
  for(const field of ['og:title','og:description','og:url','og:image','og:image:alt','og:image:width','og:image:height'])assert.ok(html.includes(`property="${field}" content="`),`${file}: ${field}`);
  assert.ok(html.includes('https://obst.party/obstgartenwache'),`${file}: public canonical`);
  const data=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];assert.ok(data,`${file}: JSON-LD`);JSON.parse(data);
  const hash=createHash('sha256').update(data).digest('base64');assert.ok(headers.includes(`sha256-${hash}`),`${file}: CSP hash`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,`${file}: unique ids`);
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)){
    assert.ok(url==='/obstgartenwache'||url.startsWith('/obstgartenwache/'),`${file}: scoped reference ${url}`);const clean=url.slice('/obstgartenwache'.length).split('?')[0];const target=!clean||clean==='/'?'index.html':clean.slice(1);
    assert.ok(files.includes(target)||files.includes(target+'.html'),`${file}: local reference ${url}`);
  }
  for(const tag of html.matchAll(/<img\b[^>]*>/g))assert.ok(/\balt="[^"]+"/.test(tag[0]),`${file}: image alt`);
  checked++;
}
for(const file of files)assert.ok((await stat(path.join(root,file))).size<2*1024*1024,`${file}: individual asset budget`);
const runtime=await Promise.all(['game.js','engine.js','render.js','site.js','storage.js'].map(file=>readFile(path.join(root,file),'utf8')));
assert.ok(runtime.every(js=>!/(?:fetch\(|XMLHttpRequest|sendBeacon|WebSocket\()/.test(js)),'no game telemetry or external API');
assert.ok(headers.includes("connect-src 'self'"),'network policy');
const deployment=JSON.parse(await readFile(new URL('../wrangler.jsonc',import.meta.url),'utf8'));assert.equal(deployment.workers_dev,false,'no public workers.dev route');assert.equal(deployment.preview_urls,false,'no version preview URLs');
console.log(`Verified ${checked} HTML pages: local links, metadata, JSON-LD/CSP hashes, IDs, alt text, asset budgets and local-only runtime.`);
