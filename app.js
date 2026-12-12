const $=s=>document.querySelector(s)
const btn=(act,label,cls='')=>'<button class="'+cls+'" data-do="'+act+'">'+label+'</button>'
const items=[
 ['The Puffer',98,'Black / Volt','A high collar, quilted body and a flash of lime at the neck. Cut short through the back for that signature Frenchie shape.','#c1ff25'],
 ['The Hoodie',64,'Bone / Hot Pink','A roomy hood, dropped shoulders and a soft bone finish with a hit of pink at the chest.','#ff53bd'],
 ['The Track Jacket',78,'Black / Electric Blue','Blue racing stripes follow the sleeves of this zip-up shell. A stand collar frames those bat ears.','#46bfff'],
 ['The Studio Tee',42,'Black / White','William’s signature tee. Three white stripes follow each sleeve, with a small FRBD mark on the chest.','#c1ff25'],
 ['The Melrose Hoodie',68,'Hot Pink','A roomy hood and ribbed cuffs in saturated pink, finished with raised black lettering.','#ff53bd'],
 ['The Varsity',92,'Black / Ivory','Contrast sleeves, striped ribbing and an oversized varsity F on the chest.','#c1ff25'],
 ['The Rib Knit',58,'Cobalt','A soft roll neck and chunky ribs in deep electric blue. Short cuffs leave the paws free.','#46bfff'],
 ['The Rain Shell',84,'Acid Lime','Glossy lime with a black zip and gathered cuffs. The hood folds back behind the ears.','#c1ff25'],
 ['The 01 Jersey',38,'White / Black','A sleeveless mesh jersey with black binding and a bold 01 for the first FRBD drop.','#46bfff']]
