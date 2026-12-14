import{r as Pe,j as Fe}from"./index-RBsGtw3G.js";const rs=["TopLeft","TopRight","BottomRight","BottomLeft"];function is(o,e,l){const u=o.borderTopLeftRadius;return!u.includes("%")&&!u.includes(" ")&&u===o.borderTopRightRadius&&u===o.borderBottomRightRadius&&u===o.borderBottomLeftRadius?Math.min(parseFloat(u)||0,e/2,l/2):rs.map(c=>{const[d="0",x=d]=o[`border${c}Radius`].split(" ");return{x:Math.max(0,fo(d,e)),y:Math.max(0,fo(x,l))}})}const Qa=o=>typeof o=="number"?o>0:o.some(e=>e.x>0&&e.y>0),ls=(o,e)=>typeof o=="number"?Math.max(0,o-e):o.map(l=>({x:Math.max(0,l.x-e),y:Math.max(0,l.y-e)})),jo=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function $t(o,e){const l=[];let u=0,c=0;for(let d=0;d<o.length;d++){const x=o[d];x==="("?u++:x===")"?u--:x===e&&u===0&&(l.push(o.slice(c,d)),c=d+1)}return l.push(o.slice(c)),l.map(d=>d.trim()).filter(Boolean)}const fo=(o,e)=>o.endsWith("%")?e*parseFloat(o)/100:parseFloat(o)||0;function ko(o,e){if(!o)return e/2;const l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return l?e*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(o)?fo(o,e):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e/2}function xa(o,e,l){let[u,c,d,x]=$t(o," ");return x?[u==="right"?e-ko(c,e):ko(c,e),d==="bottom"?l-ko(x,l):ko(x,l)]:((u==="top"||u==="bottom"||c==="left"||c==="right")&&([u,c]=[c,u]),[ko(u,e),ko(c,l)])}const Da=new WeakMap;function Bo(o,e=""){const l=Da.get(o);if(l&&l.key===e)return l.ok;let u=!1;try{const c=document.createElement("canvas");c.width=c.height=1;const d=c.getContext("2d",{willReadFrequently:!0});d&&(d.drawImage(o,0,0,1,1),d.getImageData(0,0,1,1),u=!0)}catch{}return Da.set(o,{key:e,ok:u}),u}const ia=new WeakMap;function wa(o,e){if(o.complete)return o.naturalWidth>0;if(!e)return!1;let l=ia.get(o);if(!l){const u=l=new Set;ia.set(o,u),o.addEventListener("load",()=>{ia.delete(o),u.forEach(c=>c())},{once:!0})}return l.add(e),!1}const cs=o=>{try{const e=new URL(o,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ta=new Map;function Za(o){let e=ta.get(o);return e||(ta.size>200&&ta.clear(),e=new Image,cs(o)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=o,ta.set(o,e)),e}function Oa(o,e,l,u,c,d,x){const y=x.objectFit;let T=c.w,S=c.h;if(y!=="fill"){const A=Math.min(c.w/l,c.h/u),U=y==="cover"?Math.max(c.w/l,c.h/u):y==="none"?1:y==="scale-down"?Math.min(1,A):A;T=l*U,S=u*U}const[f,w]=xa(x.objectPosition,c.w-T,c.h-S),B=Qa(d)||T>c.w+.5||S>c.h+.5;B&&(o.save(),o.beginPath(),o.roundRect(c.x,c.y,c.w,c.h,d),o.clip()),o.drawImage(e,c.x+f,c.y+w,T,S),B&&o.restore()}const Ia=new WeakMap;let Ua=!1;function hs(o,e,l,u,c,d){if(Ua)return;const x=`${l}|${d}|${Math.round(u.w)}x${Math.round(u.h)}`;let y=Ia.get(e);if(!y||y.key!==x){const T=e.cloneNode(!0),S=[e,...e.querySelectorAll("*")],f=[T,...T.querySelectorAll("*")];S.forEach((B,A)=>{const U=getComputedStyle(B),q=f[A];q.removeAttribute("class"),q.style.fill=U.fill,q.style.stroke=U.stroke,q.style.animation="none"}),T.setAttribute("xmlns","http://www.w3.org/2000/svg"),T.setAttribute("width",String(u.w)),T.setAttribute("height",String(u.h)),T.style.color=l;const w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(T))}`,y={key:x,image:w},Ia.set(e,y)}wa(y.image,c)&&(Bo(y.image)?o.drawImage(y.image,u.x,u.y,u.w,u.h):Ua=!0)}function Xa(o,e){const l=[];for(const u of o){const c=$t(u," "),d=[];for(;c.length&&/^-?[\d.]+(%|px)$/.test(c[c.length-1]);)d.unshift(c.pop());if(!c.length)continue;const x=c.join(" ").replace(/currentcolor/gi,e);d.length||l.push({color:x,at:null,px:!1});for(const y of d)l.push({color:x,at:parseFloat(y),px:y.endsWith("px")})}return l.length>1?l:null}function es(o,e){var U;const l=/^url\((['"]?)(.*)\1\)$/.exec(o);if(l)return{kind:"url",src:l[2]};const u=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!u)return null;const c=!!u[1],d=$t(u[3],","),x=d[0]??"",y=x.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),T=y===""&&x!=="";if(u[2]==="linear"){let q=Math.PI,te="",de=T;if(/^to\s/.test(y)){const I=/top/.test(y)?"t":/bottom/.test(y)?"b":"",Se=/left/.test(y)?"l":/right/.test(y)?"r":"";I&&Se?te=I+Se:q={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[I||Se]??Math.PI,de=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(y)){const I=parseFloat(y);q=y.endsWith("turn")?I*Math.PI*2:y.endsWith("grad")?I*Math.PI/200:y.endsWith("rad")?I:I*Math.PI/180,de=!0}const R=Xa(de?d.slice(1):d,e);return R&&{kind:"linear",repeating:c,stops:R,angle:q,corner:te}}const S=T||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(y),[f="",w="center"]=S?y.split(/\s*\bat\s+/):[],B=f.match(/-?[\d.]+(px|%)/g)??[],A=Xa(S?d.slice(1):d,e);return A&&{kind:"radial",repeating:c,stops:A,circle:/circle/.test(f)||B.length===1,extent:((U=/(closest|farthest)-(side|corner)/.exec(f))==null?void 0:U[0])??"farthest-corner",size:B,at:w}}const oa=new Map;function us(o){const e=o.backgroundImage,l=/currentcolor/i.test(e)?`${e}|${o.color}`:e;let u=oa.get(l);return u||(oa.size>300&&oa.clear(),u=$t(e,",").map(c=>es(c,o.color)),oa.set(l,u)),u}function _a(o){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return l?`${l[1]} / 0)`:o}function Wa(o,e,l,u=1){const c=o.map(f=>f.at===null?null:f.px?f.at/Math.max(e,1e-6):f.at/100);c[0]===null&&(c[0]=0),c[c.length-1]===null&&(c[c.length-1]=1);for(let f=1;f<c.length;f++){if(c[f]===null){let w=f;for(;c[w]===null;)w++;const B=c[f-1],A=Math.max(c[w],B);for(let U=f;U<w;U++)c[U]=B+(A-B)*(U-f+1)/(w-f+1)}c[f]=Math.max(c[f],c[f-1])}let d=[];o.forEach((f,w)=>{const B=c[w],A=o[w-1],U=o[w+1],q=!jo(f.color),te=q&&!!A&&jo(A.color),de=q&&!!U&&jo(U.color);te&&d.push([B,_a(A.color)]),de&&d.push([B,_a(U.color)]),!te&&!de&&d.push([B,f.color])});let x=d[0][0],y=d[d.length-1][0];const T=y-x;if(l&&T>1e-4){const f=Math.floor(-x/T),w=Math.ceil((u-x)/T)-f;if(w>200)return null;const B=d;d=[];for(let A=f;A<f+w;A++)for(const[U,q]of B)d.push([U+A*T,q]);x+=f*T,y=x+w*T}const S=Math.max(y-x,.02/Math.max(e,1e-6));return{from:x,to:x+S,stops:d.map(([f,w])=>[Math.min(1,Math.max(0,(f-x)/S)),w])}}function ts(o,e,l,u){if(e.kind==="linear"){let U=e.angle;if(e.corner){const ne=Math.atan2(u,l);U={tr:ne,br:Math.PI-ne,bl:Math.PI+ne,tl:-ne}[e.corner]??ne}const q=Math.sin(U),te=Math.cos(U),de=Math.abs(l*q)+Math.abs(u*te),R=Wa(e.stops,de,e.repeating);if(!R)return;const I=ne=>l/2+q*de*(ne-.5),Se=ne=>u/2-te*de*(ne-.5),p=o.createLinearGradient(I(R.from),Se(R.from),I(R.to),Se(R.to));for(const[ne,le]of R.stops)p.addColorStop(ne,le);o.fillStyle=p,o.fillRect(0,0,l,u);return}const[c,d]=xa(e.at,l,u),x=[Math.abs(c),Math.abs(l-c)],y=[Math.abs(d),Math.abs(u-d)],T=e.extent.startsWith("closest")?Math.min:Math.max;let S=T(...x),f=T(...y);if(e.size.length?(S=fo(e.size[0],l),f=e.size[1]?fo(e.size[1],u):S):e.circle?S=f=e.extent.endsWith("corner")?Math.hypot(S,f):T(S,f):e.extent.endsWith("corner")&&(S*=Math.SQRT2,f*=Math.SQRT2),S<.01||f<.01)return;const w=Wa(e.stops,S,e.repeating,Math.hypot(Math.max(...x)/S,Math.max(...y)/f));if(!w)return;const B=Math.max(0,S*w.from),A=o.createRadialGradient(0,0,B,0,0,Math.max(S*w.to,B+.001));for(const[U,q]of w.stops)A.addColorStop(U,q);o.save(),o.translate(c,d),o.scale(1,f/S),o.fillStyle=A,o.fillRect(-c,-d*S/f,l,u*S/f),o.restore()}function ds(o,e,l,u,c){const d=us(e),x=$t(e.backgroundSize,","),y=$t(e.backgroundPosition,","),T=$t(e.backgroundRepeat,",");for(let S=d.length-1;S>=0;S--){const f=d[S];if(!f)continue;let w=null,B=l.w,A=l.h;if(f.kind==="url"){if(w=Za(f.src),!wa(w,c)||!Bo(w))continue;B=w.naturalWidth,A=w.naturalHeight}const U=x[S%x.length]??"auto";if(U==="cover"||U==="contain"){const N=(U==="cover"?Math.max:Math.min)(l.w/B,l.h/A);B*=N,A*=N}else{const[N="auto",k="auto"]=$t(U," "),ze=B/A;N!=="auto"&&(B=fo(N,l.w)),k!=="auto"&&(A=fo(k,l.h)),w&&N!=="auto"&&k==="auto"&&(A=B/ze),w&&N==="auto"&&k!=="auto"&&(B=A*ze)}if(!(B>=.5&&A>=.5))continue;const[q,te]=xa(y[S%y.length]??"0% 0%",l.w-B,l.h-A),de=T[S%T.length]??"repeat",[R,I=R]=de.split(" "),Se=de!=="repeat-y"&&R!=="no-repeat",p=de!=="repeat-x"&&I!=="no-repeat",ne=l.x+q,le=l.y+te,ve=Se?Math.floor((u.x-ne)/B):0,ce=Se?Math.floor((u.x+u.w-ne-.01)/B):0,ye=p?Math.floor((u.y-le)/A):0,$e=p?Math.floor((u.y+u.h-le-.01)/A):0;if(!((ce-ve+1)*($e-ye+1)>400))try{for(let N=ye;N<=$e;N++)for(let k=ve;k<=ce;k++)o.save(),o.translate(ne+k*B,le+N*A),w?o.drawImage(w,0,0,B,A):ts(o,f,B,A),o.restore()}catch{o.restore()}}}function fs(o,e,l,u,c,d,x,y){const T=e.textContent??"";let S=T.replace(/\s+/g," ").trim();if(!S)return;y.selectNodeContents(e);const f=[...y.getClientRects()].filter(I=>I.width>.5);if(!f.some(x))return;const w=l.textTransform;w==="uppercase"?S=S.toLocaleUpperCase(d):w==="lowercase"?S=S.toLocaleLowerCase(d):w==="capitalize"&&(S=S.replace(/(^|\s)(\S)/g,(I,Se,p)=>Se+p.toUpperCase()));const B=l.direction==="rtl";o.font=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=l.letterSpacing==="normal"?"0px":l.letterSpacing),o.direction=B?"rtl":"ltr",o.textAlign="left",o.fillStyle=l.color,o.textBaseline="alphabetic";const A=o.measureText("Hgİş"),U=A.fontBoundingBoxAscent,q=A.fontBoundingBoxDescent,te=o.measureText(" ").width,de=S.split(" ");let R=0;f.forEach((I,Se)=>{let p="";if(Se===f.length-1)p=de.slice(R).join(" ");else for(;R<de.length;){const ve=p?`${p} ${de[R]}`:de[R];if(p&&o.measureText(ve).width>I.width+1)break;p=ve,R++}if(!p||!x(I))return;const ne=Se===0&&!B&&/^\s/.test(T)&&I.width-o.measureText(p).width>te*.5?te:0,le=I.top-c+(I.height-(U+q))/2+U;o.fillText(p,I.left-u+ne,le)})}let Wt;function ms(o,e,l,u){const c=o.getTransform(),d=c.a,x=c.d,y=Math.max(0,Math.floor(e.x*d+c.e)),T=Math.max(0,Math.floor(e.y*x+c.f)),S=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*d+c.e))-y,f=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*x+c.f))-T;if(S<1||f<1)return;const w=Math.ceil(u*d*3);Wt??(Wt=document.createElement("canvas")),Wt.width=S+2*w,Wt.height=f+2*w;const B=Wt.getContext("2d");B&&(B.imageSmoothingEnabled=!1,B.drawImage(o.canvas,y,T,S,f,w,w,S,f),B.drawImage(Wt,w,w,1,f,0,w,w,f),B.drawImage(Wt,w+S-1,w,1,f,w+S,w,w,f),B.drawImage(Wt,0,w,S+2*w,1,0,0,S+2*w,w),B.drawImage(Wt,0,w+f-1,S+2*w,1,0,w+f,S+2*w,w),o.save(),o.beginPath(),o.roundRect(e.x,e.y,e.w,e.h,l),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(y,T,S,f),o.filter=`blur(${u*d}px)`,o.drawImage(Wt,y-w,T-w),o.restore())}function ps(o,e){const l=o.maskImage||o.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||$t(l,",").length!==1)return null;const u=o.maskSize||"auto",c=o.maskPosition||"0% 0%";if(u!=="auto"&&u!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(c))return null;const x=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?e.w:e.h,y=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(S,f,w,B)=>`${x*Number(f)/100+(w==="-"?-1:1)*Number(B)}px`);if(y.includes("calc("))return null;const T=es(y,o.color);return T&&T.kind!=="url"?T:null}const la=[];let $o=0;function gs(o,e,l,u){const c=o.getTransform(),d=Math.max(0,Math.floor(e.x*c.a+c.e)),x=Math.max(0,Math.floor(e.y*c.d+c.f)),y=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*c.a+c.e))-d,T=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*c.d+c.f))-x;if(y<1||T<1)return;const S=la[$o]??(la[$o]=[document.createElement("canvas"),document.createElement("canvas")]),f=S.map(A=>(A.width=y,A.height=T,A.getContext("2d"))),[w,B]=f;if(!w||!B)return void u();w.drawImage(o.canvas,d,x,y,T,0,0,y,T),o.save(),o.beginPath(),o.rect(e.x,e.y,e.w,e.h),o.clip(),$o++;try{u()}finally{$o--,o.restore()}B.drawImage(o.canvas,d,x,y,T,0,0,y,T);try{for(const[A,U]of[[w,"destination-out"],[B,"destination-in"]])A.globalCompositeOperation=U,A.setTransform(c.a,0,0,c.d,c.e-d+e.x*c.a,c.f-x+e.y*c.d),ts(A,l,e.w,e.h),A.setTransform(1,0,0,1,0,0),A.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(d,x,y,T),o.drawImage(S[0],d,x),o.globalCompositeOperation="lighter",o.drawImage(S[1],d,x),o.restore()}function xs(o,e){const l=o.position!=="static",u=(l||e)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return u?[u<0?0:3,u]:[l||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function ws(o,e){if(!o||o==="none")return null;const l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(l){const q=new Path2D;return q.addPath(new Path2D(l[1]),new DOMMatrix().translate(e.x,e.y)),q}const u=/^inset\((.*)\)$/s.exec(o);if(!u)return null;const[c,d=""]=u[1].split(/\s+round\s+/),x=(q,te)=>q.endsWith("%")?parseFloat(q)/100*te:parseFloat(q)||0,y=c.trim().split(/\s+/),T=x(y[0],e.h),S=x(y[1]??y[0],e.w),f=x(y[2]??y[0],e.h),w=x(y[3]??y[1]??y[0],e.w),B=Math.max(0,e.w-w-S),A=Math.max(0,e.h-T-f),U=new Path2D;return U.roundRect(e.x+w,e.y+T,B,A,Math.min(d?x(d.trim().split(/\s+/)[0],Math.min(B,A)):0,B/2,A/2)),U}const bs=["Top","Right","Bottom","Left"],To=(o,e)=>[2*o[0]-e[0],2*o[1]-e[1]],$a=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1;let Go;function vs(o){if((Go==null?void 0:Go.of)===o)return Go.is;let e;try{e=Intl.getCanonicalLocales(o)[0]}catch{}return Go={of:o,is:e},e}function os(o,e,l){const{origin:u,region:c,pinnedIn:d,skip:x,onStale:y,cacheKey:T=document.documentElement.className,found:S}=l,f=u.left,w=u.top,B=[],A=R=>!c||R.right>c.left&&R.left<c.right&&R.bottom>c.top&&R.top<c.bottom,U=vs(document.documentElement.lang),q=document.createRange(),te=(R,I,Se=!1,p=getComputedStyle(R),ne)=>{if(x!=null&&x(R)||p.display==="none"||p.visibility==="hidden")return;const le=I*Number(p.opacity);if(le<.01)return;if(!Se&&R!==e&&(p.position==="fixed"||p.position==="sticky")){B.push({element:R,opacity:I}),S==null||S.pinned.push(R);return}const ve=()=>{const N=/flex|grid/.test(p.display),k=[];if(p.contentVisibility==="hidden")return;const ze=R instanceof HTMLDetailsElement&&!R.open?R.querySelector(":scope > summary"):void 0;for(const H of R.childNodes){if(ze!==void 0&&H!==ze)continue;if(!(H instanceof Element)){k.push({node:H,childStyle:null,layer:1,z:0});continue}const Ee=getComputedStyle(H);let $;if(Ee.position!=="fixed"&&Ee.position!=="sticky"&&Ee.display!=="contents"&&($=H.getBoundingClientRect(),$a($)||!A($)))continue;const[G,Ge]=xs(Ee,N);k.push({node:H,childStyle:Ee,layer:G,z:Ge,rect:$})}k.sort((H,Ee)=>H.layer-Ee.layer||H.z-Ee.z);for(const{node:H,childStyle:Ee,rect:$}of k)Ee?te(H,le,!1,Ee,$):H.nodeType===Node.TEXT_NODE&&(o.globalAlpha=le,fs(o,H,p,f,w,U,A,q))};if(p.display==="contents"){ve();return}const ce=ne??R.getBoundingClientRect();if($a(ce)||!A(ce))return;if(S){if(Se)S.touched=!0;else if(!S.loose){const N=R.style;S.loose=p.animationName!=="none"||p.backgroundImage!=="none"&&p.backgroundAttachment.includes("fixed")||!!N&&!!(N.transform||N.translate||N.rotate||N.scale)}}const ye={x:ce.left-f,y:ce.top-w,w:ce.width,h:ce.height},$e=ws(p.clipPath,ye);$e&&(o.save(),o.clip($e));try{const N=ps(p,ye);N?gs(o,ye,N,()=>de(R,p,ce,ye,le,ve)):de(R,p,ce,ye,le,ve)}finally{$e&&o.restore()}},de=(R,I,Se,p,ne,le)=>{const ve=is(I,Se.width,Se.height),ce=/blur\(([\d.]+)px\)/.exec(I.backdropFilter);ce&&ms(o,p,ve,Number(ce[1])),o.globalAlpha=ne;const ye=I.backgroundClip!=="text";if(ye&&jo(I.backgroundColor)&&(o.beginPath(),o.roundRect(p.x,p.y,p.w,p.h,ve),o.fillStyle=I.backgroundColor,o.fill()),ye&&I.backgroundImage!=="none"){const N={...p};c&&(N.x=Math.max(p.x,c.left-f),N.y=Math.max(p.y,c.top-w),N.w=Math.min(p.x+p.w,c.right-f)-N.x,N.h=Math.min(p.y+p.h,c.bottom-w)-N.y);const k=I.backgroundAttachment.includes("fixed")?{x:-f,y:-w,w:innerWidth,h:innerHeight}:p;o.save(),o.beginPath(),o.roundRect(p.x,p.y,p.w,p.h,ve),o.clip(),ds(o,I,k,N,y),o.restore()}if(I.borderWidth!=="0px"){const N=bs.map(me=>({width:parseFloat(I[`border${me}Width`])||0,line:I[`border${me}Style`],color:I[`border${me}Color`]})),[k,ze,H,Ee]=N.map(me=>me.width),$=N.every(me=>me.width===k&&me.line===N[0].line&&me.color===N[0].color),G=[[p.x,p.y],[p.x+p.w,p.y],[p.x+p.w,p.y+p.h],[p.x,p.y+p.h]],Ge=[[p.x+Ee,p.y+k],[p.x+p.w-ze,p.y+k],[p.x+p.w-ze,p.y+p.h-H],[p.x+Ee,p.y+p.h-H]];N.forEach(({width:me,line:Gt,color:nt},rt)=>{if(!(!(me>0)||Gt==="none"||!jo(nt)||$&&rt>0)){if(o.save(),o.beginPath(),$)o.roundRect(p.x+me/2,p.y+me/2,p.w-me,p.h-me,ls(ve,me/2));else{const[Ie,kt,it,Tt]=[G[rt],G[(rt+1)%4],Ge[(rt+1)%4],Ge[rt]];Qa(ve)&&(o.roundRect(p.x,p.y,p.w,p.h,ve),o.clip(),o.beginPath());for(const[pt,gt]of[To(Ie,Tt),To(kt,it),To(it,kt),To(Tt,Ie)])o.lineTo(pt,gt);o.clip(),o.beginPath();const Ue=[(Ie[0]+Tt[0])/2,(Ie[1]+Tt[1])/2],Rt=[(kt[0]+it[0])/2,(kt[1]+it[1])/2];o.moveTo(...To(Ue,Rt)),o.lineTo(...To(Rt,Ue))}o.lineWidth=me,o.strokeStyle=nt,o.setLineDash(Gt==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}if(R instanceof SVGSVGElement){hs(o,R,I.color,p,y,T);return}if(R instanceof HTMLCanvasElement){R.width&&R.height&&Bo(R)&&o.drawImage(R,p.x,p.y,p.w,p.h);return}if(R instanceof HTMLImageElement){const N=R.currentSrc||R.src;if(!N)return;const k=R.complete&&R.naturalWidth&&Bo(R,N)?R:Za(N);wa(k,y)&&Bo(k,N)&&Oa(o,k,k.naturalWidth,k.naturalHeight,p,ve,I);return}if(R instanceof HTMLVideoElement){R.readyState>=2&&R.videoWidth&&Bo(R,R.currentSrc)&&Oa(o,R,R.videoWidth,R.videoHeight,p,ve,I);return}const $e=R!==e&&I.overflow!=="visible"&&R!==document.body&&R!==document.documentElement;$e&&(o.save(),o.beginPath(),o.roundRect(p.x,p.y,p.w,p.h,ve),o.clip()),le(),$e&&o.restore()};te(e,1);for(let R=0;R<B.length;R++){if(d){const I=B[R].element.getBoundingClientRect();if(!(I.right>d.left&&I.left<d.right&&I.bottom>d.top&&I.top<d.bottom))continue}te(B[R].element,B[R].opacity,!0)}o.globalAlpha=1}function ys(o,e,l,u,c){os(o,e,{...c,origin:l,region:{left:l.left-u,top:l.top-u,right:l.left+l.width+u,bottom:l.top+l.height+u}})}function Et(o,e,{omega:l,zeta:u},c){const d=o.x-e;if(u>.9995){const T=o.v+l*d,S=Math.exp(-l*c);o.x=e+(d+T*c)*S,o.v=(o.v-l*T*c)*S}else{const T=l*Math.sqrt(1-u*u),S=(o.v+u*l*d)/T,f=Math.exp(-u*l*c),w=Math.cos(T*c),B=Math.sin(T*c),A=(d*w+S*B)*f;o.x=e+A,o.v=f*T*(S*w-d*B)-u*l*A}const x=Math.max(1,Math.abs(e)),y=Math.abs(o.x-e)<5e-4*x&&Math.abs(o.v)<.005*x;return y&&(o.x=e,o.v=0),!y}const qo={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ae={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},ma={...qo,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ms={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...qo});({...ma});const Nt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Pt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1}},Le={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Qt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function as(o){return Math.min(Math.max(Qt.reach*o,Qt.reachMin),Math.max(Qt.reachMin,Qt.reachMax))}const zt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},ca=new WeakSet;let Ss="default";const Ga=new Set;function Es(o){return Ga.add(o),()=>void Ga.delete(o)}const ks=o=>o??Ss,Ts=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ha(o,e,l=.55){return e>0?Math.sign(o)*e*(1-1/(Math.abs(o)*l/e+1)):0}const Qe=(o,e,l)=>o+(e-o)*l,_=(o,e=0,l=1)=>Math.max(e,Math.min(l,o)),Dt=(o,e,l)=>{const u=_((l-o)/(e-o));return u*u*(3-2*u)},Ro=(o,e,l)=>[Qe(o[0],e[0],l),Qe(o[1],e[1],l),Qe(o[2],e[2],l)],Rs=o=>`rgb(${Math.round(o[0]*255)} ${Math.round(o[1]*255)} ${Math.round(o[2]*255)})`,Bs=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Cs(o){for(let e=o;e;e=e.parentElement){const l=getComputedStyle(e).backgroundColor;if(Bs(l))return l}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const Yo=120,Ya=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ls=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Fs=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,As=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Ns(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;const l=(t,a)=>{const r=e.createShader(t);return r?(e.shaderSource(r,a),e.compileShader(r),r):null},u=l(e.VERTEX_SHADER,Ls),c=l(e.FRAGMENT_SHADER,As),d=e.createProgram();if(!u||!c||!d)return null;if(e.attachShader(d,u),e.attachShader(d,c),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS)){for(const t of[u,c])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(d),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const x=e.getAttribLocation(d,"a");e.enableVertexAttribArray(x),e.vertexAttribPointer(x,2,e.FLOAT,!1,0,0);const y=()=>{const t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},T=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},S=t=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),T(t),t&&e.generateMipmap(e.TEXTURE_2D),a},f=y(),w=(t,a,r,i)=>t.tex&&t.w===a&&t.h===r?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),T(i),e.texStorage2D(e.TEXTURE_2D,i?Math.floor(Math.log2(Math.max(a,r)))+1:1,e.RGBA8,a,r),t.w=a,t.h=r,!0),B=(t,a,r,i)=>{const n=a.width,h=a.height;if(w(t,n,h,r)&&(i=null),i&&f.ctx){const s=Math.min(n,Math.max(f.canvas.width,i.w)),v=Math.min(h,Math.max(f.canvas.height,i.h));(f.canvas.width!==s||f.canvas.height!==v)&&(f.canvas.width=s,f.canvas.height=v),i={x:Math.min(i.x,n-s),y:Math.min(i.y,h-v),w:s,h:v};const C=f.ctx;C.globalCompositeOperation="copy",C.imageSmoothingEnabled=!1,C.drawImage(a,i.x,i.y,i.w,i.h,0,0,i.w,i.h),e.texSubImage2D(e.TEXTURE_2D,0,i.x,h-i.y-i.h,e.RGBA,e.UNSIGNED_BYTE,f.canvas)}else i=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return r&&e.generateMipmap(e.TEXTURE_2D),i??null},A=y(),U=y();if(!A.ctx||!U.ctx)return null;const q=12,te=new Map;let de=0;const R=(t,a)=>{const r=y();return r.canvas.width=t,r.canvas.height=a,r},I=(t,a,r,i)=>{const n=`${t}x${a}|${r}x${i}`;let h=te.get(n);if(!h){if(te.size>=q){let s="",v=1/0;for(const[z,X]of te)X.used<v&&([s,v]=[z,X.used]);const C=te.get(s);for(const z of C?[C.back,C.front]:[])z&&(z.canvas.width=z.canvas.height=0);te.delete(s)}te.set(n,h={back:R(t,a),front:null,used:0})}return r&&!h.front&&(h.front=R(r,i)),h.used=++de,h},Se={most:2},p=(t,a)=>{var n,h;const r=t.refraction;if(!r||(n=t.blob)!=null&&n.material||_(r.blurMix??1)<1)return 0;const i=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,((h=t.tune)==null?void 0:h.frostEdge)??1))*a;return i>0?_(Math.floor(Math.log2(i*.8)-.5),0,Se.most):0},ne=new Map,le=y();if(!le.ctx)return null;const ve=[],ce=new Map,ye=.5,$e=new Set,N=.25,k=2,ze=document.createElement("canvas"),H=ze.getContext("2d",{willReadFrequently:!0}),Ee=t=>{if(!H)return null;const a=Math.max(1,Math.round(t.width*N)),r=Math.max(1,Math.round(t.height*N));return(ze.width<a||ze.height<r)&&(ze.width=Math.max(ze.width,a),ze.height=Math.max(ze.height,r)),H.globalCompositeOperation="copy",H.imageSmoothingQuality="high",H.drawImage(t,0,0,t.width,t.height,0,0,a,r),H.getImageData(0,0,a,r).data},$=(t,a)=>{if(t.length!==a.length)return!0;for(let r=0;r<t.length;r++)if(Math.abs(t[r]-a[r])>k)return!0;return!1};let G;const Ge=()=>{if(G!==void 0)return G;G=null;const t=l(e.FRAGMENT_SHADER,Fs),a=e.createProgram(),r=e.createFramebuffer();return!t||!a||!r||(e.attachShader(a,u),e.attachShader(a,t),e.bindAttribLocation(a,x,"a"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))?null:(e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uWas"),4),e.uniform1i(e.getUniformLocation(a,"uNext"),5),e.useProgram(d),G={program:a,at:e.getUniformLocation(a,"uMix"),fbo:r,sure:!1})},me=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Gt=(t,a,r,i)=>{const n=Ge();if(!n)return me(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),w(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!n.sure&&(n.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),G=null,me(t);e.viewport(0,0,t.w,t.h),e.useProgram(n.program),e.uniform4f(n.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(d),e.viewport(0,0,r,i),e.generateMipmap(e.TEXTURE_2D)},nt=400,rt=2e3;let Ie=!1,kt=!1;const it={back:S(!0),front:S(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,it.front),e.activeTexture(e.TEXTURE0);const Tt=120,Ue={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(d,"uBack"),0),e.uniform1i(e.getUniformLocation(d,"uFront"),1),e.uniform1i(e.getUniformLocation(d,"uAround"),2);const Rt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(d,"uFrostPic"),3);const pt=e.getUniformLocation(d,"uFrostPass");let gt=0;const fe={tex:null,fbo:null,w:0,h:0,broken:!1},mo=(t,a)=>{if(fe.broken)return!1;if(fe.tex&&fe.w>=t&&fe.h>=a)return!0;const r=Math.max(fe.w,t),i=Math.max(fe.h,a);return fe.tex&&e.deleteTexture(fe.tex),fe.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,fe.tex),T(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,r,i),fe.fbo??(fe.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,fe.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe.tex,0),fe.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),fe.w=r,fe.h=i,!fe.broken},E=new Map,Zt=t=>(E.has(t)||E.set(t,e.getUniformLocation(d,t)),E.get(t)??null),De=[],Ze=[],Bt=[],M=(t,a,r,i,n)=>{Ze.push(t),Bt.push(r===void 0?1:i===void 0?2:n===void 0?3:4),De.push(a,r??0,i??0,n??0)},we=new Map,Co=()=>{for(let t=0;t<Ze.length;t++){const a=t*4,r=De[a],i=De[a+1],n=De[a+2],h=De[a+3];let s=we.get(Ze[t]);if(s&&s[0]===r&&s[1]===i&&s[2]===n&&s[3]===h)continue;s?[s[0],s[1],s[2],s[3]]=[r,i,n,h]:we.set(Ze[t],s=[r,i,n,h]);const v=Zt(Ze[t]);Bt[t]===1?e.uniform1f(v,r):Bt[t]===2?e.uniform2f(v,r,i):Bt[t]===3?e.uniform3f(v,r,i,n):e.uniform4f(v,r,i,n,h)}},Vo=new WeakMap,lt=new Set,eo=window.matchMedia("(prefers-reduced-motion: reduce)");let Ct=!1;const to=document.createElement("canvas");to.width=to.height=1;const xt=to.getContext("2d",{willReadFrequently:!0}),oo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Lt=new Map,ao=t=>{if(!xt)return[1,1,1,1];const a=oo.test(t)&&!/currentcolor/i.test(t),r=a?Lt.get(t):void 0;if(r)return[r[0],r[1],r[2],r[3]];const i=document.createElement("span");i.style.color=t,document.body.appendChild(i);const n=getComputedStyle(i).color;i.remove(),xt.clearRect(0,0,1,1),xt.fillStyle=n,xt.fillRect(0,0,1,1);const[h,s,v,C]=xt.getImageData(0,0,1,1).data;return a&&(Lt.size>400&&Lt.clear(),Lt.set(t,[h/255,s/255,v/255,C/255])),[h/255,s/255,v/255,C/255]},pe={x:0,y:0,active:!1,moved:!1,mix:0},Be={x:0,y:0,over:null,id:-1},Ae=new Map;let wt=!1;const Ve=t=>t.canvas.parentElement,Lo=t=>!!t.blob&&Math.abs(Be.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(Be.y-(t.sy+t.blob.y))<=t.blob.hy,Fo=(t,a)=>{if((Math.abs(Be.x-a.sx)>a.hx||Math.abs(Be.y-a.sy)>a.hy)&&!Lo(a))return!1;if(a.free)return!0;const r=Ve(t);return!!r&&Be.over instanceof Node&&r.contains(Be.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ko=t=>{const a=Ve(t);for(const[r,i]of Ae){const n=Ve(r);if(r!==t&&!i.free&&r.visible&&a&&n&&n!==a&&a.contains(n)&&Fo(r,i))return!1}return!0},Ao=(t,a,r)=>{const i=Ae.get(t);if(!i)return!1;const n=i.press||i.key,h=n?Nt.press:0;if(r){const s=i.glow.x!==h;return i.glow.x=h,i.glow.v=0,s}return Et(i.glow,h,n?{omega:2*Math.PI/Math.max(Nt.rise,.01),zeta:_(1-Nt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Nt.fade,.01),zeta:1},a)},ke=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ft=new Map,He=(t,a=!1)=>{if(a)return{...He(t),...Ms};if(t<=0)return qo;if(t>=1)return ma;const r={...qo};for(const i of Object.keys(r))r[i]=Qe(qo[i],ma[i],t);return r},so=(t,a,r,i,n,h=!1,s=!1)=>{const v=Ve(t);if(!v)return null;let C=ft.get(t);C||ft.set(t,C={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const z=v.getBoundingClientRect();C.glow.x<.08&&(C.spread.x=C.spread.v=0),C.x=a===void 0?0:_(a-(z.left+z.width/2),-z.width/2,z.width/2),C.y=r===void 0?0:_(r-(z.top+z.height/2),-z.height/2,z.height/2),C.choice=!!i,C.halo=h,C.brief=s,C.height=(i??n??v).offsetHeight,C.small=i?0:1-Dt(2,2.4,(n??v).offsetWidth/Math.max(C.height,1));const X=He(C.small,C.brief);return C.level=Math.min(Math.max(C.glow.x,0)+(i?X.select:1),X.stack),C.hold=X.hold,Y(),C},Jo=(t,a,r)=>{const i=ft.get(t);if(!i)return!1;if(r){const z=i.glow.x!==0;return i.glow.x=i.glow.v=i.spread.x=i.spread.v=i.hold=0,z}const n=i.by!==-1||i.key||i.hold>0,h=i.hold>0;i.hold=Math.max(0,i.hold-a);const s=He(i.small,i.brief),v=Et(i.glow,n?i.level:0,{omega:n?s.riseSpeed:s.fadeSpeed,zeta:1},a),C=Et(i.spread,n||i.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},a);return h||v||C&&i.glow.x>.004},no=t=>{const a=ft.get(t);if(!a||a.glow.x<=.004)return;const r=He(a.small,a.brief),i=Math.max(.5,t.grow??1),n=_(a.spread.x),h=a.choice?r.selectReach+r.selectSpread*n:r.reach+r.spread*n;return{x:a.x/i,y:a.y/i,r:a.height*h,amount:Math.max(0,a.glow.x)*r.amount,blob:1,halo:a.halo?{around:"body",amount:r.halo}:void 0}},ut=new Map,No=t=>{let a=ut.get(t);return a||ut.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},et=(t,a)=>{const r=t.getBoundingClientRect();return{x:r.left+r.width/2-a.x.x,y:r.top+r.height/2-a.y.x}},Po=(t,a)=>{a.by=null,t.held=!1},Qo=(t,a,r)=>{const i=ut.get(t);if(!i&&t.grow===void 0)return!1;const n=Ve(t);if(!n)return!1;const h=i??No(t);h.by&&t.pull!==!0&&Po(t,h);let s=1,v=1,C=!1;if(r)h.x.x=h.x.v=h.y.x=h.y.v=h.driftX=h.driftY=0;else if(h.by||h.x.x!==0||h.y.x!==0||h.x.v!==0||h.y.v!==0||h.driftX!==0||h.driftY!==0){const ee=Math.max(n.offsetWidth,1),V=Math.max(n.offsetHeight,1),ie=Math.max(ee,V),Q=ie<=Le.smallUntil;let xe=0,O=0;const D=h.by;if(D){const Re=et(n,h),vt=Q?D.nowX-D.x-(Re.x-D.cx):D.nowX-_(D.nowX,Re.x-ee/2,Re.x+ee/2),mt=Q?D.nowY-D.y-(Re.y-D.cy):D.nowY-_(D.nowY,Re.y-V/2,Re.y+V/2),At=Q?Le.smallReach+Le.smallReachPerPx*ie:Math.min(Le.reachMax,Le.reach+Le.reachPerPx*ie);xe=Ha(vt,At,Le.resistance),O=Ha(mt,At,Le.resistance),a>0&&(h.driftX+=((Re.x-D.lastX)/a-h.driftX)*Math.min(1,a*Le.driftIn),h.driftY+=((Re.y-D.lastY)/a-h.driftY)*Math.min(1,a*Le.driftIn)),D.lastX=Re.x,D.lastY=Re.y}else h.driftX=Math.abs(h.driftX)<1?0:h.driftX*Math.exp(-a*Le.driftOut),h.driftY=Math.abs(h.driftY)<1?0:h.driftY*Math.exp(-a*Le.driftOut);const Me=D?{omega:2*Math.PI/(Le.follow+Le.followPerPx*D.size),zeta:1}:{omega:2*Math.PI/Le.release,zeta:1-Le.releaseBounce},he=Et(h.x,xe,Me,a),_e=Et(h.y,O,Me,a),je=Q?Le.smallStretchMax:Le.stretchMax,K=(Re,vt,mt)=>Math.min(je,Le.stretch*Math.abs(Re.x)/vt+Le.stretchPerSpeed*Math.abs(Re.v)+Le.stretchPerDrift*Math.abs(mt)),j=K(h.x,ee,h.driftX),We=K(h.y,V,h.driftY);s=(1+j)/Math.sqrt(1+We),v=(1+We)/Math.sqrt(1+j),C=!!D||he||_e||h.driftX!==0||h.driftY!==0}const z=Math.abs(h.x.x)>.01||Math.abs(h.y.x)>.01,X=`${h.x.x.toFixed(3)}px`,L=`${h.y.x.toFixed(3)}px`,b=z?h.own?`calc(${h.own[0]} + ${X}) calc(${h.own[1]??"0px"} + ${L})`:`${X} ${L}`:"",m=t.grow??1,F=Math.abs(s-1)<1e-4&&Math.abs(v-1)<1e-4,P=F?m===1?"":m.toFixed(4):`${(m*s).toFixed(5)} ${(m*v).toFixed(5)}`;(b!==h.moved||P!==h.scaled)&&(C=!0),b!==h.moved&&(n.style.translate=h.moved=b),P!==h.scaled&&(n.style.scale=h.scaled=P);const oe=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return oe.x=z?h.x.x:0,oe.y=z?h.y.x:0,oe.sx=F?1:s,oe.sy=F?1:v,C},zo=t=>{const a=pe.x-t.screenX,r=pe.y-t.screenY,i=Math.hypot(a,r),n=t.cursorLight?pe.mix:0;return{aim:n>0&&i>.5?Math.round(Math.atan2(r,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:n}},Do=(t,a)=>{const r=a.pointerLight!==!1?_(t.glow.x):0;if(r<=0)return null;const i=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],n=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),h=_(Nt.size*2*n,Nt.sizeMin,Math.max(Nt.sizeMin,Nt.sizeMax));return[t.x,t.y,h,r*_(Qe(Nt.strengthDark,Nt.strength,Dt(.25,.6,i)))]},J=4,tt=Array.from({length:J},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${a}]`)),Xe=Array.from({length:J},(t,a)=>`uNearPair[${a}]`),Ce=tt[0].length*4+2,Ye=t=>{var a;return t.refraction?t.strength*Math.max(0,((a=t.tune)==null?void 0:a.mirror)??1)*_((1-t.refraction.frost)/.4):0},ot=t=>{const a=t.reflection?_(t.reflection.height*ae.reach,ae.reachMin,Math.max(ae.reachMin,ae.reachMax)):0;return{deep:Math.max(.01,ae.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:Ye(t)>0&&t.reflection?a:0,soft:Math.max(0,ae.soft)*a}},Oe=new Map;let Ot=new Set,Ft=!1;const po=(t,a)=>{const r=Ve(t);if(!r||!a||a.width<2||a.height<2)return null;const i=a.scale&&a.scale>0?a.scale:1,n=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),h=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:r,g:i,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*i,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*i,hy:Math.max(a.hy,.5*a.unit)*i,r:n*i,fr:Math.min(Math.max(n,h),Math.max(0,Math.min(a.hx,a.hy)-.5))*i,rest:Yo*a.unit*i,du:a.unit*i}},go=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,Ke=(t,a,r,i,n)=>{const h=1/t.du,s=a.m,v=s.refraction,C=s.border?Math.max(0,s.borderWidth??1):0,z=s.border??s.color;n.push((a.x-t.sx)*h,(a.y-t.sy)*h,a.hx*h,a.hy*h),n.push(a.r*h,a.fr*h,Math.max(r*h,.001),Math.max(s.bevel,2)*a.du*h),n.push(s.color[0],s.color[1],s.color[2],v?_(v.frost):0),n.push(z[0],z[1],z[2],C>0?_(s.borderAlpha??1):0),n.push(((v==null?void 0:v.refract)??0)*a.du*h,v?1:0,C*a.g*h,zo(s).aim),n.push(s.shadow*s.strength,s.shadowSoftness*a.du*h,s.shadowOffset*a.du*h,a.du*h);const X=ot(s),L=Ye(t.m);n.push(X.deep*a.g*h,X.reach*a.g*h,X.soft*a.g*h,L>0?Ye(s)/L:0);const b=s.glow??no(a.v);b?n.push((a.sx+b.x*a.g-t.sx)*h,(a.sy+b.y*a.g-t.sy)*h,b.r*a.g*h,Math.max(0,b.amount)):n.push(0,0,1,0);const m=Ae.get(a.v),F=m?Do(m,s):null;F?n.push((a.sx+F[0]*a.g-t.sx)*h,(a.sy+F[1]*a.g-t.sy)*h,F[2]*a.g*h,F[3]):n.push(0,0,1,0);const[P,oe]=[go(t.host),go(a.host)];n.push((P!==oe?oe>P:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,i)},dt=t=>{const a=[],r=new Set;for(const s of lt){if(s.button!==!0||!s.visible)continue;r.add(s);let v=t.get(s);v===void 0&&t.set(s,v=s.lens(!1));const C=po(s,v);C&&a.push(C)}Ot=r;const i=new Set,n=new Set,h=new Set;for(const s of a){const v=[];for(const b of a){if(b===s||s.host.contains(b.host)||b.host.contains(s.host))continue;const m=as(Math.min(s.rest,b.rest));if(m<=0)continue;const F=Math.max(Math.abs(b.x-s.x)-s.hx-b.hx,Math.abs(b.y-s.y)-s.hy-b.hy),P=m*(1-Dt(.5,1,F/m));P>.05&&v.push({b,gap:F,k:P,join:(1-Dt(m/4,m/2,F))*_(Qt.light)})}v.sort((b,m)=>b.gap-m.gap);const C=[],z=[];for(const{b,k:m,join:F}of v.slice(0,J))Ke(s,b,m,F,C),z.push(b.host);const X=Oe.get(s.v);(((X==null?void 0:X.length)??0)!==C.length||C.some((b,m)=>b!==X[m]))&&i.add(s.v),C.length?(Oe.set(s.v,C),h.add(s.v)):Oe.delete(s.v);const L=s.v.near??[];(L.length!==z.length||z.some(b=>!L.includes(b)))&&(s.v.near=z.length?z:void 0,n.add(s.v))}for(const s of[...Oe.keys()])h.has(s)||(Oe.delete(s),i.add(s));return{changed:i,regrouped:n}},It={grain:32,most:.85},xo=(t,a,r,i,n,h)=>{var ie,Q;const s=a.refraction;if(!(s!=null&&s.part)||h||(s.blur??0)>0||(s.radial??0)>0||s.bezel&&s.bezel.depth>0||s.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(ie=a.droplets)!=null&&ie.length||t.button===!0&&Qt.on&&((Q=Oe.get(t))!=null&&Q.length))return null;const v=a.unit,C=s.magnify>=0?1:1/(1+s.magnify),z=Math.max(a.hx,v/2)+2,X=Math.max(a.hy,v/2)+2,L=Math.abs(s.refract)*(1+.35*Math.abs(s.dispersion))*v,b=Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(v*r/2.27,.001)),m=2**(Math.ceil(Math.max(b,0))+2)+4,F=(xe,O,D)=>{const Me=Math.max(0,Math.floor(_(xe*r,0,D)-m)),he=Math.min(D,Math.ceil(_(O*r,0,D)+m)),_e=Math.min(D,Math.ceil((he-Me)/It.grain)*It.grain);return[Math.max(0,Math.min(Me,D-_e)),_e]},[P,oe]=F(a.cx+Math.min(0,C*(a.bodyX-z))-L,a.cx+Math.max(0,C*(a.bodyX+z))+L,i),[ee,V]=F(a.cy-C*X-L,a.cy+C*X+L,n);return oe*V<It.most*i*n?{x:P,y:ee,w:oe,h:V}:null},wo=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,Te={pad:3,most:.85},ct=(t,a,r,i,n,h)=>{var ie;if(n||h||t.blob||t.droplet&&t.droplet.r>0||(ie=t.droplets)!=null&&ie.length)return null;const s=t.unit,v=Math.max(t.hx/s,.5),C=Math.max(t.hy/s,.5);let z=v,X=C,L=C;if(t.shadow*t.strength>0){const Q=t.shadowSoftness,xe=t.shadowOffset;if(!(Q>0)||!Number.isFinite(xe))return null;z=v+1.5*Q,X=C+Math.max(0,Q-xe,1.5*Q-1.6*xe),L=C+Math.max(0,Q+xe,1.5*Q+1.6*xe)}const b=s*a,m=(t.cx+t.bodyX)/s,F=t.cy/s,P=Math.max(0,Math.floor((m-z)*b)-Te.pad),oe=Math.min(r,Math.ceil((m+z)*b)+Te.pad),ee=Math.max(0,Math.floor((F-X)*b)-Te.pad),V=Math.min(i,Math.ceil((F+L)*b)+Te.pad);return oe>P&&V>ee&&(oe-P)*(V-ee)<Te.most*r*i?{x:P,y:ee,w:oe-P,h:V-ee}:null},bo=(t,a,r,i,n=!1,h=!1)=>{var Ma,Sa,Ea,ka,Ta,Ra,Ba,Ca,La,Fa,Aa,Na;const s=i!==void 0?i:t.lens(a);let v=Vo.get(t);if(v||Vo.set(t,v={sent:[],box:""}),!s||s.width<2||s.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),v.sent.length=0;return}const C=`${s.left}|${s.top}|${s.width}|${s.height}`;if(C!==v.box){v.box=C;const g=t.canvas.style;g.left=`${s.left}px`,g.top=`${s.top}px`,g.width=`${s.width}px`,g.height=`${s.height}px`}const z=Math.min(window.devicePixelRatio||1,2),X=Math.max(2,Math.round(s.width*z)),L=Math.max(2,Math.round(s.height*z));(t.canvas.width!==X||t.canvas.height!==L)&&(t.canvas.width=X,t.canvas.height=L,v.sent.length=0);const b=s.unit,m=s.refraction;let F=!0,P,oe;const ee=!!m&&m.paint.length>1,V=p(s,z),ie=m!=null&&m.part?xo(t,s,z,X,L,V):null;if(m){P=ne.get(t),P||ne.set(t,P={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const g=performance.now(),Je=P.w===X&&P.h===L&&P.skip===V,qe=wo(P.held,ie);pe.active&&Math.abs(pe.x-s.screenX)<=s.width/2+Ue.reach&&Math.abs(pe.y-s.screenY)<=s.height/2+Ue.reach&&(P.near=g);const ht=h&&g-P.near>Ue.after;if(F=!r&&Je&&qe&&(n||ht||g-P.at<Tt),!F){const Mt=V?Math.max(2,Math.ceil(X/2**V)):X,St=V?Math.max(2,Math.ceil(L/2**V)):L,Ne=I(Mt,St,ee?X:0,ee?L:0);Ne.back.ctx.setTransform(1,0,0,1,0,0),Ne.back.ctx.clearRect(0,0,Mt,St),V?Ne.back.ctx.setTransform(Mt/s.width,0,0,St/s.height,0,0):Ne.back.ctx.setTransform(z,0,0,z,0,0),ee&&Ne.front&&(Ne.front.ctx.setTransform(1,0,0,1,0,0),Ne.front.ctx.clearRect(0,0,X,L),Ne.front.ctx.setTransform(z,0,0,z,0,0)),F=m.paint(Ne.back.ctx,(Ne.front??U).ctx)===!1&&Je&&qe,F||(oe=Ne,P.w=X,P.h=L,P.skip=V,P.at=g)}}De.length=Ze.length=Bt.length=0;const Q=m?_((1-m.frost)/.4):0,xe=s.strength*Math.max(0,((Ma=s.tune)==null?void 0:Ma.mirror)??1)*Q,O=xe>.001?s.reflection:void 0;if(a&&s.reflection&&!O){const g=ce.get(t);g&&(g.due=!0)}let D,Me=!1,he,_e=-1;if(O){let g=ce.get(t);g||(Ge(),ce.set(t,g={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),he=g;const Je=g,qe=_(O.height*ae.reach,ae.reachMin,Math.max(ae.reachMin,ae.reachMax)),ht=Math.max(2,Math.ceil((s.width+2*qe)*ye)),Mt=Math.max(2,Math.ceil((s.height+2*qe)*ye)),St=performance.now();if((a||O.live&&r||g.w!==ht||g.h!==Mt||g.reach!==qe)&&(g.due=!0),!(g.due&&g.w&&t.around==="moving"&&!O.live)){if(g.due&&g.w&&Ie&&!O.live&&St-g.at<rt)g.busy=!0;else if(g.due&&g.w&&St-g.at<nt)g.timer||(g.timer=window.setTimeout(()=>{Je.timer=0,ce.get(t)===Je&&(t.repaint=!0,Y())},nt-(St-g.at)));else if(g.due){g.due=!1,(le.canvas.width!==ht||le.canvas.height!==Mt)&&(le.canvas.width=ht,le.canvas.height=Mt);const Ne=le.ctx;Ne.setTransform(1,0,0,1,0,0),Ne.clearRect(0,0,ht,Mt),Ne.setTransform(ye,0,0,ye,qe*ye,qe*ye),O.paint(Ne,qe),D=g,g.since&&St-g.since>=g.over&&me(g);const Pa=Math.max(0,O.live?Math.min(ae.fade,nt):ae.fade),za=g.pic.tex!==null&&g.w===ht&&g.h===Mt&&g.reach===qe,ra=Pa>0?Ee(le.canvas):null;za&&ra&&g.glance&&$(ra,g.glance)&&Ge()?(Me=!0,g.since=St,g.over=Pa,g.even=!!O.live,g.dx=(s.left-g.left)*ye/ht,g.dy=-(s.top-g.top)*ye/Mt):za||(g.since=0),g.glance=ra,g.w=ht,g.h=Mt,g.at=St,g.left=s.left,g.top=s.top,g.reach=qe,ve.push(g),F=!1}}if(g.since){F=!1;const Ne=(St-g.since)/g.over;_e=Ne>=1?1:g.even?Ne:.5-.5*Math.cos(Math.PI*Ne),Ne<1&&$e.add(t)}M("uAroundBox",(g.left-s.left-g.reach)/b,(g.top-s.top-g.reach)/b,g.w/ye/b,g.h/ye/b),M("uAroundScale",ye*b),M("uReach",qe/b)}else M("uAroundBox",0,0,1,1),M("uAroundScale",1),M("uReach",0);M("uTextured",m?1:0),M("uRefract",(m==null?void 0:m.refract)??0),M("uMag",(m==null?void 0:m.magnify)??0),M("uDisp",(m==null?void 0:m.dispersion)??0),M("uBlurCenter",(m==null?void 0:m.blurCenter)??0),M("uBlurEdge",(m==null?void 0:m.blurEdge)??0),M("uBlurShift",Math.log2(Math.max(b*z/2.27,.001))),M("uFrost",(m==null?void 0:m.frost)??0),M("uBackSkip",V),M("uFrostBlur",Math.max(0,(m==null?void 0:m.blur)??0)/b),M("uFrostMix",_((m==null?void 0:m.blurMix)??1));const je=Math.max(0,(m==null?void 0:m.radial)??0);M("uRadial",je*window.innerWidth/b,je*window.innerHeight/b);const K=m!=null&&m.bezel&&m.bezel.depth>0?m.bezel:void 0;M("uBezel",K?K.depth/b:0,K?K.bend/b:0,K?_(K.zoom??1,.25,8):1,K?Math.max(0,K.split??0):0),M("uBezelShine",K?_(K.shine??0):0),M("uCssPx",1/b),M("uSize",X,L),M("uUnit",b*z),M("uDevicePx",1/(b*z)),M("uCenter",s.cx/b,s.cy/b),M("uHalf",Math.max(s.hx/b,.5),Math.max(s.hy/b,.5));const j=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)/b);M("uRadius",j);const We=m?K?K.depth/b:s.band??0:0;M("uBand",We);const Re=g=>Math.min(Math.max(g,We),Math.max(0,(Math.min(s.hx,s.hy)-.5)/b));M("uFieldRadius",Re(j));const[vt,mt,At,Xt]=s.corners?s.corners.map(g=>Math.max(0,Math.min(g,s.hx-.5,s.hy-.5)/b)):[j,j,j,j];M("uCorners",vt,mt,At,Xt),M("uFieldCorners",Re(vt),Re(mt),Re(At),Re(Xt)),M("uBodyX",s.bodyX/b),M("uDrop",(((Sa=s.droplet)==null?void 0:Sa.x)??0)/b,(((Ea=s.droplet)==null?void 0:Ea.r)??0)/b,(((ka=s.droplet)==null?void 0:ka.k)??0)/b);const yt=s.droplets,Xo=yt?Math.min(Ya.length,yt.length):0;M("uDropCount",Xo);for(let g=0;g<Xo;g++)M(Ya[g],yt[g].x/b,yt[g].y/b,yt[g].r/b,yt[g].k/b);const W=s.blob;M("uBlob",((W==null?void 0:W.x)??0)/b,((W==null?void 0:W.y)??0)/b,((W==null?void 0:W.hx)??0)/b,((W==null?void 0:W.hy)??0)/b),M("uBlobShape",((W==null?void 0:W.r)??0)/b,((W==null?void 0:W.k)??0)/b),M("uBlobNeck",(((Ta=W==null?void 0:W.neck)==null?void 0:Ta.x)??0)/b,(((Ra=W==null?void 0:W.neck)==null?void 0:Ra.w)??0)/b),M("uBlobFade",((Ba=W==null?void 0:W.fade)==null?void 0:Ba.amount)??0,((Ca=W==null?void 0:W.fade)==null?void 0:Ca.reach)??.5);const ue=W==null?void 0:W.material;M("uBlobMat",_((ue==null?void 0:ue.frost)??0),Math.max(0,(ue==null?void 0:ue.blur)??0)/b,Math.max(.05,(ue==null?void 0:ue.bendCurve)??1.6),.35*Math.max(.05,(ue==null?void 0:ue.bendDepth)??1)),M("uBlobLine",Math.max(0,(ue==null?void 0:ue.borderWidth)??0)/b,_((ue==null?void 0:ue.borderAlpha)??0),ue?1:0,_((ue==null?void 0:ue.borderShade)??1));const So=(ue==null?void 0:ue.color)??s.color;M("uBlobLook",So[0],So[1],So[2],Math.max(0,(ue==null?void 0:ue.saturation)??((La=s.tune)==null?void 0:La.saturation)??1)),M("uBevel",Math.max(s.bevel,2));const ge=s.tune??{};M("uRim",.55*s.strength*(ge.rim??1)),M("uCaustic",.08*s.strength*(ge.caustic??1)),M("uInner",.1*s.strength*(ge.inner??1)),M("uTopRefl",.3*s.strength*(ge.reflection??1)),M("uTopBase",.02*s.strength*(ge.reflection??1)),M("uRimWidth",Math.max(.05,ge.rimWidth??1)),M("uFresnel",.02*(ge.fresnel??1));const at=s.reflection?_(s.reflection.height*ae.reach,ae.reachMin,Math.max(ae.reachMin,ae.reachMax)):0,Eo=Math.max(.01,ae.depth)*Math.max(1,Math.min(s.hx,s.hy,at||1/0))/b;M("uMirror",_(ae.line)*xe,ae.band*xe,Eo,_(ae.dim)),M("uSoft",Math.max(0,ae.soft)*at/b);const Kt=Math.max(ae.near+ae.mid+ae.far,.001);M("uSeen",ae.near/Kt,ae.mid/Kt,ae.far/Kt,Math.max(0,ae.gain)),M("uBounce",Math.max(0,ae.bounce),_(ae.tint)*Q),M("uFall",Math.max(.05,ae.fall)),M("uUnder",Math.max(0,ae.under),Math.max(ae.under+.001,ae.underFull)),M("uBendCurve",Math.max(.05,ge.bendCurve??1.6)),M("uEdgeBand",.35*Math.max(.05,ge.bendDepth??1)),M("uSaturation",Math.max(0,ge.saturation??1)),M("uFrostEdge",Math.max(.05,ge.frostEdge??1)),M("uShadow",s.shadow*s.strength),M("uShadowSoft",s.shadowSoftness),M("uShadowOffset",s.shadowOffset),M("uShadowFlush",s.shadowFlush?1:0),M("uSurface",...s.surface),M("uColor",...s.color),M("uEdgeClear",s.edgeClear),M("uBorder",...s.border??s.color);const _o=s.outline&&s.outline.alpha>0?Math.max(0,s.outline.width):0;M("uBorderWidth",s.border?(Math.max(0,s.borderWidth??1)+_o)/b:0),M("uOutline",...((Fa=s.outline)==null?void 0:Fa.color)??s.color,_o?_(s.outline.alpha):0),M("uOutlineWidth",_o/b),M("uBorderAlpha",_(s.borderAlpha??1));const{aim:co,mix:ho}=zo(s);M("uLightDir",Math.cos(co),Math.sin(co)),M("uLightMix",ho);const se=s.glow??no(t);M("uGlow",((se==null?void 0:se.x)??0)/b,((se==null?void 0:se.y)??0)/b,((se==null?void 0:se.r)??0)/b,Math.max(0,(se==null?void 0:se.amount)??0)),M("uGlowHalo",se!=null&&se.halo?se.halo.around==="blob"&&W?2:1:0,_(((Aa=se==null?void 0:se.halo)==null?void 0:Aa.amount)??0)),M("uGlowBlob",_((se==null?void 0:se.blob)??1));let Z=Ae.get(t);const uo=s.lightOf&&s.lightOf!==t?Ae.get(s.lightOf):void 0;if(uo)Z={...uo,x:uo.x+uo.sx-uo.bodyX-s.screenX,y:uo.y+uo.sy-s.screenY};else if(s.pointerLight!==!1){if(!Z){const Je=Ve(t);Z={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Je&&getComputedStyle(Je).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ae.set(t,Z)}Z.sx=s.screenX+s.bodyX,Z.sy=s.screenY,Z.hx=s.hx,Z.hy=s.hy,Z.bodyX=s.bodyX,Z.blob=W?{x:W.x,y:W.y,hx:W.hx,hy:W.hy}:null;const g=Z.press||Be.id!==-1&&Fo(t,Z)&&Ko(t);g!==Z.press&&(wt=!0,g&&(Z.x=Be.x-s.screenX,Z.y=Be.y-s.screenY,Z.onBlob=Lo(Z)&&(Math.abs(Be.x-Z.sx)>Z.hx||Math.abs(Be.y-Z.sy)>Z.hy))),Z.press=g}const Wo=Z?Do(Z,s):null;Wo?M("uLight",Wo[0]/b,Wo[1]/b,Wo[2]/b,Wo[3]):M("uLight",0,0,1,0);const Jt=t.button===!0&&Qt.on?Oe.get(t):void 0,ea=Jt?Math.min(J,Jt.length/Ce):0;M("uNearCount",ea),ea&&M("uNearFade",Math.max(.01,Qt.lightFade));for(let g=0;g<ea;g++){const Je=tt[g];for(let qe=0;qe<Je.length;qe++){const ht=g*Ce+qe*4;M(Je[qe],Jt[ht],Jt[ht+1],Jt[ht+2],Jt[ht+3])}M(Xe[g],Jt[g*Ce+Ce-2],Jt[g*Ce+Ce-1])}if(F&&v.sent.length===De.length&&De.every((g,Je)=>g===v.sent[Je]))return;v.sent=De.slice(),(o.width<X||o.height<L)&&(o.width=Math.max(o.width,X),o.height=Math.max(o.height,L)),e.viewport(0,0,X,L),e.activeTexture(e.TEXTURE0),P&&oe?P.held=B(P.back,oe.back.canvas,!0,ie):e.bindTexture(e.TEXTURE_2D,(P==null?void 0:P.back.tex)??it.back),e.activeTexture(e.TEXTURE1),P&&(oe!=null&&oe.front)&&ee?B(P.front,oe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ee&&(P==null?void 0:P.front.tex)||it.front),D&&Me?([D.pic,D.was]=[D.was,D.pic],e.activeTexture(e.TEXTURE5),B(D.next,le.canvas,!0)):D&&(e.activeTexture(D.since?e.TEXTURE5:e.TEXTURE2),B(D.since?D.next:D.pic,le.canvas,!0)),he!=null&&he.since&&(_e>=1?me(he):Gt(he,_e,X,L)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(he==null?void 0:he.pic.tex)||it.back),Co();const ba=m&&!(W!=null&&W.material)?Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,ge.frostEdge??1))*z:0,_t=ba>=Rt.sigma&&4*s.hx*s.hy*z*z>=Rt.area?Math.min(Rt.most,Math.floor(ba/Rt.texel)):0,va=_t>=2?Math.ceil(X/_t)+1:0,ya=_t>=2?Math.ceil(L/_t)+1:0;if(_t>=2&&mo(va,ya)){const g=1/(_t*fe.w),Je=1/(_t*fe.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,it.front),e.bindFramebuffer(e.FRAMEBUFFER,fe.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,va,ya),e.uniform4f(pt,1,_t,g,Je),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,X,L),e.bindTexture(e.TEXTURE_2D,fe.tex),e.uniform4f(pt,2,_t,g,Je),gt=2}else gt&&(e.uniform4f(pt,0,1,0,0),gt=0);const st=ct(s,z,X,L,ea,!!(se!=null&&se.halo));st&&(e.enable(e.SCISSOR_TEST),e.scissor(st.x,L-st.y-st.h,st.w,st.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,X,L),st?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(o,st.x,o.height-L+st.y,st.w,st.h,st.x,st.y,st.w,st.h)):t.ctx.drawImage(o,0,o.height-L,X,L,0,0,X,L),(Na=t.drawn)==null||Na.call(t)},Ht=new Set,re=t=>{let a=!1;for(const r of[...Ht])r(t)?a=!0:Ht.delete(r);return a};let ro=!1,io=0;const Zo=t=>{const a=io?Math.min((t-io)/1e3,.03333333333333333):.016666666666666666;io=t,ro=re(a),ro?requestAnimationFrame(Zo):io=0},vo=()=>{ro||!Ht.size||(ro=!0,requestAnimationFrame(Zo))};let Yt=0,Ut=0;const Oo=t=>{if(Yt=0,Ct)return;const a=Ut?Math.min((t-Ut)/1e3,1/30):1/60;Ut=t;const r=eo.matches,i=pe.active&&!r?1:0,n=pe.mix;pe.mix+=(i-pe.mix)*Math.min(1,a*6),Math.abs(pe.mix-i)<.002&&(pe.mix=i);const h=pe.moved||pe.mix!==n;pe.moved=!1;let s=pe.mix!==i;Ie=kt||s,re(a)&&(s=Ie=!0);const v=[];let C=!1,z=!1,X=Ft;Ft=!1;for(const L of lt){const b=L.step(a,r),m=Qo(L,a,r),F=b||m,P=Ao(L,a,r),oe=Jo(L,a,r),ee=P||oe;(F||ee)&&(s=Ie=!0);const V=L.button===!0;V&&L.visible!==Ot.has(L)&&(X=!0);let ie=$e.delete(L);if(!L.visible)continue;const Q=L.repaint===!0;if(L.around==="changed"){const xe=ce.get(L);xe&&C?z=!0:(L.around=void 0,xe&&(C=ie=xe.due=!0))}if(F||ee||L.dirty||Q||h||ie){const xe=!(F||ee||L.dirty||Q||h),O=L.dirty;L.dirty=!1,L.repaint=!1;const D=!(F||ee||O||Q);V?v.push({v:L,refresh:O,repaint:F||O||Q,kept:xe,lightOnly:D}):bo(L,O,F||O||Q,void 0,xe,D)}}if(v.length||X){const L=new Map;for(const F of v)L.set(F.v,F.v.lens(F.refresh));const{changed:b,regrouped:m}=dt(L);for(const F of v)bo(F.v,F.refresh,F.repaint||m.has(F.v),L.get(F.v),F.kept,F.lightOnly&&!b.has(F.v)&&!m.has(F.v));for(const F of b)F.visible&&!v.some(P=>P.v===F)&&bo(F,!1,m.has(F),L.get(F))}if(wt&&(s=!0),wt=!1,s)for(const L of ve)L.busy=!0;if(ve.length=0,kt=s,s)Y();else{Yt||(Ut=0);let L=!1;for(const[b,m]of ce)m.busy&&(m.busy=!1,m.due=!0,m.at=0,b.repaint=!0,L=!0);L&&Y()}($e.size||z)&&Y()},Y=()=>{!Yt&&!Ct&&(Yt=requestAnimationFrame(Oo))},jt=()=>{for(const t of lt)t.dirty=!0;Y()},bt=120,be={at:0,timer:0,boxes:new Set,beside:new Set},yo=()=>{const t=bt-(performance.now()-be.at);if(t>1){be.timer=window.setTimeout(yo,t);return}be.timer=0,be.boxes.clear();let a=!1;for(const r of be.beside)lt.has(r)&&(r.around="changed",a=!0);be.beside.clear(),a&&Y()};window.addEventListener("scroll",t=>{const a=t.target instanceof Element?t.target:null;if(!(!a||!ce.size)){if(!be.boxes.has(a)){be.boxes.add(a);let r;for(const[i,n]of ce){if(!i.visible||!n.w||be.beside.has(i)||a.contains(i.canvas))continue;r??(r=a.getBoundingClientRect());const h=i.canvas.getBoundingClientRect();r.right>h.left-n.reach&&r.left<h.right+n.reach&&r.bottom>h.top-n.reach&&r.top<h.bottom+n.reach&&(be.beside.add(i),i.around="moving")}}be.at=t.timeStamp,be.timer||(be.timer=window.setTimeout(yo,bt))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(pe.x=t.clientX,pe.y=t.clientY,pe.active=!0,pe.moved=!0,Y())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{pe.active=!1,pe.moved=!0,Y()}),window.addEventListener("pointerdown",t=>{var h;if(t.button!==0||eo.matches||!(t.target instanceof Node)||ca.has(t))return;let a=null,r=null;for(const s of lt){const v=Ve(s);if(!(s.pull!==!0||!v||!v.contains(t.target)||v.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((h=ut.get(s))!=null&&h.by)return;(!r||r.contains(v))&&(a=s,r=v)}}if(!a||!r)return;const i=No(a);if(!i.moved){const s=getComputedStyle(r).translate;i.own=!s||s==="none"?null:s.split(" ")}const n=et(r,i);i.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:n.x,cy:n.y,lastX:n.x,lastY:n.y,size:Math.max(r.offsetWidth,r.offsetHeight)},i.driftX=i.driftY=0,a.held=!0,Y()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{var a;for(const r of ut.values())((a=r.by)==null?void 0:a.id)===t.pointerId&&(r.by.nowX=t.clientX,r.by.nowY=t.clientY,Y())},{passive:!0,capture:!0});const Io=t=>{var a;for(const[r,i]of ut)((a=i.by)==null?void 0:a.id)===t.pointerId&&(Po(r,i),Y())};window.addEventListener("pointerup",Io,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Io,{passive:!0,capture:!0});const lo=()=>{pe.moved=!0,Y()};window.addEventListener("pointermove",t=>{t.pointerId===Be.id&&(Be.x=t.clientX,Be.y=t.clientY,Be.over=t.target,lo())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{t.button!==0||ca.has(t)||(Be.x=t.clientX,Be.y=t.clientY,Be.over=t.target,Be.id=t.pointerId,lo())},{passive:!0,capture:!0});const qt=t=>{if(t.pointerId===Be.id){Be.id=-1;for(const a of Ae.values())a.press=!1;lo()}};window.addEventListener("pointerup",qt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",qt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||ca.has(t)||!(t.target instanceof Node))return;const a=t.target instanceof Element?t.target.closest(ke):null,r=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let i=null,n=null;for(const s of lt){const v=Ve(s);!v||v.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(s.button===!0?!(s.pressArea??v).contains(t.target):!r||s.choices===!1||!s.visible||!v.contains(r))||(!n||n.contains(v))&&(i=s,n=v)}const h=i&&so(i,t.clientX,t.clientY,i.button===!0?void 0:r??void 0);h&&(h.by=t.pointerId)},{passive:!0,capture:!0});const Vt=t=>{for(const a of ft.values())a.by===t.pointerId&&(a.by=-1,Y())};window.addEventListener("pointerup",Vt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vt,{passive:!0,capture:!0});const Uo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(const v of ft.values())v.key=!1;return Y()}const r=document.activeElement;if(!r)return;const i=r.closest(ke),n=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null;let h=null,s=null;for(const v of lt){const C=Ve(v);if(!(!C||C.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(v.button===!0){if(!r.contains(v.canvas))continue;const z=so(v);z&&(z.key=!0)}else n&&v.choices!==!1&&v.visible&&C.contains(n)&&(!s||s.contains(C))&&(h=v,s=C)}if(h&&n){const v=n.getBoundingClientRect(),C=so(h,v.left+v.width/2,v.top+v.height/2,n);C&&(C.key=!0)}Y()};window.addEventListener("keydown",Uo,!0),window.addEventListener("keyup",Uo,!0),window.addEventListener("focusout",()=>{for(const t of ft.values())t.key=!1;Y()},!0);const Mo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;const r=document.activeElement;for(const[i,n]of Ae){const h=a&&!n.free&&!!r&&r.contains(i.canvas);h&&!n.key&&!n.press&&(n.x=n.bodyX,n.y=0),n.key=h}Y()};return window.addEventListener("keydown",Mo,!0),window.addEventListener("keyup",Mo,!0),window.addEventListener("focusout",()=>{for(const t of Ae.values())t.key=!1;Y()},!0),new MutationObserver(jt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(jt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",jt),window.addEventListener("resize",jt,{passive:!0}),o.addEventListener("webglcontextlost",()=>{Ct=!0;for(const t of lt)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,a]of ut){const r=Ve(t);t.held=!1,r&&a.moved&&(r.style.translate=""),r&&a.scaled&&(r.style.scale="")}ut.clear(),vo(),sa=void 0}),{add:t=>{lt.add(t),Ft=!0,Y()},remove:t=>{lt.delete(t),Ae.delete(t),ft.delete(t),t.button===!0&&(Ft=!0,Y()),Oe.delete(t),Ot.delete(t),t.near=void 0;const a=ut.get(t);if(a){ut.delete(t),t.held=!1;const n=Ve(t);n&&a.moved&&(n.style.translate=""),n&&a.scaled&&(n.style.scale="")}const r=ce.get(t);r&&(ce.delete(t),$e.delete(t),clearTimeout(r.timer),e.deleteTexture(r.pic.tex),e.deleteTexture(r.was.tex),e.deleteTexture(r.next.tex));const i=ne.get(t);i&&(ne.delete(t),e.deleteTexture(i.back.tex),e.deleteTexture(i.front.tex))},wake:Y,light:(t,a)=>{t.button===!0||a!=null&&a.press?so(t,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&t.button!==!0,a==null?void 0:a.brief):so(t,void 0,void 0,(a==null?void 0:a.on)??Ve(t)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:t=>{var a,r;return(((a=ft.get(t))==null?void 0:a.glow.x)??0)>.004||(((r=Ae.get(t))==null?void 0:r.glow.x)??0)>.004},drive:t=>(Ht.add(t),Ct?vo():Y(),()=>void Ht.delete(t)),resolveColor:ao}}let sa;function ss(){return typeof window>"u"?null:(sa===void 0&&(sa=Ns()),sa)}const ja=1.08,Ps=1.04,qa=.08,zs=6,Ds=.25,pa=new WeakMap,Ws=o=>{var e;return(e=pa.get(o))==null?void 0:e()},Va=.16,Ka=.15,aa={x:24,y:20},Ho={amount:.5,in:30,out:5,even:4,back:12},na={after:120,apart:50};let Ja=0,ns=0;function Os(o,e){const l=()=>{const u=Math.max(Ja,ns+na.after)-performance.now();if(u>0)return o(window.setTimeout(l,u));Ja=performance.now()+na.apart,o(0),e()};o(window.setTimeout(l,na.after))}const ha=24,ua=128,Is=`
${Ts}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function ga(o,e){if(Object.is(o,e))return!0;if(Array.isArray(o)&&Array.isArray(e))return o.length===e.length&&o.every((c,d)=>ga(c,e[d]));if(!Pe.isValidElement(o)||!Pe.isValidElement(e)||o.type!==e.type||o.key!==e.key)return!1;const l=o.props,u=e.props;for(const c of new Set([...Object.keys(l),...Object.keys(u)])){const d=l[c],x=u[c];if(c==="children"){if(!ga(d,x))return!1}else if((c==="icon"||(d===null||typeof d!="object")&&typeof d!="function"||(x===null||typeof x!="object")&&typeof x!="function")&&!Object.is(d,x)&&!(typeof d=="function"&&typeof x=="function"))return!1}return!0}function $s(o){return Pe.useSyncExternalStore(Es,()=>ks(o),()=>o??"default")}function Us({children:o}){const[e,l]=Pe.useState({look:o,turn:0}),u=Array.isArray(o);if(!u&&!ga(e.look,o)&&l({look:o,turn:e.turn+1}),u)return Fe.jsx(Fe.Fragment,{children:o.map((c,d)=>Fe.jsx(Us,{children:c},d))});if(e.turn===0||o===null||o===void 0||typeof o=="boolean")return Fe.jsx(Fe.Fragment,{children:o});if(typeof o=="string"||typeof o=="number"){const c=String(o);return Fe.jsxs(Fe.Fragment,{children:[Fe.jsx("span",{"aria-hidden":!0,children:Array.from(c,(d,x)=>Fe.jsx("span",{"data-glass-letter":"",style:{"--glass-c":x},children:d},x))},e.turn),Fe.jsx("span",{className:"sr-only",children:c})]})}return Fe.jsx("span",{"data-glass-in":"",style:{display:"inline-flex"},children:o},e.turn)}const da="duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";function Gs({word:o,shown:e,keep:l=!1,children:u}){const c=Pe.useRef(null),d=Pe.useRef(null),[x,y]=Pe.useState();if(Pe.useLayoutEffect(()=>{const f=c.current,w=d.current;if(!f)return;const B=()=>{const U=parseFloat(getComputedStyle(f).width),q=w?parseFloat(getComputedStyle(w).width):0;U>0&&(q>0||!w)&&y(te=>te&&te.word===U&&te.icon===q?te:{word:U,icon:q})};B();const A=new ResizeObserver(B);return A.observe(f),w&&A.observe(w),()=>A.disconnect()},[l]),l){const f=`max(var(--glass-open, 0), ${e?1:0})`;return Fe.jsxs("span",{className:"inline-flex items-center",children:[u,Fe.jsx("span",{"aria-hidden":!e,className:`block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${da}`,style:x?{width:`calc(${x.word}px * ${f})`,opacity:f}:{maxWidth:`calc(999px * ${f})`,opacity:f},children:Fe.jsx("span",{ref:c,className:"block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",children:o})})]})}const T=x||e?"":"w-0",S=`col-start-1 row-start-1 transition-opacity ${da}`;return Fe.jsxs("span",{className:`relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${da}`,style:{width:x&&(e?x.word:x.icon)},children:[Fe.jsx("span",{"aria-hidden":!e,className:`block ${S} ${T}`,style:{opacity:e?1:0},children:Fe.jsx("span",{ref:c,className:"block w-max whitespace-nowrap",children:o})}),Fe.jsx("span",{ref:d,"aria-hidden":e,className:`flex w-max items-center justify-self-start ${S}`,style:{opacity:e?0:1},children:u})]})}const fa=new WeakSet;function Hs(o){const e=ss();if(!e||fa.has(o))return;fa.add(o);const l=new Map;let u=0;e.drive(c=>{let d=!1;const x=o.querySelectorAll("[data-glass-host]");for(const y of o.matches("[data-glass-host]")?[o,...x]:x){const T=y.getBoundingClientRect(),S=`${T.left.toFixed(2)}|${T.top.toFixed(2)}|${T.width.toFixed(2)}|${T.height.toFixed(2)}`;S!==l.get(y)&&(l.set(y,S),y.dispatchEvent(new Event("glass-measure")),d=!0)}return u=d?0:u+c,u<.25&&o.isConnected?!0:(fa.delete(o),!1)})}function Xs(){return Fe.jsx("style",{href:"liquid-glass",precedence:"default",children:Is})}function Ys({material:o="clear",droplet:e="none",tint:l=.6,blur:u=0,backdrop:c,live:d=!1,slack:x=0,except:y,trigger:T,disabled:S=!1,swell:f=!0,pulse:w,pulseHold:B,pull:A=!0,restHeight:U,optics:q}){const te=Pe.useRef(null),de=Pe.useRef(e);de.current=e;const R=Math.max(0,typeof x=="number"?x:x.x??0),I=Math.max(0,typeof x=="number"?x:x.y??0),Se=typeof x=="object"&&!!x.fixedWidth,p=Pe.useRef({tint:l,blur:u,optics:q,restHeight:U});p.current={tint:l,blur:u,optics:q,restHeight:U};const ne=Pe.useRef(null);Pe.useEffect(()=>{var N;return(N=ne.current)==null?void 0:N.call(ne)},[e,l,u,q,U]);const le=Pe.useRef(null),ve=Pe.useRef(B);ve.current=B;const ce=Pe.useRef(null),ye=Pe.useRef(e);Pe.useEffect(()=>{var k;const N=ye.current;ye.current=e,N!==e&&N!=="none"&&e!=="none"&&((k=ce.current)==null||k.call(ce))},[e]);const $e=Pe.useRef(w);return Pe.useEffect(()=>{var N;Object.is($e.current,w)||($e.current=w,(N=le.current)==null||N.call(le))},[w]),Pe.useEffect(()=>{const N=te.current,k=N==null?void 0:N.parentElement,ze=N==null?void 0:N.getContext("2d"),H=S?null:ss();if(!N||!k||!ze||!H)return;const Ee=o==="clear";let $=0,G=0,Ge=!1,me=null,Gt=null,nt=[1,1,1],rt=[[1,1,1],[1,1,1]],Ie=null,kt=1,it=null,Tt=!1,Ue=1,Rt=!1,pt=!1,gt=!1,fe=!1,mo=!1;const E={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Zt={x:0,v:0},De={x:0,v:0},Ze={x:0,v:0},Bt={x:1,v:0},M={x:0,v:0};let we=[];const Co=[],Vo=(J,tt,Xe,Ce)=>{const Ye=`${tt.toFixed(1)}|${Xe.toFixed(3)}|${Ce.toFixed(3)}`;if(Co[J]===Ye)return;Co[J]=Ye;const ot=we[J].el.style;ot.setProperty("--glass-drop-x",`${tt.toFixed(1)}px`),ot.setProperty("--glass-drop-size",Xe.toFixed(3)),ot.setProperty("--glass-drop-out",Ce.toFixed(3))};let lt=0,eo=0,Ct=0,to=0;const xt=[];let oo=0,Lt=0,ao=0,pe=!1;const Be=()=>{pe=!1,fe?(De.v+=aa.x,Ze.v+=aa.y):ao=Va};let Ae=0,wt=0,Ve="",Lo="",Fo="";const Ko=J=>{Ve!==J&&(Ve=J,J?k.style.setProperty("--glass-bend",J):k.style.removeProperty("--glass-bend"))},Ao=()=>1+2*zs/Math.max($,1),ke={canvas:N,ctx:ze,dirty:!0,visible:!1,button:f,pull:A&&f,grow:1,step:(J,tt)=>{if(tt){Zt.x=De.x=Ze.x=Zt.v=De.v=Ze.v=0,M.x=Ge&&de.current==="apart"?1:0,M.v=0;for(const Te of xt)Te.x=M.x,Te.v=0;return oo=M.x?0:1,wt=fe?1:0,Lt=ao=Ae=0,pe=!1,Ko(""),Bt.x=1,ke.grow=1,Ue!==1&&(ke.dirty=!0),Ue=1,!1}const Xe=Lt>0;Lt=Math.max(0,Lt-J);const Ce=ao>0;ao=Math.max(0,ao-J);const Ye=fe||Xe||Ce?1:0,ot=gt||f&&ke.held===!0||Xe,Oe=ot?Math.min(ja,Ao()):Ye?Math.min(Ps,Ao()):1,Ot=Et(Zt,ot?1:0,Pt.press,J),Ft=Et(De,Ye,Pt.hoverX,J),po=Et(Ze,Ye,Pt.hoverY,J),go=Et(Bt,Oe,Pt.press,J),Ke=de.current==="apart"&&ke.visible&&!gt,dt=we.length>0;let It=Ge?Et(M,Ke?1:0,dt?Ke?Pt.budBody:Pt.budIn:Ke?Pt.dropletOut:Pt.dropletIn,J):!1;to=dt&&Ke?to+J:0;for(let Te=0;Te<we.length;Te++){const ct=Ke&&to>=zt.wait+(Te?zt.lead+(Te-1)*zt.stagger:0);(Et(xt[Te]??(xt[Te]={x:0,v:0}),ct?1:0,ct?Pt.budOut:Pt.budIn,J)||Ke&&!ct)&&(It=!0)}oo=_(oo+(Ke?-1:1)*J*12),pe&&(Ke||M.x<Ka)&&Be(),Ae=_(Ae+((Xe?1:0)-Ae)*Math.min(1,J*(Xe?Ho.in:Ho.out))),!Xe&&Ae<.004&&(Ae=0),wt=_(wt+(Ye-wt)*Math.min(1,J*(Ye>wt?Ho.even:Ho.back)));const xo=Ae*Ho.amount*2*qa;Ko(Ae?`${(1+xo*(De.x-wt)*G/Math.max($,1)).toFixed(4)} ${(1+xo*(Ze.x-wt)).toFixed(4)}`:""),ke.grow=Bt.x;const wo=1-Ue>.004;return Ue=wo?Ue+(1-Ue)*Math.min(1,J*14):1,Ot||Ft||po||go||It||Xe||Ce||pe||Ae>0||wo||Ee&&d&&ke.visible},lens:J=>{var z,X,L,b;if(J){$=k.offsetWidth,G=k.offsetHeight;const m=getComputedStyle(k),F=O=>O.endsWith("%")?Math.min($,G)*parseFloat(O)/100:parseFloat(O)||0,P=F(m.borderTopLeftRadius);me=P>=Math.min($,G)/2-.5?null:P;const oe=[P,F(m.borderTopRightRadius),F(m.borderBottomRightRadius),F(m.borderBottomLeftRadius)];Gt=me!==null&&oe.some(O=>Math.abs(O-P)>.01)?oe:null;const ee=Ge,V=de.current==="none"?[]:[...k.children].filter(O=>O.hasAttribute("data-glass-drop"));Ge=V.length>0;const ie=V.length===1?V[0].dataset.glassDrop:"",Q=ie==="above"||ie==="beside";we=V.length>1||Q?V.map(O=>({x:O.offsetLeft+k.clientLeft+O.offsetWidth/2-$/2,y:O.offsetTop+k.clientTop+O.offsetHeight/2-G/2,r:O.offsetWidth/2,el:O})).sort((O,D)=>O.x-D.x).slice(0,4):[],Co.length=0,lt=we.length>1?Math.max(0,$/2-(we[0].x-we[0].r-Math.max(0,we[1].x-we[1].r-we[0].x-we[0].r))):0,eo=ie==="above"?Math.max(0,-G/2-(we[0].y-we[0].r)):0,Ct=ie!=="beside"?0:we[0].x<0?-Math.max(0,-$/2-(we[0].x-we[0].r)):Math.max(0,we[0].x+we[0].r-$/2),Ge!==ee&&H.wake();const xe=H.resolveColor(Cs(k.parentElement));if(nt=[xe[0],xe[1],xe[2]],Ee){const O=p.current.optics,D=.2126*nt[0]+.7152*nt[1]+.0722*nt[2],Me=(O==null?void 0:O.tintColor)||getComputedStyle(k).getPropertyValue("--glass-tint").trim()||(D>.5?"":((z=O==null?void 0:O.dark)==null?void 0:z.tintColor)??""),he=Me?H.resolveColor(Me):null,_e=he?[he[0],he[1],he[2]]:D>.5?[1,1,1]:[0,0,0],je=.2126*_e[0]+.7152*_e[1]+.0722*_e[2]>.5?"light":"dark";k.dataset.glassTone!==je&&(k.dataset.glassTone=je),Tt=je==="dark",rt=[_e,_e];const K=Tt?{...O,...O==null?void 0:O.dark}:O,j=K!=null&&K.borderColor&&(K.borderAlpha??0)>0?H.resolveColor(K.borderColor):null;Ie=j?[[j[0],j[1],j[2]],[j[0],j[1],j[2]]]:null,kt=j?_(((K==null?void 0:K.borderAlpha)??0)*j[3]):1;const We=((K==null?void 0:K.outlineAlpha)??0)>0?H.resolveColor((K==null?void 0:K.outlineColor)||"#000000"):null;it=We?{color:[We[0],We[1],We[2]],alpha:_(((K==null?void 0:K.outlineAlpha)??0)*We[3])}:null,Ue=1,pt=!0}else{const O="glassReady"in k.dataset,D=k.style.transition;k.style.transition="none",O&&delete k.dataset.glassReady;const Me=getComputedStyle(k),he=H.resolveColor(Me.backgroundColor),_e=Me.borderTopStyle==="solid"&&parseFloat(Me.borderTopWidth)||0,je=H.resolveColor(Me.borderTopColor),K=Me.backgroundImage!=="none"||Me.borderTopStyle!=="solid"&&Me.borderTopStyle!=="none";O&&(k.dataset.glassReady="",getComputedStyle(k).backgroundColor),k.style.transition=D;const j=Ro(nt,[he[0],he[1],he[2]],he[3]),We=_e>0&&je[3]>.02?Ro(j,[je[0],je[1],je[2]],je[3]):null;Rt=K||he[3]<.02&&!We;const Re=pt?Ro(rt[0],rt[1],Ue):j,vt=pt&&Ie?Ro(Ie[0],Ie[1],Ue):We??j,mt=pt&&(Re.some((At,Xt)=>Math.abs(At-j[Xt])>.004)||!!Ie!=!!We);rt=[Re,j],Ie=We?[vt,We]:null,Ue=mt?0:1,pt=!0,mt&&H.wake()}}if($<2||G<2)return null;if(Rt)return mo&&(mo=!1,delete k.dataset.glassReady),null;const tt=_(Zt.x,-.12,1.15),Xe=Math.max(.5,Bt.x),Ce=Qe(1,Math.min(ja,Ao()),tt)/Xe,Ye=G*qa/Xe,ot=we.length>0,Oe=Ge?_(M.x,0,ot?1.2:1.06):0,Ot=ot?lt*Oe:G*(1+Ds)*Oe,Ft=eo*(1-Oe),po=Math.abs(Ct)*(1-Oe),go=Math.sign(Ct),Ke=Math.max(1,p.current.restHeight??G),dt=G/2*Ce+Ye*Ze.x,It=($/2-G/2)*Ce+Ye*Qe(De.x-Ze.x,De.x*.5,Dt(0,.15,Oe)),xo=ot?Math.ceil((we[we.length-1].x-($/2-lt))*zt.overshoot)+2:0,wo=Math.max($/2*Ce+Ye*De.x,!ot&&Oe>.001?It+dt:0),Te=((X=ke.pulled)==null?void 0:X.sx)??1,ct=((L=ke.pulled)==null?void 0:L.sy)??1,bo=Te===1&&ct===1?0:Math.max($,G)<=Le.smallUntil?Le.smallStretchMax:Le.stretchMax,Ht=f?Math.ceil(as(G)/4)+3:0,re=p.current.optics,ro=((re==null?void 0:re.shadow)??1)>0,io=(f?34:34*.6)*Math.max(.05,(re==null?void 0:re.shadowSoftness)??1)*1.5,Zo=((f?22:22*.5)*Math.max(0,(re==null?void 0:re.shadowOffset)??1)*1.6+io)/Yo,vo=ro&&((re==null?void 0:re.shadowSoftness)??1)>1?Math.ceil(Ke*io/Yo)+8:0,Yt=(re==null?void 0:re.bendMode)!=="bezel"?0:re.bendDepth===void 0?Math.min(.3*Math.min($,G),36):_(re.bendDepth)*Math.min($,G)/2,Ut=Yt>0?{depth:Yt,bend:((re==null?void 0:re.refraction)??2)*.5*Yt,zoom:re==null?void 0:re.zoom,split:.2*Math.max(0,(re==null?void 0:re.dispersion)??.6),shine:re==null?void 0:re.rimShine}:void 0,Oo=Ut&&Ut.bend<0?Math.ceil(-Ut.bend)+2:0,Y=Math.max(8,Math.ceil(wo*(1+bo)-$/2+2),Ht,xo,vo,Oo,Ct?Math.ceil(Math.abs(Ct))+10:0),jt=Math.max(10,Math.ceil(dt*(1+bo)-G/2+2),Ht,Math.ceil(vo/3),Oo,eo?Math.ceil(eo)+10:0),bt=Math.max(ro?Math.round(Ke*Math.max(.8,Zo+.08)+4)+(vo?8:0):jt,Oo),be=jt+(R>0||I>0?(ha-(Math.ceil(G)+jt+bt)%ha)%ha:0),yo=R>0&&!Se?(ua-(Math.ceil($)+2*Y)%ua)%ua:0,Io=`${Y+$/2}px ${be+G/2}px`,lo=Te===1&&ct===1?"":`${(1/Te).toFixed(6)} ${(1/ct).toFixed(6)}`;(lo!==Lo||lo&&Io!==Fo)&&(N.style.transformOrigin=Fo=Io,N.style.scale=Lo=lo);const qt=k.getBoundingClientRect(),Vt=_(Zt.x),Uo=Ke/Yo,Mo=Qe(Yo*.42,62,Vt),t=me===null?999:me*(dt/(G/2)),a=Gt?Gt.map(m=>m*(dt/(G/2))):void 0,{tint:r,blur:i,optics:n}=p.current,h=Math.max(_((n==null?void 0:n.light)??1,0,3),1e-4),s=G*.34*ct*Dt(0,.15,Oe)*(1-Dt(.8,1,Oe)),v=Math.hypot(dt*ct,Ot*Ce*Te/2)-dt*ct,C=ot?we.flatMap((m,F)=>{var ie;const P=Math.min(((ie=xt[F])==null?void 0:ie.x)??0,1+zt.overshoot),oe=Qe(zt.seed,1,Dt(0,Math.min(1,zt.grown+F*zt.grownStep),P)),ee=Qe(Qe(we[0].x,m.x,_(zt.from)),m.x,P);if(Vo(F,ee-m.x,oe,_(P)),P<=.001)return[];const V=Ke*zt.softness*Dt(0,.15,P)*(1-Dt(.8,1,P));return[{x:ee,y:m.y+Ft/2,r:m.r*oe,k:V*(1-.6*oo)}]}):void 0;return{left:-Y-k.clientLeft,top:-be-k.clientTop,width:$+2*Y+yo,height:G+be+bt,unit:Uo,cx:Y+$/2,cy:be+G/2-Ft/2,hx:(($/2-Ot/2)*Ce+Ye*De.x)*Te+po/2,hy:dt*ct+Ft/2,radius:t,corners:a,bodyX:-Ot/2*Ce*Te+go*po/2,droplets:C,droplet:!ot&&Oe>.001?{x:It*Te,r:dt*ct,k:Qe(s,Math.min(s,4*v),oo)}:void 0,bevel:(me===null?Mo:Math.min(Mo,t/Uo*1.2))*Math.max(.05,(n==null?void 0:n.bevel)??1),band:me===null||Ge?void 0:Mo*.35*Math.max(.05,(n==null?void 0:n.bendDepth)??1),shadow:.12*Qe(.55,1,Vt)*Math.max(0,(n==null?void 0:n.shadow)??1)/h,shadowSoftness:34*Qe(.6,1,Vt)*Math.max(.05,(n==null?void 0:n.shadowSoftness)??1),shadowOffset:22*Qe(.5,1,Vt)*Math.max(0,(n==null?void 0:n.shadowOffset)??1),shadowFlush:n==null?void 0:n.shadowFlush,strength:h,tune:n&&{rim:n.rim,rimWidth:n.rimWidth,fresnel:n.fresnel,inner:n.inner,reflection:n.reflection,caustic:n.caustic,mirror:n.mirror,bendCurve:n.bendCurve,bendDepth:n.bendDepth,saturation:n.saturation,frostEdge:n.frostEdge},color:Ro(rt[0],rt[1],Ue),border:Ie?Ro(Ie[0],Ie[1],Ue):void 0,borderAlpha:Ee?kt:void 0,borderWidth:Ee?n==null?void 0:n.borderWidth:void 0,outline:Ee&&it?{...it,width:Math.max(0,(n==null?void 0:n.outlineWidth)??1)}:void 0,surface:nt,edgeClear:.2,cursorLight:(n==null?void 0:n.cursorLight)??!0,pointerLight:!0,reflection:Ee?{height:Ke,live:d,paint:(m,F)=>{const P=k.getBoundingClientRect(),oe={left:P.left+(P.width-$)/2-Y,top:P.top+(P.height-G)/2-be,width:$+2*Y+yo,height:G+be+bt};ys(m,(c?k.closest(c):null)??document.body,oe,F,{skip:ee=>ee===k||ee.hasAttribute("data-glass-skip")||!!y&&ee.matches(y),onStale:He})}}:void 0,refraction:Ee?{paint:m=>{m.translate(Y,be);const F=Rs(nt),P=F!==E.fill;E.fill=F,m.fillStyle=F,m.fillRect(-Y,-be,$+2*Y+yo,G+be+bt);const oe=(c?k.closest(c):null)??document.body,ee=k.getBoundingClientRect(),V=ee.left+(ee.width-$)/2,ie=ee.top+(ee.height-G)/2,Q=m.canvas,xe=`${Q.width}:${Q.height}:${Math.round(V*2)}:${Math.round(ie*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,O=performance.now();E.ctx||(E.ctx=E.canvas.getContext("2d"));const D={left:V-Y,top:ie-be,right:V+$+Y,bottom:ie+G+bt},Me=V-E.lx+scrollX-E.sx,he=ie-E.ly+scrollY-E.sy,_e=E.pinned.filter(ge=>{const at=ge.getBoundingClientRect();return at.width>0&&at.height>0&&at.right>D.left&&at.left<D.right&&at.bottom>D.top&&at.top<D.bottom}),je=scrollX===E.sx&&scrollY===E.sy?_e.every(ge=>E.painted.includes(ge)):E.rigid&&!_e.length&&!E.pins.some(ge=>ge.right>Me-Y&&ge.left<Me+$+Y&&ge.bottom>he-be&&ge.top<he+G+bt),K=!d&&je&&E.size===`${Q.width}:${Q.height}`&&Math.abs(Me)<.05&&Math.abs(he)<.05,j=m.getTransform(),We=xe!==E.key,Re=!d&&E.ex+E.ey>0&&je&&j.a===E.a&&j.d===E.d&&Me-Y>E.box.left-.05&&he-be>E.box.top-.05&&Me+$+Y<E.box.right+.05&&he+G+bt<E.box.bottom+.05,vt=E.scrolled;E.scrolled=!1,E.near!==ke.near&&(E.near=ke.near,E.stale=!0);const mt=O-E.at>(d?12:120),At=K&&vt,Xt=!!E.ctx&&(E.stale||(Re?P:We&&!K||mt&&!At));if(clearTimeout(E.timer),E.timer=0,E.ctx&&Xt){E.stale=!1,E.key=xe,E.at=O,E.size=`${Q.width}:${Q.height}`,E.lx=V,E.ly=ie,E.sx=scrollX,E.sy=scrollY;const ge=d?0:R,at=d?0:I,Eo=Math.round(ge*j.a),Kt=Math.round(at*j.d);E.ex=Eo,E.ey=Kt,E.a=j.a,E.d=j.d,E.e=j.e,E.f=j.f,E.box={left:-Y-ge,top:-be-at,right:$+Y+ge,bottom:G+bt+at};const _o={left:D.left-ge,top:D.top-at,right:D.right+ge,bottom:D.bottom+at};(E.canvas.width!==Q.width+2*Eo||E.canvas.height!==Q.height+2*Kt)&&(E.canvas.width=Q.width+2*Eo,E.canvas.height=Q.height+2*Kt);const co=E.ctx;co.setTransform(1,0,0,1,0,0),co.clearRect(0,0,E.canvas.width,E.canvas.height),co.setTransform(j.a,j.b,j.c,j.d,j.e+Eo,j.f+Kt);const ho={pinned:[],touched:!1,loose:!1};os(co,oe,{origin:{left:V,top:ie},region:_o,pinnedIn:D,skip:se=>{var Z;return se===k||se.hasAttribute("data-glass-skip")||!!((Z=ke.near)!=null&&Z.includes(se))||!!y&&se.matches(y)},onStale:()=>{E.stale=!0,ke.dirty=!0,H.wake()},found:ho}),E.pinned=ho.pinned,E.rigid=!ho.loose,E.painted=[],E.pins=[];for(const se of ho.touched?ho.pinned:[]){const Z=se.getBoundingClientRect();Z.width>0&&Z.height>0&&Z.right>D.left&&Z.left<D.right&&Z.bottom>D.top&&Z.top<D.bottom&&(E.painted.push(se),E.pins.push({left:Z.left-V,top:Z.top-ie,right:Z.right-V,bottom:Z.bottom-ie}))}}m.save(),m.setTransform(1,0,0,1,0,0);const yt=Re&&!Xt,Xo=yt?-Math.round(E.ex+E.a*Me+E.e-j.e):-E.ex,W=yt?-Math.round(E.ey+E.d*he+E.f-j.f):-E.ey;m.drawImage(E.canvas,Xo,W),m.restore(),(yt?!K||!vt&&O-E.at>na.after:At&&mt&&!Xt)&&Os(ge=>E.timer=ge,()=>{E.stale=!0,ke.repaint=!0,H.wake()});const ue=`${Q.width}:${Q.height}:${Xo}:${W}`,So=ue!==E.read;return E.read=ue,yt&&So&&(ns=O),Xt||P||So},refract:Qe(44,37,Vt)*Math.max(0,(n==null?void 0:n.refraction)??1),magnify:Math.max(0,(n==null?void 0:n.magnify)??0),dispersion:Math.max(0,(n==null?void 0:n.dispersion)??.12),blurCenter:Math.max(0,(n==null?void 0:n.clearBlur)??.35),blurEdge:Math.max(0,(n==null?void 0:n.clearBlurEdge)??2.2),frost:_(Tt?((b=n==null?void 0:n.dark)==null?void 0:b.tint)??r:r),blur:i,blurMix:n==null?void 0:n.frostMix,radial:(n==null?void 0:n.bendMode)==="radial"?.065*Math.max(0,(n==null?void 0:n.refraction)??1):void 0,bezel:Ut}:void 0,screenX:qt.left+qt.width/2,screenY:qt.top+qt.height/2,scale:qt.width/Math.max($*Te,.001)}},drawn:()=>{mo||(mo=!0,k.dataset.glassReady="")},lost:()=>{delete k.dataset.glassReady,ke.grow=1}},ft=()=>k.matches(":disabled, [aria-disabled='true']"),He=()=>{ke.dirty=!0,H.wake()};ne.current=He,ce.current=()=>{!f||k.matches(":disabled")||(Ge&&de.current==="merged"&&M.x>=Ka?pe=!0:Be(),He())},le.current=()=>{!f||k.matches(":disabled")||(fe&&(De.v+=aa.x,Ze.v+=aa.y),Lt=Math.max(0,ve.current??Va),H.light(ke),He())},pa.set(k,()=>{H.light(ke),He()});const so=()=>pa.delete(k),Jo=()=>{!f||ft()||(gt=!0,H.wake())},no=()=>{gt=!1,H.wake()},ut=J=>{!f||J.pointerType!=="mouse"||ft()||(fe=!0,He())},No=()=>{gt=!1,fe=!1,He()},et=(T?k.closest(T):null)??k;et!==k&&(ke.pressArea=et),et.addEventListener("pointerdown",Jo),et.addEventListener("pointerup",no),et.addEventListener("pointercancel",no),et.addEventListener("pointerenter",ut),et.addEventListener("pointerleave",No);const Po=new IntersectionObserver(([J])=>{ke.visible=J.isIntersecting,He()});Po.observe(k);const Qo=new ResizeObserver(He);Qo.observe(k),k.addEventListener("glass-measure",He);const zo=new MutationObserver(He);zo.observe(k,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});const Do=J=>{const tt=J.target instanceof Element?J.target:null;if(!tt)E.scrolled=!0;else if(tt.contains(k))E.stale=!0;else{const Xe=tt.getBoundingClientRect(),Ce=N.getBoundingClientRect();if(!(Xe.right>Ce.left&&Xe.left<Ce.right&&Xe.bottom>Ce.top&&Xe.top<Ce.bottom))return}ke.repaint=!0,H.wake()};return Ee&&addEventListener("scroll",Do,{passive:!0,capture:!0}),H.add(ke),()=>{H.remove(ke),clearTimeout(E.timer),ze.clearRect(0,0,N.width,N.height),Po.disconnect(),Qo.disconnect(),k.removeEventListener("glass-measure",He),zo.disconnect(),removeEventListener("scroll",Do,{capture:!0}),et.removeEventListener("pointerdown",Jo),et.removeEventListener("pointerup",no),et.removeEventListener("pointercancel",no),et.removeEventListener("pointerenter",ut),et.removeEventListener("pointerleave",No),delete k.dataset.glassReady,delete k.dataset.glassTone,k.style.removeProperty("--glass-bend");for(const J of we)for(const tt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])J.el.style.removeProperty(tt);N.style.scale="",ne.current=null,le.current=null,ce.current=null,so()}},[o,c,d,R,I,Se,y,T,S,f,A]),Fe.jsxs(Fe.Fragment,{children:[Fe.jsx(Xs,{}),Fe.jsx("canvas",{ref:te,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}export{Is as GLASS_CSS,da as GLASS_REVEAL,Ys as GlassLayer,Gs as GlassReveal,Xs as GlassStyles,Us as GlassSwap,Ys as default,Hs as followGlass,Ws as lightGlass,$s as useGlassTempo,Os as whenSettled};
