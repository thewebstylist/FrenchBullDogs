(()=>{
const canvas=document.querySelector('#model'), spin=$('#spin'), angle=$('#angle')
const tau=2*Math.PI
let yaw=-.53,zoom=1,pitch=.16,running=!reduce.matches,active=false,drag=null,last=0,frame=0,paint
function refresh(){
 spin.textContent=running?'Pause':'Rotate'
 angle.value=((Math.round(yaw*180/Math.PI)%360+360)%360)+'°'
 if(paint)paint(yaw,pitch,zoom)
 if(active&&running&&!frame)frame=requestAnimationFrame(tick)
}
function tick(now){
 frame=0
 if(!running||!active)return
 if(last)yaw+=Math.min(48,now-last)*.00048
 last=now;refresh()
}
function toggle(){running=!running;last=0;refresh()}
function adjust(amount){zoom=Math.max(.75,Math.min(1.65,zoom+amount));refresh()}
function reset(){running=false;yaw=-.53;pitch=.16;zoom=1;refresh()}
spin.onclick=toggle;$('#reset').onclick=reset
$('#in').onclick=()=>adjust(.15);$('#out').onclick=()=>adjust(-.15)
canvas.onpointerdown=e=>{
 drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId);running=false;refresh()
}
canvas.onpointermove=e=>{
 if(!drag)return
 yaw=drag[2]+(e.clientX-drag[0])*tau/canvas.clientWidth
 pitch=Math.max(-.27,Math.min(.76,drag[3]+(e.clientY-drag[1])*.004));refresh()
}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>drag=null
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight',' ','+','=','-','Home'].includes(e.key))return
 e.preventDefault()
 if(e.key===' ')return toggle()
 if(e.key==='Home')return reset()
 if(e.key.length===1)return adjust(e.key==='-'?-.15:.15)
 running=false;yaw+=(e.key==='ArrowRight'?1:-1)*tau/24;refresh()
}
new IntersectionObserver(([entry])=>{active=entry.isIntersecting;last=0;refresh()}).observe(canvas)
new ResizeObserver(refresh).observe(canvas)
reduce.addEventListener('change',()=>{if(reduce.matches){running=false;refresh()}})
// Parametric vinyl figure. Each component contributes positions, normals and material IDs.
const gl=canvas.getContext('webgl',{antialias:true,alpha:true})
if(!gl){
 canvas.outerHTML='<img class="alternate" src="3.webp" alt="William in the Studio Tee">'
 $('.toolbar').textContent='Enable WebGL to rotate William.'
 $('.intro p').textContent='The Studio Tee in black and white.'
 return
}
const vertices=[],indices=[]
function form(x,y,z,w,h,d,material,rz=0,rx=0,power=1){
 const n=40,m=24,base=vertices.length/10
 const pow=(a,p)=>Math.sign(a)*Math.abs(a)**p
 const rotate=(a,b,c)=>{
  const f=b*Math.cos(rx)-c*Math.sin(rx)
  return [a*Math.cos(rz)-f*Math.sin(rz),a*Math.sin(rz)+f*Math.cos(rz),b*Math.sin(rx)+c*Math.cos(rx)]
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const v=Math.PI*(j/m-.5),u=i*tau/n
  const a=Math.cos(v)*Math.sin(u),b=Math.sin(v),c=Math.cos(v)*Math.cos(u)
  const [X,Y,Z]=rotate(w*pow(a,power),h*pow(b,power),d*pow(c,power))
  const N=rotate(pow(a,2-power)/w,pow(b,2-power)/h,pow(c,2-power)/d)
  const mag=Math.hypot(...N)
  vertices.push(x+X,y+Y,z+Z,...N.map(t=>t/mag),a,b,c,material)
  let k=base+j*(n+1)+i
  if(j<m&&i<n)indices.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)
 }
}
form(0,.98,-.69,.7,.65,.91,0)
form(0,1.09,.19,.795,.76,1.06,3,0,-.08,.87)
form(0,1.68,.62,.74,.2,.65,3,0,-.17)
form(0,1.85,.7,.695,.35,.6,1)
form(0,1.11,-1.56,.175,.175,.27,0,0,.72)
for(const side of [-1,1]){
 form(.49*side,.83,-1.02,.31,.52,.41,0,side*.12,.17)
 form(.53*side,.48,-1.19,.211,.4,.204,0,0,-.27)
 form(.53*side,.18,-1.08,.24,.18,.31,1,0,0,.78)
 form(.53*side,.54,.78,.222,.43,.24,1)
 form(.52*side,1,.7,.33,.54,.411,4,side*.08,-.2,.73)
 form(.54*side,.63,.785,.291,.091,.344,3,0,-.15,.66)
 form(.54*side,.186,.88,.26,.19,.33,1,0,0,.78)
 for(let toe=-1;toe<=1;toe++)form(.54*side+.129*toe,.135,1.124,.092,.1,.123,1)
}
// Oversized head, upright bat ears, blaze and jowls
form(0,2.39,.83,.975,.842,.835,2,0,0,.84)
for(const s of [-1,1]){
 form(.715*s,3.17,.635,.342,.685,.201,0,-s*.31,-.17,.9)
 form(.724*s,3.205,.73,.265,.54,.14,5,-s*.31,-.17)
 form(.72*s,3.19,.764,.221,.48,.119,6,-s*.31,-.17)
 form(.43*s,2.48,1.55,.262,.262,.16,0)
 form(.43*s,2.48,1.619,.201,.205,.144,7)
 form(.43*s,2.49,1.655,.168,.178,.13,8)
 form(.43*s-.059,2.57,1.766,.046,.046,.023,9)
 form(.43*s+.045,2.45,1.78,.018,.018,.011,9)
 form(.21*s,2.105,1.654,.316,.29,.269,1,s*.25)
 for(let a=0;a<3;a++)form((.248+.065*(a%2))*s,2.14-a*.065,1.917-(a===1?.016:.011),.014,.014,.013,5)
}
form(0,1.898,1.54,.394,.189,.219,1)
form(0,2.281,1.884,.22,.132,.108,0,0,0,.73)
for(const s of [-1,1])form(.109*s,2.28,1.985,.052,.038,.02,8,s*.42)
form(0,2.185,1.901,.019,.1,.022,0)
const prog=gl.createProgram()
function shader(kind,source){
 const a=gl.createShader(kind);gl.shaderSource(a,source);gl.compileShader(a)
 if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a))
 gl.attachShader(prog,a)
}
shader(gl.VERTEX_SHADER,`
attribute vec3 pos,normal,local;
attribute float id;
uniform vec4 camera;
varying vec3 N,q;
varying float mat,y;
vec3 turn(vec3 v){
 vec2 a=vec2(cos(camera.x),sin(camera.x)),b=vec2(cos(camera.y),sin(camera.y));
 float x=v.x*a.x+v.z*a.y,z=v.z*a.x-v.x*a.y;
 return vec3(x,v.y*b.x-z*b.y,z*b.x+v.y*b.y);
}
void main(){
 vec3 v=turn(pos-vec3(0.,1.88,.12));
 N=turn(normal);q=local;mat=id;y=pos.y;
 gl_Position=vec4(v.xy*camera.zw,-v.z*.1,1.-v.z*.047);
}`)
shader(gl.FRAGMENT_SHADER,`
precision highp float;
varying vec3 N,q;
varying float mat,y;
uniform vec3 dye;
uniform sampler2D surface;
void main(){
 if(mat>9.5){gl_FragColor=texture2D(surface,q.xy);return;}
 vec3 n=normalize(N),c=vec3(.105,.101,.116),white=vec3(.99,.967,.93);
 float gloss=.19;
 if(mat>.5&&mat<1.5)c=white;
 if(mat>1.5&&mat<2.5&&q.z>0.&&abs(q.x)<.137+.056*q.y+.51*max(0.,-q.y))c=white;
 if(mat>2.5&&mat<4.5){
  c=dye;gloss=.09;
  if(mat>3.5&&abs(q.x)>.38&&abs(q.z)<.31&&mod(q.z+.31,.218)<.115)c=white;
 }
 if(mat>4.5)c=vec3(.25,.19,.20);
 if(mat>5.5)c=vec3(.63,.41,.405);
 if(mat>6.5)c=vec3(.37,.19,.104);
 if(mat>7.5){c=vec3(.027,.019,.024);gloss=.36;}
 if(mat>8.5)c=vec3(1.3);
 vec3 l=normalize(vec3(-.46,.86,.53));
 float diffuse=.58+.42*dot(n,l);
 float shine=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),32.);
 float rim=pow(1.-abs(n.z),3.)*.23;
 vec3 color=c*diffuse+shine*gloss+rim*vec3(.78,.87,1.);
 color*=.71+.29*smoothstep(.0,.44,y);
 gl_FragColor=vec4(color,1.);
}`)
gl.linkProgram(prog)
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
gl.useProgram(prog)
gl.enable(gl.DEPTH_TEST)
function buffer(type,data){
 gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,data,gl.STATIC_DRAW)
}
const originalCount=indices.length,offset=vertices.length*4
const raw=Uint8Array.from(atob(window.modelData),c=>c.charCodeAt(0))
const [count,faceCount]=new Uint16Array(raw.buffer,0,2)
const points=new Int16Array(raw.buffer,4,count*5)
for(let i=0;i<points.length;i+=5){
 const [x,y,z,u,v]=points.subarray(i,i+5)
 vertices.push(x/14000,1.88+y/14000,z/14000+.12,0,0,1,u/30000,v/30000,0,10)
}
indices.push(...new Uint16Array(raw.buffer,4+count*10,faceCount))
buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices))
let realistic=false
function bindModel(real){
 realistic=real
;['pos','normal','local','id'].forEach((s,i)=>{
 const a=gl.getAttribLocation(prog,s);gl.enableVertexAttribArray(a)
 gl.vertexAttribPointer(a,i===3?1:3,gl.FLOAT,false,40,(real?offset:0)+12*i)
})
}
bindModel(false)
const tex=gl.createTexture()
gl.bindTexture(gl.TEXTURE_2D,tex)
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]))
const cam=gl.getUniformLocation(prog,'camera'),dye=gl.getUniformLocation(prog,'dye')
const colors=['#292931','#ff2680','#114dff','#bcf921'],names=['Black','Pink','Blue','Lime']
let color=0
$('.palette').innerHTML=colors.map((c,i)=>'<button style="background:'+c+'" aria-label="'+names[i]+' tee" aria-pressed="'+!i+'"></button>').join('')
const swatches=[...document.querySelectorAll('.palette button')]
swatches.forEach((b,i)=>b.onclick=()=>{
 color=i;swatches.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===i)))
 $('.intro p').textContent=i?names[i]+' color study. The Studio Tee is shown in black in the shop.':'Drag to turn. Zoom in for a closer look.'
 refresh()
})
paint=(a,p,z)=>{
 const ratio=Math.min(devicePixelRatio,2),w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 const size=Math.min(w,h)*.414*z
 gl.uniform4f(cam,a,p,size/w,size/h)
 gl.uniform3fv(dye,colors[color].slice(1).match(/../g).map(c=>parseInt(c,16)/255))
 gl.drawElements(gl.TRIANGLES,realistic?faceCount:originalCount,gl.UNSIGNED_SHORT,realistic?originalCount*2:0)
}
const selector=document.createElement('div')
selector.className='switcher'
selector.innerHTML='<button>William</button><button>Collectible</button>'
$('.palette').before(selector)
function choose(real){
 bindModel(real)
 selector.children[0].setAttribute('aria-pressed',String(real))
 selector.children[1].setAttribute('aria-pressed',String(!real))
 $('.palette').hidden=real
 $('.intro p').textContent=real?'Drag to turn. Zoom in for a closer look.':'Choose a tee color and drag to turn.'
 refresh()
}
selector.children[0].onclick=()=>choose(true)
selector.children[1].onclick=()=>choose(false)
const texture=new Image()
texture.onload=()=>{
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture)
 choose(true)
}
texture.onerror=()=>selector.remove()
texture.src='skin.jpg'
refresh()
})()
