import test from 'node:test'
import assert from 'node:assert/strict'
import {makeServer,compare} from './server.mjs'

test('a second stop saves ₹15',()=>{
  const plans=compare([1,1,1])
  assert.equal(plans[0].total,110)
  assert.equal(plans.find(p=>p.stops===1).total,125)
})
test('skip zero quantities and multiply packs',()=>assert.equal(compare([2,0,0])[0].total,60))
test('exclude incomplete offers',()=>assert.deepEqual(compare([1,1,1],[{name:'A',prices:[2,0,2]}]),[]))
test('history, validation, isolation, recheck and logout',async t=>{
  const server=makeServer()
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  t.after(()=>server.close())
  const base='http://127.0.0.1:'+server.address().port
  const call=(path,cookie='',data)=>fetch(base+path,{method:data?'POST':'GET',headers:{cookie,'content-type':'application/json'},body:JSON.stringify(data)})
  const login=async name=>(await call('/demo','',{name})).headers.get('set-cookie').split(';')[0]
  const a=await login('Mira'), b=await login('Dev')
  const history='/me/enquiries'
  assert.equal((await call(history)).status,401)
  for(const qty of [[0,0,0],[-1,1,1],[1.5,0,0]])assert.equal((await call('/enquiries',a,{qty})).status,400)
  const row=await (await call('/enquiries',a,{qty:[1,1,1]})).json()
  const path=history+'/'+row.id
  assert.equal((await call(path,a)).status,200)
  assert.equal((await call(path,b)).status,404)
  assert.equal((await call(path+'/recheck',b,{})).status,404)
  assert.equal((await call(path+'/recheck',a,{})).status,200)
  assert.deepEqual(await (await call(history,b)).json(),[])
  await call('/enquiries',a,{qty:[0,2,0]})
  assert.equal((await (await call(history,a)).json())[1].id,row.id)
  await call('/logout',a,{})
  assert.equal((await call(history,a)).status,401)
})
