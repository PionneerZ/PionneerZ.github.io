import { plans, kinds, warning } from './events.js?v=46'
import { countdown, newYear, archive, schedule, shareHash, readHash, route, clock, matches, money } from './planner.js?v=46'

const $ = id => document.getElementById(id)
const price = n => '¥' + n.toLocaleString('zh-CN')
const url = (href,label) => '<a target="_blank" rel="noreferrer" href="'+href+'">'+label+' ↗</a>'
const links = items => items.map(([label,href])=>url(href,label)).join('')
const ids = new Set(plans.map(p=>p.id))
const favKey = 'liangren.night.20261231.favorites'
const options = new Map()
let favorites = new Set()
try {
  const data = JSON.parse(localStorage.getItem(favKey))
  if(Array.isArray(data)) favorites = new Set(data.filter(id=>ids.has(id)))
} catch {}
let area='', kind='', active='', selected=null, agenda=null, rows=[], detail=false, volatile=false
const hours = Array.from({length:25},(_,i)=>960+i*15).concat(1330)
const makeHours = at => hours.map(m=>'<option value="'+m+'"'+(m===at?' selected':'')+'>'+clock(m)+'</option>').join('')
const at = () => Number($('at').value)
const opts = p => options.get(p.id)||{}
const chips = (group,items,value) => {
  $(group).innerHTML=Object.entries(items).map(([valueOf,label])=>'<button data-v="'+valueOf+'" aria-pressed="'+(valueOf===value)+'">'+label+'</button>').join('')
}
function tick() {
  const now=Date.now()
  $('clock').textContent=now>=newYear?'2027':countdown(now)
  $('until').textContent=now>=archive?'跨年记录':now>=newYear?'新年快乐！':'距离北京零点'
  $('archive').hidden=now<archive
}
tick()
setInterval(tick,1000)

function burst(cx,cy,r,color) {
  let out=''
  for (let i=0;i<32;i++) {
    const angle=Math.PI*2*i/32, x=Math.cos(angle), y=Math.sin(angle)
    const a=r*(0.14+i%3*0.05), b=r*(i%2?0.68:0.94)
    out+='<path d="M'+(cx+x*a)+' '+(cy+y*a)+' L'+(cx+x*b)+' '+(cy+y*b)+'" stroke="'+color+'" stroke-width="'+(i%2?0.9:1.45)+'" stroke-linecap="round"/>'
    if(i%2===0)out+='<circle cx="'+(cx+x*r*1.06)+'" cy="'+(cy+y*r*1.06)+'" r="1.7" fill="'+color+'"/>'
  }
  return out
}
$('sky').innerHTML=burst(224,84,77,'#ffcc86')+burst(350,37,34,'#ff958d')+burst(93,145,44,'#ff9c9e')+
  Array.from({length:48},(_,i)=>'<path d="M'+((47*i+27)%415)+' '+((71*i+9)%180)+'l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z" fill="#fee1a9" opacity="'+(i%3?0.45:0.85)+'"/>').join('')

