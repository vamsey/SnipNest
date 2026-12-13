const page=HTML_CONTENT;
export default {async fetch(req){
 const p=new URL(req.url).pathname;
 if(p==='/')return new Response(page,{headers:{'content-type':'text/html;charset=utf-8','referrer-policy':'no-referrer'}});
 const m=p.match(/^\/video\/(\d{5,22})$/);
 if(!m)return new Response('Not found',{status:404});
 try{
 const data=await (await fetch('https://api.fxtwitter.com/i/status/'+m[1],{headers:{'User-Agent':'SnipNest/1.0'}})).json();
 const v=data.tweet.media.videos[0];
 const src=(v.formats||[]).filter(f=>f.container==='mp4'||f.url?.includes('.mp4')).sort((a,b)=>b.bitrate-a.bitrate)[0]?.url||v.url;
 if(new URL(src).origin!=='https://video.twimg.com')throw Error();
 const r=await fetch(src,{redirect:'error'});
 if(!r.ok||!r.headers.get('content-type')?.startsWith('video/mp4'))throw Error();
 return new Response(r.body,{headers:{'content-type':'video/mp4'}});
 }catch{return new Response('Video unavailable',{status:422})}
}}
