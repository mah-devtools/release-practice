import http from 'node:http';
const routes=new Map([['/',[200,'Public practice page']],['/api/private',[401,'Authentication required']],['/account',[302,'Redirect to sign-in']],['/sign-in',[200,'Synthetic sign-in page']],['/demo-regression',[200,'Synthetic incorrect status; no private data']]]);
const server=http.createServer((req,res)=>{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return;}const [status,body]=routes.get(req.url)||[404,'Not found'];res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store',...(status===302?{Location:'/sign-in'}:{})});res.end(req.method==='HEAD'?undefined:body);});
server.listen(8787,'127.0.0.1',()=>console.log('Local practice server: http://127.0.0.1:8787/ — Ctrl+C to stop'));