const categories=['Outerwear','Layers','Outerwear','Tops','Layers','Outerwear','Layers','Outerwear','Tops']
const scenes=[['Downtown',3],['Melrose',4],['Venice Beach',0],['Courtside',5],['Malibu',1],['Sixth Street',2],['Silver Lake',6],['After the rain',7],['Venice',8],['Rodeo Drive',4],['Pasadena',3]]
const locationPhoto=i=>i<4?'la'+i+'.webp':'city'+(i-3)+'.jpg'
const street=i=>'<img class="street" src="'+locationPhoto(i)+'" loading="lazy" alt="William wearing '+items[scenes[i][1]][0]+' — '+scenes[i][0]+'">'
$('.strip').innerHTML=scenes.map(([place,n],i)=>btn('scene'+i,street(i)+'<span class="line">'+place+'<i>↗</i></span><small>'+items[n][0]+'</small>')).join('')
$('.filters').innerHTML=['All','Tops','Layers','Outerwear'].map((name,i)=>'<button data-do="filter" aria-pressed="'+(!i)+'">'+name+'</button>').join('')
let index=0, bag={}
try{bag=JSON.parse(localStorage.frbd||'{}')}catch{}
const modal=$('dialog'), article=$('article'), hero=$('.portrait'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pic=i=>'<img src="'+i+'.webp" alt="'+items[i][0]+' in '+items[i][2]+'">'
const nav='<nav>'+$('header nav').innerHTML+'</nav>'
$('footer nav').innerHTML=$('header nav').innerHTML
$('.ticker div').innerHTML='<span><em>★</em> FRENCH BULLDOG STREETWEAR <em>★</em> LIMITED DROPS <em>★</em> JACKETS / HOODIES / PUFFERS <em>★</em> BUILT FOR FRENCHIES</span>'.repeat(4)
$('.grid').innerHTML=items.map(([name,price],i)=>btn('product'+i,'<span class="frame">'+pic(i)+'</span><span class="line">'+name+'<i>↗</i></span>$'+price+'.00','card')).join('')
function change(delta){
 index=(index+delta+items.length)%items.length
 hero.src=index?index+'.webp':'william.webp'
 hero.alt=items[index][0]+' — '+items[index][2]
 $('.stage').classList.toggle('alt',!!index);$('#top').classList.toggle('other',!!index);queue()
 $('#position').textContent='0'+(index+1)+' / 09'
 $('#feature').textContent=items[index][0]+' ↗'
 document.documentElement.style.setProperty('--accent',items[index][4])
 if(!reduce.matches)hero.animate([{opacity:.2},{opacity:1}],{duration:420})
}
function openPanel(html){
 article.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function product(i){
 let scene=scenes.findIndex(row=>row[1]===Number(i));openPanel(pic(i)+(scene<0?'':btn('scene'+scene,'See it in L.A. ↗','see'))+'<div class="line"><strong>'+items[i][0]+'</strong>$'+items[i][1]+'</div><small>'+items[i][2]+'</small><p>'+items[i][3]+'</p>'+btn('fit'+i,'Fit Guide ↗')+'<div class="sizes">'+['S','M','L','XL'].map(s=>btn('size',s)).join('')+'</div><div role="status"></div>'+btn('add'+i,'Add to bag ↗','cta'))
}
function update(){
 $('#count').textContent=Object.values(bag).reduce((a,b)=>a+b,0)
 try{localStorage.frbd=JSON.stringify(bag)}catch{}
}
update()
function showBag(){
 let total=0
 let rows=Object.entries(bag).map(([k,q])=>{
 let i=k[0],cost=items[i][1]*q
 total+=cost
 return '<div class="row">'+pic(i)+'<div><b>'+items[i][0]+'</b><p>Size '+k.slice(1)+' · $'+cost+'</p><div class="qty">'+btn('minus'+k,'−')+q+btn('plus'+k,'+')+'</div></div></div>'
 }).join('')
 openPanel('<h2>Your bag</h2>'+(rows?rows+'<div class="line">Subtotal <b>$'+total+'</b></div><p>Collection preview. Orders aren’t open yet.</p>':'<p>Your bag is empty.</p>')+'<a class="cta" href="#shop">Shop the drop ↗</a>')
}
let look=0
function book(){
 const [place,n]=scenes[look];openPanel('<h2>'+place+'</h2>'+street(look)+'<div class="line">'+btn('back','← Previous')+String(look+1).padStart(2,'0')+' / 11'+btn('forward','Next →')+'</div>'+btn('product'+n,items[n][0]+' ↗','cta'))
}
document.addEventListener('click',e=>{
 if(e.target.closest('a')||e.target===modal)return modal.close()
 let b=e.target.closest('[data-do]')
 if(!b)return
 let a=b.dataset.do,i=a.slice(-1)
 if(a==='close')modal.close()
 if(a==='menu')openPanel(nav)
 if(a==='prev'||a==='next')change(a==='next'?1:-1)
 if(a==='feature')product(index)
 if(a.startsWith('product'))product(i)
 if(a==='book'){look=0;book()}
 if(a.startsWith('scene')){look=Number(a.slice(5));book()}
 if(a==='filter'){
  document.querySelectorAll('.filters button').forEach(f=>f.setAttribute('aria-pressed',String(b===f)))
  cards.forEach((c,j)=>c.hidden=b.textContent!=='All'&&b.textContent!==categories[j]);queue()
 }
 if(a==='earlier'||a==='later'){
  const strip=$('.strip'),step=strip.children[1].offsetLeft-strip.children[0].offsetLeft
  const limit=strip.scrollWidth-strip.clientWidth
  strip.scrollTo({left:a==='later'?(strip.scrollLeft>=limit-2?0:strip.scrollLeft+step):(strip.scrollLeft<2?limit:strip.scrollLeft-step),behavior:reduce.matches?'instant':'smooth'})
 }
 if(a==='back'||a==='forward'){look=(look+(a==='back'?10:1))%11;book()}
 if(a.startsWith('fit'))openPanel('<h2>Fit Guide</h2><p>Measure your Frenchie standing up with a soft tape. Keep the tape flat against the coat.</p><p><b>Chest</b><br>Wrap around the widest part of the rib cage, just behind the front legs.</p><p><b>Neck</b><br>Measure around the base of the neck where the collar sits.</p><p><b>Back</b><br>Measure from the base of the neck to the start of the tail.</p><p>Preview sizing by chest circumference</p>'+['S • 18–20 in','M • 20–22 in','L • 22–24 in','XL • 24–26 in'].join('<br>')+'<p>At a shared measurement, choose the larger size. Final garment measurements are pending.</p>'+(a.length>3?btn('product'+i,'← Back to item'):'')) 
 if(a==='size'){$('.selected')?.classList.remove('selected');b.classList.add('selected');$('[role=status]').textContent=''}
 if(a.startsWith('add')){
 if(!$('.selected'))return $('[role=status]').textContent='Select a size first.'
 let k=i+$('.selected').textContent;bag[k]=(bag[k]||0)+1;update();showBag()
 }
 if(a==='bag')showBag()
 if(a.startsWith('minus')||a.startsWith('plus')){
 let k=a.replace(/minus|plus/,''); bag[k]+=a.startsWith('plus')?1:-1
 if(!bag[k])delete bag[k]; update();showBag()
 }
})
const stage=$('.stage'),copy=$('.copy'),cards=[...document.querySelectorAll('.card')]
let x=0,y=0,tx=0,ty=0,raf
function draw(){
 raf=null
 if(reduce.matches){ring(0,0,0);[stage,copy,...cards,$('.editorial img'),$('.wall')].forEach(el=>el.style.transform='');return}
 x+=(tx-x)*.09;y+=(ty-y)*.09
 let mobile=innerWidth<=760, p=Math.min(1,scrollY/$('#top').offsetHeight)
 if(!index && p<1)ring(x,y,p)
 $('.wall').style.transform='translate3d('+(-x*26)+'px,'+(-p*110+y*8)+'px,0)'
 const panel=$('.editorial'), progress=Math.max(-1,Math.min(1,(panel.getBoundingClientRect().top+panel.offsetHeight/2-innerHeight/2)/innerHeight))
 $('.editorial img').style.transform='translateY('+(-progress*2)+'%) scale('+(1+Math.abs(progress)*.016)+')'
 stage.style.transform='translate3d('+x*10+'px,'+(p*120+y*6)+'px,'+p*65+'px) rotateY('+x*3+'deg)'
 copy.style.transform=(mobile?'translateX(-50%)':'translateY(-45%)')+' translate3d('+(-x*8)+'px,'+p*54+'px,0) rotateY('+(-x*5)+'deg) rotateX('+(y*4+p*16)+'deg)'
 cards.forEach((c,i)=>{
 let top=c.offsetTop+$('.grid').getBoundingClientRect().top
 let t=Math.max(0,Math.min(1,(top/innerHeight-.53)*2))
 c.style.transform='translateY('+t*(38+i%3*24)+'px) rotateX('+t*16+'deg) rotateY('+t*(i%3-1)*12+'deg)'
 })
 if(Math.abs(x-tx)+Math.abs(y-ty)>.002)queue()
}
function queue(){if(!raf)raf=requestAnimationFrame(draw)}
onpointermove=e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;queue()}}
onscroll=onresize=onload=queue;reduce.onchange=queue;queue()
// Project a cylindrical strip onto two planes, split at its silhouettes.
function ring(mx,my,scroll){
 const back=$('#rear'), front=$('#near'),w=back.clientWidth,h=back.clientHeight
 if(!w||!h)return
 const d=Math.min(2,devicePixelRatio||1),r=w*.48
 const roll=-.24+.11*mx+.5*scroll, pitch=.17+.06*my+.24*scroll
 const co=Math.cos(roll),si=Math.sin(roll),e=Math.sin(pitch)
 const point=(a,lift=0)=>{
  const z=Math.sin(a),scale=1+.13*z,X=r*Math.cos(a)*scale,Y=(z*r*e+lift)*scale
  return [w*.51+co*X-si*Y-mx*z*17,h*(.59-.25*scroll)+si*X+co*Y-my*z*10]
 }
 for(const canvas of [back,front]){
  const near=canvas===front,ctx=canvas.getContext('2d'),band=Math.max(12,w*.026)
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
  const start=near?0:Math.PI
  const grad=ctx.createLinearGradient(w*.02,0,w*.98,0)
  const colors=near?['#82ad00','#c1ff25','#eaff99','#bdff13','#87b100']:['#82ad00','#b1d747','#89ae22','#aed24b','#87b100']
  colors.forEach((c,i)=>grad.addColorStop([0,.09,.44,.9,1][i],c))
  ctx.fillStyle=grad;ctx.beginPath()
  for(let i=0;i<=100;i++)ctx.lineTo(...point(start+Math.PI*i/100,-band))
  for(let i=100;i>=0;i--)ctx.lineTo(...point(start+Math.PI*i/100,band))
  ctx.closePath();ctx.fill()
  ctx.fillStyle='#080808';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 '+band*1.08+'px M, sans-serif'
  const label='FRBD   ✦   ',step=2*Math.PI/(label.length*10)
  for(let j=0;j<110;j++){
   const a=(j*step+scroll*2.8+.05*mx+Math.PI*2)%(2*Math.PI)
   if((a<Math.PI)!==near||Math.abs(Math.sin(a))<.08)continue
   const [u,v]=point(a),[u2,v2]=point(a+(near?-1:1)*.001)
   ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan2(v2-v,u2-u))
   ctx.scale(Math.abs(Math.sin(a))*(near?1.15:.88),1+.13*Math.sin(a))
   ctx.fillText(label[(near?109-j:j)%label.length],0,1);ctx.restore()
  }
 }
}
document.fonts.ready.then(queue)
