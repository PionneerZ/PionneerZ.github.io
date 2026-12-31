import { plans, kinds, warning } from './events.js?v=50'
import { countdown, newYear, archive, schedule, shareHash, readHash, route, clock, matches, money } from './planner.js?v=50'

import { yuan as price, localRead, preferences, choices, voucher, suited } from './cost.js?v=48'
import { profile, sharedForVisit, evidence } from './affinity.js?v=48'
const $ = id => document.getElementById(id)
const homeData=()=>localRead('liangren.beijing.v2')
const getHandoff=()=>new URLSearchParams(location.search).get('from')==='home'?sharedForVisit():null
let shared=getHandoff()
let audience, prefs, dirty=false
function readPrefs(hard=false){
  const data=homeData()
  audience=profile(data,shared)
  if(hard||!dirty){prefs=preferences(data);dirty=false}
}
readPrefs()
function rating(p,s){
  return suited(p,s,prefs,evidence(p,s.meal,audience))
}
const extraOffer={id:'thai',offer:['mt1540257737','1673122041','泰香米泰国餐厅（北京五棵松万达广场店）','【新·豪华·招牌咖喱皇炒蟹】双人餐',364,'2026-12-28T00:09:42.564Z'],foodPhone:'18501339628'}
const offers=[...plans.filter(p=>p.offer),extraOffer]
const offersNote={
  wanshoulu:'问清 19:40 到店能否用、需不需要预约、茶位餐具是否另收。',
  wukesong:'须选择五棵松万达 4 层 4029 店，核对晚市和跨年夜限制。',
  lize:'只写了工作日，未查到跨年夜除外条款。须核对丽泽天街店。',
  thai:'备选餐厅。请确认跨年限定菜单、是否需要加价及预约。'
}
function showOffers(){
  $('all-offers').innerHTML=offers.map(p=>{
    const q=quotes.get(p.id)
    const href='https://meishi.meituan.com/i/deal/'+p.offer[1]
    return '<article><b>'+p.offer[2]+'</b><p>'+p.offer[3]+'</p><p>'+(q?q.time+' 记录 '+price(q.amount):'无有效报价')+' · 今晚待核</p><p>'+offersNote[p.id]+'</p><div class="sources">'+url(href,'看原券')+'<a href="tel:'+p.foodPhone+'">'+p.foodPhone+'</a></div></article>'
  }).join('')
}
const quotes=new Map()
function fresh() {
  const market=localRead('liangren.mt.market.21')
  const changes=localRead('liangren.mt.changed.23')
  for (const p of offers)quotes.set(p.id,voucher(p,market,changes))
}
fresh()
let hadCancellation=false
const moneyLine=s=>s.label+(s.value!=null?' '+price(s.value):s.ticket!=null?' '+price(s.ticket):'')
const lower=(a,b)=>(a[1].ticket??Infinity)-(b[1].ticket??Infinity)
function drawPrefs() {
  const tags=prefs.flat()
  const from=audience.shared?'共享':'本机'
  const bits=[]
  if(tags.length)bits.push((dirty?'本次标签':'原站标签')+' '+prefs[0].length+' + '+prefs[1].length)
  if(audience.orders.length)bits.push(from+'消费 '+audience.orders.length+' 类')
  if(audience.saved.length)bits.push(from+'收藏 '+audience.saved.length+' 类')
  const marks=Object.keys(audience.shows).length+Object.keys(audience.marks).length
  const votes=Object.keys(audience.votes).length
  if(marks)bits.push('清单 '+marks+' 项')
  if(votes)bits.push('共编 '+votes+' 项')
  $('pref-status').textContent=bits.length?'排序依据 · '+bits.join(' / '):'本页未读到匹配的偏好，按室内、气氛和票价排序。'
  $('data-note').textContent='消费和收藏只作分类参考。'+(audience.linked?'已从共编页带入本次可用的选择。':'共编投票需从正在共编的首页点跨年入口。')
  $('label-prefs').textContent='两个人的偏好 · 查看来源与调整'
  const report=[
    (dirty?'本次选择':'原站标签')+' · 我 '+(prefs[0].join('、')||'暂无')+' / 对方 '+(prefs[1].join('、')||'暂无'),
    audience.disabled?'原站已停用消费偏好':from+'消费参考 · '+(audience.orders.join('、')||'未匹配'),
    from+'收藏参考 · '+(audience.saved.join('、')||'未匹配')
  ]
  if(tags.includes('不花钱'))report.push('今晚没有全部免费的已核路线。')
  if(tags.some(t=>['看风景','京味','驻京办'].includes(t)))report.push('今晚的室内路线未匹配看风景、京味或驻京办。')
  $('pref-sources').textContent=report.join('\n')
  ;['mine','theirs'].forEach((id,i)=>{
    $(id).innerHTML='<strong>'+(i?'对方':'我')+'</strong>'+choices.map(t=>'<button data-person="'+i+'" data-tag="'+t+'" aria-pressed="'+prefs[i].includes(t)+'">'+t+'</button>').join('')
  })
}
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
const makeHours = at => (hours.includes(at)?hours:[...hours,at].sort((a,b)=>a-b)).map(m=>'<option value="'+m+'"'+(m===at?' selected':'')+'>'+clock(m)+'</option>').join('')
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
const planTitle=(p,s)=>!s.meal&&['wanshoulu','wukesong'].includes(p.id)?p.show:p.title
function card([p,s]){
  const fit=rating(p,s).reason
  const line=[s.meal?p.dinner[0].split(' · ').at(-1).replace(' L5-02',''):'',s.play?p.extra[0].split(' · ').at(-1):'',p.show].filter(Boolean)
  return '<article class="card '+(p.id===active?'picked':'')+'"><button data-open="'+p.id+'" class="open" aria-pressed="'+(p.id===active)+'">'+
    '<span class="cardtop">'+chip(p)+'<span>'+p.area+' · '+p.place+'</span>'+(p.same?'<span class="inside">同楼</span>':'')+'</span>'+
    '<b class="cardtitle">'+planTitle(p,s)+'</b><span class="line">'+line.join(' → ')+'</span>'+
    (fit?'<span class="match">'+fit+'</span>':'')+
    '<span class="cardfoot"><span>'+clock(p.start)+(p.kind==='self'?' 预订建议':' 开场')+' · '+(s.ticket==null?'活动价待核':'两人'+(p.kind==='self'?'':'票')+' '+price(s.ticket))+'</span><span class="amount">'+(s.meal?(s.food==null?'晚餐待核价':moneyLine(s)):'自行用餐')+' <i>›</i></span></span></button>'+favoriteButton(p)+'</article>'
}
function renderList() {
  $('results').innerHTML=rows.length?rows.map(card).join(''):'<div class="empty">没有符合这些条件的路线。<br>试试提早见面、切换区域或换个关键词。<br><button class="outline" data-reset>查看全部路线</button></div>'
}
function render(){
  const q=$('query').value.trim()
  const same=$('same').checked
  chips('areas',{'':'四区','丰台':'丰台','海淀':'海淀','西城':'西城','房山':'房山'},area)
  chips('kinds',{'':'全部玩法',...kinds},kind)
  drawPrefs()
  showOffers()
  const blocked=plans.filter(p=>p.blocked)
  $('unavailable').innerHTML=blocked.map(p=>'<p>'+url(p.links[0][1],p.place)+' '+p.check+'</p>').join('')
  if(q && blocked.some(p=>matches(p,q)) && /梅兰芳|车公庄|国家大剧院/.test(q)) $('removed').open=true
  $('cancelled').hidden=!hadCancellation&&!/洋桥|角门东|我们的歌/.test(q)
  const candidates=plans.filter(p=>!p.blocked&&(!$('priced').checked||p.pairs?.length)&&(!area||p.area===area)&&(!kind||p.kind===kind)&&(!same||p.same)&&
    (!$('saved').checked||favorites.has(p.id))&&matches(p,q))
  const declined=candidates.filter(p=>evidence(p,true,audience).rejected)
  const visible=candidates.filter(p=>!declined.includes(p))
  rows=visible.map(p=>[p,plan(p)]).filter(([,s])=>s)
  const dropped=visible.length-rows.length
  rows.sort((a,b)=>rating(...b).score-rating(...a).score)
  if($('order').value==='low') rows.sort(lower)
  if($('order').value==='late') rows.sort((a,b)=>b[0].start-a[0].start)
  const idx=rows.findIndex(([p])=>p.id===active)
  ;[selected,agenda]=rows[idx<0?0:idx]||[null,null]
  active=selected?.id||''
  $('count').textContent=rows.length+' 条室内路线'
  $('hints').innerHTML=(declined.length?'<p class="muted">原站标记了不感兴趣，已隐藏 '+declined.map(x=>x.place).join('、')+' 的演出。</p>':'')+(volatile?'<p class="warning">浏览器不允许保存，收藏只在本次打开时有效。</p>':'')+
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
  return '<label class="field">'+label+'<input type="number" min="0" step="0.01" max="99999.99" data-money="'+key+'" value="'+(n??'')+'" inputmode="decimal" placeholder="未填写"></label>'
}
function plan(p) {
  const selection=evidence(p,true,audience)
  return schedule(p,at(),selection.skipMeal?{...opts(p),meal:false}:opts(p),quotes.get(p.id))
}
function account(p,s) {
  const units=s.ownTicket?'自行填写':s.tier!=null?price(s.tier/2)+' × 2':'暂无报价'
  const label=p.kind==='self'?(p.id==='xiyue'?'包厢整段':'大堂吧'):'票款'
  const total=moneyLine(s)
  const food=s.quote
  const parts=['<div class="pairline"><span>双人'+label+' · '+units+'</span><strong>'+price(s.ticket)+'</strong></div>']
  if(s.meal)parts.push('<div class="pairline"><span>晚饭 · '+(s.food!=null?'自行填写':'未计入')+'</span><strong>'+price(s.food)+'</strong></div>')
  if(s.split)parts.push('<div class="pairline sum"><span>'+total+'</span><strong>'+(s.split[0]===s.split[1]?'AA '+price(s.split[0])+'/人':s.split.map(price).join(' + '))+'</strong></div>')
  if(s.meal&&s.food==null&&food)parts.push('<p class="coupon-alert">今晚核销待确认 · '+food.time+' 记录 '+price(food.amount)+'</p><p>'+food.title+'。'+offersNote[p.id]+' '+url(food.url,'查看使用须知')+' '+url(food.source,'查记录')+'</p><button class="edit-cost" data-rules>核对餐券及有晚市规则的备选 ›</button>')
  if(s.value==null)parts.push('<p>缺少'+[s.food==null?'晚餐':'',s.ticket==null?label:''].filter(Boolean).join('和')+'报价，暂不合计。</p>')
  if(!s.meal)parts.push('<p>自行用餐，未计餐费。</p>')
  if(s.ticket!=null&&s.food==null&&Math.round(s.ticket*100)%2===0)parts.push('<p>仅活动费平分 '+price(s.ticket/2)+'/人，晚饭另计。</p>')
  if(p.foodPhone&&s.meal)parts.push('<a href="tel:'+p.foodPhone+'">问餐厅 '+p.foodPhone+' ↗</a>')
  parts.push('<button class="edit-cost" data-cost>查看票档和调整金额 ›</button>')
  return parts.join('')
}
function pricing(p,s) {
  const tickets=p.pairs?.length?'<div class="tiers">'+p.pairs.map(n=>'<button data-pair="'+n+'" aria-pressed="'+(!s.ownTicket&&n===s.tier)+'">'+price(n/2)+' × 2 = '+price(n)+'</button>').join('')+'</div>':''
  const single=!p.pairs&&p.prices?' 项目票档 '+p.prices.map(price).join('、')+'，未计入合计。':''
  $('total').textContent=moneyLine(s)
  $('pricing').innerHTML='<p>'+p.check+single+'</p>'+tickets+
    '<div class="fields">'+field('ticket',p.kind==='self'?'门店整段报价':'两人票款',opts(p).ticket)+
    (s.meal?field('food','晚饭双人实付',opts(p).food):'')+'</div><p class="fine">只填确认过的两人合计，清空恢复公开价格。未下单，余票、连座、加价以结算为准。交通和住宿不计入。</p>'
}
function displayWish(){
  $('wish').textContent=$('wish-input').value.trim()||'今年最后一张合照，和明年第一句新年快乐。'
}
$('wish-input').addEventListener('input',displayWish)
function renderDetail(){
  const p=selected, s=agenda
  $('manual').hidden=true
  $('message').textContent=''
  $('custom').hidden=!p
  if(!p){
    $('detail').innerHTML='<div class="empty">暂无匹配的行程。<br><button class="outline" data-reset>重置条件</button> <button class="outline" data-back>返回筛选</button></div>'
    return
  }
  const fit=rating(p,s).reason
  const mealDeclined=evidence(p,true,audience).skipMeal
  const maps='https://uri.amap.com/search?keyword='+encodeURIComponent(s.destination)+'&city=北京&callnative=1'
  const late=Date.now()>=newYear-(1440-s.checkin)*60000
  const steps=s.steps.map(step=>'<li class="'+(step.t===1440?'midnight':'')+'"><time>'+clock(step.t)+'</time><div><b>'+
      (step.url?url(step.url,step.title):step.title)+'</b><p>'+step.desc+'</p></div></li>').join('')
  $('detail').innerHTML='<div class="stub"><div><span>12.31 &nbsp; / &nbsp; 两人夜间行程</span><h2 tabindex="-1" id="selected">'+p.place+' · '+planTitle(p,s)+'</h2></div>'+favoriteButton(p)+'</div>'+
    '<div class="paper"><div class="where">'+chip(p)+url(maps,s.destination)+'</div>'+
    '<p class="muted">'+p.address+(p.same?' · 同楼安排':' · 进场可能经过室外')+'</p>'+
    (fit?'<p class="match">'+fit+'</p>':'')+
    '<p class="zero">'+(s.meal?p.fit:p.zero)+'</p>'+
    '<div class="receipt" id="receipt">'+account(p,s)+'</div>'+
    (late?'<p class="warning">已到建议入场时间，出发前请确认还能否入场。</p>':'')+
    (s.ticket==null?'<p class="fine">'+p.check+'</p>':'')+
    '<div class="sources">'+links(p.links)+(p.phone?'<a href="tel:'+p.phone+'">'+(p.phone==='010-66552100'?'票务 ':'致电 ')+p.phone+'</a>':'')+'</div>'+
    '<div class="adjust"><label>最早见面 <select id="detail-at" aria-label="调整见面时间">'+makeHours(at())+'</select></label>'+
    (p.dinner&&!mealDeclined?toggle('meal','晚饭',s.meal,s.canMeal):'')+(p.extra?toggle('play','双人互动',s.play,s.canPlay):'')+'</div>'+
    (!s.meal?'<p class="muted">'+(mealDeclined?'这家店有人选了不要，已跳过。':s.canMeal?'已跳过晚饭。':p.dinner?'这时见面，赶不及从容吃完晚饭。':'此路线仅含演出。')+'建议提前吃好，预算不含晚饭。</p>':'')+
    (s.play?'<p class="fine">双人互动无需额外消费。</p>':'')+
    (s.at>at()?'<p class="fine">建议 '+clock(s.at)+' 会合，避免过早到场等候。</p>':'')+
    '<ol class="timeline">'+steps+'</ol><div class="note"><b>出发前</b> '+p.note+'</div>'+
    '<p class="fine">'+(p.end?'':'未确认具体散场时间。')+'散场后自由安排，未加入返程。余票和当天营业以场馆为准。</p></div>'
  $('memory-show').textContent=p.show
  $('memory-place').textContent=p.place+'　·　'+clock(p.start)+'　/　'+p.building
  displayWish()
  pricing(p,s)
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
  $('same').checked=$('saved').checked=$('priced').checked=false
  readPrefs(true);hadCancellation=false
  $('order').value='best'
  render()
  view(false,false)
  $('browse').scrollIntoView({block:'start'})
}
function load(){
  const params=readHash(location.hash)
  area=''; kind=''
  hadCancellation=params.cancelled
  $('removed').open=plans.some(p=>p.blocked&&p.id===params.id)
  $('same').checked=params.same||params.cancelled
  const filters=new URLSearchParams(location.hash.slice(1))
  $('priced').checked=filters.get('priced')==='1'
  $('coupons').open=filters.get('coupons')==='1'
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
  if(params.id && active!==params.id){
    $('hints').insertAdjacentHTML('afterbegin','<p class="warning">原路线与时间、偏好或可选票档不符，请重新选择。</p>')
  }
}
window.addEventListener('hashchange',load)
window.addEventListener('storage',e=>{
  if(e.key==='liangren.beijing.v2'||e.key===null){readPrefs();render()}
  if(['liangren.mt.market.21','liangren.mt.changed.23'].includes(e.key)){fresh();render()}
})
window.addEventListener('pageshow',e=>{
  if(e.persisted){shared=null;readPrefs();fresh();render()}
})
$('resync').onclick=()=>{
  readPrefs(true)
  fresh()
  active=''
  $('order').value='best'
  render()
  $('pref-status').textContent='已重读 · '+$('pref-status').textContent
}
$('query').addEventListener('input',render)
for (const k of ['same','saved','order','at','priced']) $(k).addEventListener('change',render)
for (const k of ['a','b']) $(k).addEventListener('input',routeLinks)
$('reset').onclick=reset
$('list-view').onclick=()=>view(false)
$('detail-view').onclick=()=>view(true)
document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const d=button.dataset
  if(d.person!==undefined&&choices.includes(d.tag)){
    dirty=true
    const n=Number(d.person)
    prefs[n]=prefs[n].includes(d.tag)?prefs[n].filter(t=>t!==d.tag):prefs[n].concat(d.tag)
    active=''
    $('order').value='best'
    render()
    return
  }
  if(d.rules!==undefined){
    view(false,false)
    $('coupons').open=true
    $('coupons').scrollIntoView({block:'start'})
    return
  }
  if(d.cost!==undefined){
    $('cost').open=true
    $('cost').scrollIntoView({block:'center'})
    return
  }
  if(d.pair&&selected?.pairs?.includes(Number(d.pair))){
    options.set(active,{...opts(selected),tier:Number(d.pair),ticket:null})
    render()
    return
  }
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
    $('cost').open=false
    document.querySelector('.ticket').scrollTop=0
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
    if(n===null&&target.value!==''){target.value=opts(selected)[key]??''; return}
    options.set(active,{...opts(selected),[key]:n})
    agenda=plan(selected)
    const row=rows.find(([p])=>p===selected)
    if(row)row[1]=agenda
    if($('order').value==='low')rows.sort(lower)
    $('total').textContent=moneyLine(agenda)
    $('receipt').innerHTML=account(selected,agenda)
    document.querySelectorAll('[data-pair]').forEach(node=>node.setAttribute('aria-pressed',!agenda.ownTicket&&Number(node.dataset.pair)===agenda.tier))
    $('message').textContent=''
    $('manual').hidden=true
    renderList()
  }
})
function payload(){
  const p=selected
  const href=location.origin+'/night/'+shareHash(p.id,at(),$('same').checked,opts(p))
  const text=['12 月 31 日 · '+p.place+' / '+planTitle(p,agenda),agenda.destination+'，'+p.address, ...agenda.steps.map(x=>clock(x.t)+' '+x.title),
    (agenda.ticket==null?'活动票价待确认':'双人活动 '+price(agenda.ticket))+(agenda.meal?'，晚饭 '+(agenda.food!=null?price(agenda.food):agenda.quote?agenda.quote.time+' 记录 '+price(agenda.quote.amount)+'，今晚未确认可用，不计入':'待确认'):''),
    (agenda.value==null?'金额不全，暂不合计':moneyLine(agenda))+'，不含交通住宿'+(agenda.meal?'':'和晚饭'),p.zero,p.note,'跨年场次和预约以场馆确认为准。'].join('\n')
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
