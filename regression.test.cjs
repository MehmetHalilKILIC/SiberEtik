const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html','utf8');
const js = html.split('<script>')[1].split('</script>')[0];
new vm.Script(js);
const context = {URL};
const start = js.indexOf('const BRANDS=');
const end = js.indexOf('function highlight(', start);
assert.ok(start >= 0 && end > start);
vm.runInNewContext(js.match(/^const (?:fold|clamp)=.*$/gm).join('\n') + '\n' + js.slice(start,end),context);
const official = 'https://ziraatbank.com.tr';
const other = 'https://demo.example';
for (const sep of [' ', '\n', ',', ';']) {
  for (const pair of [[official,other],[other,official]]) {
    test(JSON.stringify(pair.join(sep)),()=>{
      const msg = 'Ziraat ' + pair.join(sep);
      const {urls,tf} = context.analyzeMessage(msg);
      assert.deepEqual(Array.from(urls,u=>msg.slice(u.s,u.e)),pair);
      assert.equal(tf.filter(f=>f.t==='Kurum adı ile bağlantı uyuşmuyor').length,1);
    });
  }
}
test('Resmî bağlantı metin riskini azaltmaz',()=>{
  const msg='Ziraat hemen şimdi';
  const before=context.analyzeMessage(msg).score;
  assert.ok(before>0);
  assert.equal(context.analyzeMessage(msg+' '+official).score,before);
});
test('Yoldaki virgül korunur',()=>{
  const raw=official+'/a,b';
  assert.equal(context.extractUrls(raw)[0].raw,raw);
});
test('Çevrimdışı politika kontrolü ağ çağrısı yapmaz',()=>{
  assert.doesNotMatch(html,/<script\b[^>]*\bsrc=|<link\b[^>]*\bhref=|\bfetch\s*\(/i);
  const policy=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  let click;
  const log={};
  const block=js.slice(js.indexOf('$("#leakTest")'),js.indexOf('/* =================== BAŞLAT'));
  vm.runInNewContext(block,{$:id=>id==='#leakTest'?{addEventListener:(_,fn)=>click=fn}:log,
    document:{querySelector:()=>({content:policy})}});
  click();
  assert.match(log.textContent,/connect-src 'none'/);
});