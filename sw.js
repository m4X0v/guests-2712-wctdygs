const base=self.registration.scope
const prefix='door-20261227-'+base+'-'
const page="<!doctype html>\n<html lang=\"ru\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow,noarchive\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; worker-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'\">\n<title>Доступ закрыт</title>\n<style>\n*{box-sizing:border-box}\nbody{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 0% 5%,#f8cb9d,transparent 58%),radial-gradient(ellipse at 100% 80%,#a7c7f5,transparent 65%),#eeecea;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#131419}\nmain{width:min(90vw,390px);background:#ffffffda;box-shadow:0 12px 40px #1822370e;border:1px solid #fff;border-radius:28px;padding:34px 22px;text-align:center}\nsvg{width:36px;color:#2457a1}\nh1{font-size:26px;letter-spacing:-.04em;margin:12px 0 0}\n</style>\n</head>\n<body>\n<main><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><rect x=\"4\" y=\"10\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3M12 15v2\"/></svg><h1>Доступ закрыт</h1></main>\n<script>\ntry{history.replaceState(null,'',location.pathname)}catch{}\ntry{localStorage.removeItem('door:2026-12-27:v1:access')}catch{}\nif(location.pathname.startsWith('/guests-2712-wctdygs/')&&'serviceWorker' in navigator){\n navigator.serviceWorker.register('/guests-2712-wctdygs/sw.js',{scope:'/guests-2712-wctdygs/',updateViaCache:'none'}).catch(()=>{})\n}\n</script>\n</body></html>\n"
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 if(!base.endsWith('/guests-2712-wctdygs/'))return
 try{
  const targets=(await caches.keys()).filter(name=>name.startsWith(prefix))
  await Promise.allSettled(targets.map(name=>caches.delete(name)))
 }catch{}
 await self.clients.claim()
 const tabs=await self.clients.matchAll({type:'window'})
 for(const c of tabs)if(c.url.startsWith(base))c.navigate(base).catch(()=>{})
})()))
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||!event.request.url.startsWith(base))return
 event.respondWith(new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}}))
})
