import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

// Fictional quotes in whole rupees. Zero means unavailable.
const shops = [
  {name:'Fern', prices:[30,50,0]},
  {name:'Lake', prices:[0,0,30]},
  {name:'Orchid', prices:[35,55,35]}
]
export function compare(qty, offers=shops) {
  const plans=[]
  for(let i=0;i<offers.length;i++){
    for(let j=i;j<offers.length;j++){
      const lines=[]
      let total=0
      for(let k=0;k<qty.length;k++){
        if(!qty[k]) continue
        const best=[offers[i],offers[j]].filter(s=>s.prices[k]>0)
          .sort((a,b)=>a.prices[k]-b.prices[k])[0]
        if(!best) break
        const cost=qty[k]*best.prices[k]
        lines.push({shop:best.name,item:'ABC'[k],cost})
        total+=cost
      }
      if(!lines.length || lines.length!==qty.filter(Boolean).length) continue
      const stops=new Set(lines.map(l=>l.shop)).size
      if(i!==j && stops===1) continue
      plans.push({lines,total,stops})
    }
  }
  return plans.sort((a,b)=>a.total-b.total || a.stops-b.stops)
}

export function makeServer(){
  const sessions=new Map()
  const histories={Mira:[],Dev:[]}
  return createServer(async(req,res)=>{
    const send=(status,data)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(data))
    if(req.method==='GET' && req.url==='/') return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(readFileSync(new URL('index.html',import.meta.url)))
    const token=req.headers.cookie?.match(/(?:^|; *)sid=([^;]+)/)?.[1]
    if(req.method==='POST'){
      if(req.headers['content-type']!=='application/json') return send(415,{})
      let body=''
      for await(const part of req){body+=part;if(body.length>1024)return send(413,{})}
      let data
      try{data=JSON.parse(body)}catch{return send(400,{})}
      if(req.url==='/demo'){
        sessions.delete(token)
        if(!Object.hasOwn(histories,data?.name??'')) return send(400,{})
        const id=randomUUID()
        sessions.set(id,data.name)
        res.setHeader('Set-Cookie','sid='+id+'; HttpOnly; SameSite=Strict; Path=/')
        return send(200,{})
      }
      if(req.url==='/logout'){sessions.delete(token);return send(200,{})}
      req.data=data
    }
    const rows=histories[sessions.get(token)]
    if(!rows)return send(401,{})
    const path=req.url.split('?')[0]
    if(path==='/me/enquiries' && req.method==='GET')return send(200,rows)
    if(path==='/enquiries' && req.method==='POST'){
      const qty=req.data?.qty
      if(!Array.isArray(qty)||qty.length!==3||!qty.some(Boolean)||!qty.every(n=>Number.isInteger(n)&&n>=0&&n<=9))return send(400,{})
      const row={id:randomUUID(),qty,time:Date.now(),plans:compare(qty)}
      rows.unshift(row)
      return send(201,row)
    }
    const match=path.match(/^\/me\/enquiries\/([a-f0-9-]+)(\/recheck)?$/)
    const row=rows.find(r=>r.id===match?.[1])
    if(!row)return send(404,{})
    if(req.method==='GET'&&!match[2])return send(200,row)
    if(req.method==='POST'&&match[2]){
      row.plans=compare(row.qty)
      row.time=Date.now()
      return send(200,row)
    }
    send(405,{})
  })
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  makeServer().listen(8788,'127.0.0.1',()=>console.log('http://127.0.0.1:8788'))
}
