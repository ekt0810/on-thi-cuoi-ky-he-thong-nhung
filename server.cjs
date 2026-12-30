// Local classroom asset server with byte ranges for video seeking.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const port = Number(process.env.MACHHOC_PORT || 8178);
const mime = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".mp4":"video/mp4",".jpg":"image/jpeg",".pdf":"application/pdf",".vtt":"text/vtt; charset=utf-8",".srt":"text/plain; charset=utf-8",".ttf":"font/ttf",".zip":"application/zip",".txt":"text/plain; charset=utf-8"};
http.createServer((req,res)=>{
  if(!["GET","HEAD"].includes(req.method)){res.writeHead(405,{Allow:"GET, HEAD"}).end();return;}
  let url;
  try{url=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);}catch{res.writeHead(400).end();return;}
  if(url==="/")url="/index.html";
  if(!/^\/(?:index\.html|output\/pdf\/On-thi-He-dieu-hanh-nhung\.(?:html|pdf)|he-dieu-hanh-nhung\.maic\.zip|(?:classroom|sources|media)\/[^/\\:\x00]+)$/.test(url)){res.writeHead(404).end();return;}
  const target=path.resolve(root,"."+url);
  fs.stat(target,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404).end();return;}
    const headers={"Content-Type":mime[path.extname(target)]||"application/octet-stream","Accept-Ranges":"bytes","X-Content-Type-Options":"nosniff"};
    let lo=0,hi=stat.size-1,status=200;
    if(req.headers.range){
      const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if(!m||(!m[1]&&!m[2])){res.writeHead(416,{"Content-Range":"bytes */"+stat.size}).end();return;}
      if(!m[1])lo=Math.max(0,stat.size-Number(m[2]));
      else{lo=Number(m[1]);if(m[2])hi=Math.min(hi,Number(m[2]));}
      if(lo>hi||lo>=stat.size){res.writeHead(416,{"Content-Range":"bytes */"+stat.size}).end();return;}
      headers["Content-Range"]="bytes "+lo+"-"+hi+"/"+stat.size;status=206;
    }
    headers["Content-Length"]=hi-lo+1;
    res.writeHead(status,headers);
    if(req.method==="HEAD"){res.end();return;}
    const stream=fs.createReadStream(target,{start:lo,end:hi});
    stream.on("error",()=>res.destroy());
    res.on("close",()=>stream.destroy());
    stream.pipe(res);
  });
}).listen(port,"127.0.0.1",()=>console.log("Mach Hoc: http://127.0.0.1:"+port));