function favoriteButton(p){
  const on=favorites.has(p.id)
  return '<button class="heart" data-save="'+p.id+'" aria-label="'+(on?'取消收藏':'收藏')+p.place+'" aria-pressed="'+on+'">'+
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20.5C10 19 2 13.8 2 7.8c0-5.5 7-7.7 10-2.5 3-5.2 10-3 10 2.5 0 6-8 11.2-10 12.7Z"/></svg></button>'
}
function chip(p) {return '<span class="tag '+p.kind+'">'+kinds[p.kind]+'</span>'}
function card([p,s]){
  const line=[s.meal?p.dinner[0].split(' · ').at(-1).replace(' L5-02',''):'',s.play?p.extra[0].split(' · ').at(-1):'',p.show].filter(Boolean)
  return '<article class="card '+(p.id===active?'picked':'')+'"><button data-open="'+p.id+'" class="open" aria-pressed="'+(p.id===active)+'">'+
    '<span class="cardtop">'+chip(p)+'<span>'+p.area+' · '+p.place+'</span>'+(p.same?'<span class="inside">同楼</span>':'')+'</span>'+
    '<b class="cardtitle">'+p.title+'</b><span class="line">'+line.join(' → ')+'</span>'+
    '<span class="cardfoot"><span>'+clock(p.start)+(p.kind==='self'?' 预订建议':' 开场')+' · '+(s.meal?'含晚饭':'自行用餐')+'</span><span class="amount">约 '+price(s.total)+' <small>/ 两人</small> <i>›</i></span></span></button>'+favoriteButton(p)+'</article>'
}
function renderList() {
  $('results').innerHTML=rows.length?rows.map(card).join(''):'<div class="empty">没有符合这些条件的路线。<br>试试提早见面、切换区域或换个关键词。<br><button class="outline" data-reset>查看全部路线</button></div>'
}
function render(){
  const q=$('query').value.trim()
  const same=$('same').checked
  chips('areas',{'':'四区','丰台':'丰台','海淀':'海淀','西城':'西城','房山':'房山'},area)
  chips('kinds',{'':'全部玩法',...kinds},kind)
  const candidates=plans.filter(p=>(!area||p.area===area)&&(!kind||p.kind===kind)&&(!same||p.same)&&
    (!$('saved').checked||favorites.has(p.id))&&matches(p,q))
  rows=candidates.map(p=>[p,schedule(p,at(),opts(p))]).filter(([,s])=>s)
  const dropped=candidates.length-rows.length
  if($('order').value==='low') rows.sort((a,b)=>a[1].total-b[1].total)
  if($('order').value==='late') rows.sort((a,b)=>b[0].start-a[0].start)
  const idx=rows.findIndex(([p])=>p.id===active)
  ;[selected,agenda]=rows[idx<0?0:idx]||[null,null]
  active=selected?.id||''
  $('count').textContent=rows.length+' 条室内路线'
  $('hints').innerHTML=(volatile?'<p class="warning">浏览器不允许保存，收藏只在本次打开时有效。</p>':'')+
    (/保利|天安门|[78]号厅|民谣|摇滚/.test(q)?'<div class="warning">'+warning.text+'<div class="sources">'+links(warning.links)+'</div></div>':'')+
    (dropped?'<p class="muted">按 '+clock(at())+' 见面，已隐藏 '+dropped+' 条来不及入场的路线。</p>':'')+
    (same?'<p class="muted">晚间活动集中在同一商业体，请先核实夜间电梯和室内通道。</p>':'')
  renderList()
  renderDetail()
}
function toggle(key,label,yes,ok) {
  return '<label><input type="checkbox" data-opt="'+key+'"'+(yes?' checked':'')+(ok?'':' disabled')+'> '+label+(ok?'':'（时间不足）')+'</label>'
}
function field(key,label,n){
  return '<label class="field">'+label+'<input type="number" min="0" step="1" max="99999" data-money="'+key+'" value="'+n+'" inputmode="numeric"></label>'
}
function renderDetail(){
  const p=selected, s=agenda
  $('manual').hidden=true
  $('message').textContent=''
  $('custom').hidden=!p
  if(!p){
    $('detail').innerHTML='<div class="empty">暂无匹配的行程。<br><button class="outline" data-reset>重置条件</button> <button class="outline" data-back>返回筛选</button></div>'
    return
  }
  const isSelf=p.kind==='self'
  const ticketLabel=p.kind==='film'?'两张电影票':isSelf?(p.id==='xiyue'?'包厢整段':'大堂吧两人'):'两人票款'
  const costs=(p.prices?'页面票档 '+p.prices.map(price).join(' / ')+'。预填按最低档 × 2 粗算，晚场价格、套票人数和余票请另核对。':'预填金额是双人计划额度，实际报价请先向门店核实。')
  const maps='https://uri.amap.com/search?keyword='+encodeURIComponent(s.destination)+'&city=北京&callnative=1'
  const late=Date.now()>=newYear-(1440-s.checkin)*60000
  const steps=s.steps.map(step=>'<li class="'+(step.t===1440?'midnight':'')+'"><time>'+clock(step.t)+'</time><div><b>'+
      (step.url?url(step.url,step.title):step.title)+'</b><p>'+step.desc+'</p></div></li>').join('')
  $('detail').innerHTML='<div class="stub"><div><span>12.31 &nbsp; / &nbsp; 两人夜间行程</span><h2 tabindex="-1" id="selected">'+p.place+' · '+p.title+'</h2></div>'+favoriteButton(p)+'</div>'+
    '<div class="paper"><div class="where">'+chip(p)+url(maps,s.destination)+'</div>'+
    '<p class="muted">'+p.address+(p.same?' · 同楼安排':' · 进场可能经过室外')+'</p>'+
    '<p class="zero">'+p.zero+'</p>'+
    (late?'<p class="warning">已到建议入场时间，出发前请确认还能否入场。</p>':'')+
    '<div class="sources">'+links(p.links)+(p.phone?'<a href="tel:'+p.phone+'">致电 '+p.phone+'</a>':'')+'</div>'+
    '<div class="adjust"><label>见面 <select id="detail-at" aria-label="调整见面时间">'+makeHours(at())+'</select></label>'+
    (p.dinner?toggle('meal','晚饭',s.meal,s.canMeal):'')+(p.extra?toggle('play','加一站',s.play,s.canPlay):'')+'</div>'+
    (!s.meal?'<p class="muted">'+(s.canMeal?'已跳过晚饭。':p.dinner?'这时见面，赶不及从容吃完晚饭。':'此路线仅含演出。')+'建议提前吃好，预算不含晚饭。</p>':'')+
    (s.play?'<p class="fine">多留一站的时间，排队太久就跳过。</p>':'')+
    '<ol class="timeline">'+steps+'</ol><div class="note"><b>出发前</b> '+p.note+'</div>'+
    '<p class="fine">'+(p.end?'':'未确认具体散场时间。')+'散场后自由安排，未加入返程。余票和当天营业以场馆为准。</p></div>'
  $('total').textContent='约 '+price(s.total)
  $('pricing').innerHTML='<p>'+costs+'</p><div class="fields">'+field('ticket',ticketLabel,s.ticket)+
    (s.meal?field('food','晚饭',s.food):'')+(s.play?field('fun','加一站',s.fun):'')+
    '</div><p class="fine">请填两人合计金额，单位为元。交通、住宿另计。</p>'
  $('destination').textContent='会合点 · '+s.destination
  routeLinks()
}
function routeLinks(){
  for(const key of ['a','b']){
    const from=$(key).value.trim(), link=$('r'+key)
    if(from && selected) link.href=route(from,agenda.destination)
    else link.removeAttribute('href')
  }
}
function view(open,scroll=true) {
  detail=open
  document.body.classList.toggle('view',open)
  $('list-view').setAttribute('aria-pressed',!open)
  $('detail-view').setAttribute('aria-pressed',open)
  if(!scroll)return
  if(matchMedia('(max-width: 820px)').matches) {
    if(open) window.scrollTo(0,0)
    else (document.querySelector('.picked')||$('browse')).scrollIntoView({block:'center'})
  } else if(open) {
    $('itinerary').scrollIntoView({block:'start'})
    $('selected')?.focus({preventScroll:true})
  }
}
function reset(){
  area=''; kind=''; active=''
  $('query').value=''
  $('at').value='1170'
  $('same').checked=$('saved').checked=false
  $('order').value='best'
  render()
  view(false,false)
  $('browse').scrollIntoView({block:'start'})
}
function load(){
  const params=readHash(location.hash)
  area=''; kind=''
  $('same').checked=params.same
  $('saved').checked=false
  $('order').value='best'
  $('query').value=params.q
  $('at').innerHTML=makeHours(params.at)
  $('a').value=params.a
  $('b').value=params.b
  $('journey').open=Boolean(params.a||params.b)
  active=params.id
  if(active) options.set(active,params.opts)
  render()
  view(Boolean(active && params.id===active),false)
}
window.addEventListener('hashchange',load)
$('query').addEventListener('input',render)
for (const k of ['same','saved','order','at']) $(k).addEventListener('change',render)
for (const k of ['a','b']) $(k).addEventListener('input',routeLinks)
$('reset').onclick=reset
$('list-view').onclick=()=>view(false)
$('detail-view').onclick=()=>view(true)
document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const d=button.dataset
  if(d.v!==undefined){
    if(button.parentElement.id==='areas') area=d.v
    else kind=d.v
    const box=button.parentElement
    render()
    box.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})
  }
  if(d.save){
    if(favorites.has(d.save)) favorites.delete(d.save)
    else favorites.add(d.save)
    try {localStorage.setItem(favKey,JSON.stringify([...favorites]))} catch {volatile=true}
    render()
  }
  if(d.open){
    active=d.open
    render()
    view(true)
  }
  if(d.reset!==undefined)reset()
  if(d.back!==undefined)view(false)
})
$('itinerary').addEventListener('change',e=>{
  if(!selected)return
  const target=e.target
  const {opt,money:key}=target.dataset
  if(target.id==='detail-at'){
    const previous=active
    $('at').value=target.value
    render()
    if(previous!==active){
      view(false,false)
      $('hints').insertAdjacentHTML('afterbegin','<p class="warning">原路线来不及入场，请重新挑选。</p>')
      $('browse').scrollIntoView({block:'start'})
    }
    return
  }
  if(opt){
    options.set(active,{...opts(selected),[opt]:target.checked})
    render()
  }
  if(key){
    const n=money(target.value)
    if(n===null){target.value=agenda[key]; return}
    options.set(active,{...opts(selected),[key]:n})
    agenda=schedule(selected,at(),opts(selected))
    const row=rows.find(([p])=>p===selected)
    if(row)row[1]=agenda
    if($('order').value==='low')rows.sort((a,b)=>a[1].total-b[1].total)
    $('total').textContent='约 '+price(agenda.total)
    $('message').textContent=''
    $('manual').hidden=true
    renderList()
  }
})
function payload(){
  const p=selected
  const href=location.origin+'/night/'+shareHash(p.id,at(),$('same').checked,opts(p))
  const text=['12 月 31 日 · '+p.place+' / '+p.title,agenda.destination+'，'+p.address, ...agenda.steps.map(x=>clock(x.t)+' '+x.title),
    '两人预算约 '+price(agenda.total)+'，不含交通住宿'+(agenda.meal?'':'和晚饭'),p.note,'跨年场次和预约以场馆确认为准。'].join('\n')
  return {title:'一起跨到 2027 · 两人出发',text,url:href}
}
$('copy').onclick=async()=>{
  const data=payload()
  const text=data.text+'\n'+data.url
  try{
    await navigator.clipboard.writeText(text)
    $('message').textContent='已复制行程和链接，不含两个出发地。'
  }catch{
    $('manual').value=text
    $('manual').hidden=false
    $('manual').select()
    $('message').textContent='请长按上方文字复制。'
  }
}
if(navigator.share){
  $('share').hidden=false
  $('share').onclick=async()=>{
    try{ await navigator.share(payload()) }
    catch(error){ if(error.name!=='AbortError')$('copy').click() }
  }
}
load()
