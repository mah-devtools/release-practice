import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';

test('local synthetic fixture response contracts', async t=>{
  const p=spawn(process.execPath,['examples/smoke-fixture.mjs'],{stdio:['ignore','pipe','pipe']});
  const stopped=once(p,'exit');
  t.after(async()=>{p.kill();await stopped;});
  await Promise.race([once(p.stdout,'data'),stopped.then(()=>{throw Error('Fixture failed to start (port 8787 may be busy)');}),delay(4000,undefined,{ref:false}).then(()=>{throw Error('Fixture startup timeout');})]);
  for(const [path,status] of [['/',200],['/api/private',401],['/account',302],['/missing',404],['/demo-regression',200]]){
    const r=await fetch('http://127.0.0.1:8787'+path,{redirect:'manual',signal:AbortSignal.timeout(3000)});
    assert.equal(r.status,status,path);
    if(path==='/account')assert.equal(r.headers.get('location'),'/sign-in');
    await r.text();
  }
  const head=await fetch('http://127.0.0.1:8787/api/private',{method:'HEAD',signal:AbortSignal.timeout(3000)});
  assert.equal(head.status,401);assert.equal(await head.text(),'');
  const post=await fetch('http://127.0.0.1:8787/',{method:'POST',signal:AbortSignal.timeout(3000)});
  assert.equal(post.status,405);await post.text();
});
