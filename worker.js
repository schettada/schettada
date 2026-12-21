export default {fetch(req){
const u=new URL(req.url);
if(u.hostname==="www.schettada.com"||u.protocol==="http:"||u.pathname==="/index.html"){u.host="schettada.com";u.protocol="https:";if(u.pathname==="/index.html")u.pathname="/";return Response.redirect(u.href,301)}
if(u.pathname==="/favicon.ico")return Response.redirect(new URL("/favicon.svg",u).href,301);
const p=u.pathname==="/"?"/index.html":u.pathname;
if(!["GET","HEAD"].includes(req.method))return new Response(null,{status:405,headers:{Allow:"GET, HEAD"}});
if(!Object.hasOwn(files,p))return new Response("Not found",{status:404});
const type={svg:"image/svg+xml",html:"text/html",js:"application/javascript",xml:"application/xml",txt:"text/plain"}[p.split(".").pop()];
return new Response(req.method==="HEAD"?null:files[p],{headers:{"Content-Type":type+"; charset=utf-8","Cache-Control":"public, max-age=120","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","X-Site-Version":"schettada-git"}})
}}
