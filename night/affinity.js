// Only use the original planner's preference fields. Never read a room code,
// location, actor identifier, order detail or credentials.
const handoff='liangren.night.choice.20261231'
const types=['曲艺','电影','音乐','唱歌','西餐','咖啡','川菜','面食','江浙菜','下午茶']
const stores=['mt1860385958','mt1388084439','mt1578110626','mt1540257737']
const themes={
  wanshoulu:['曲艺','川菜'],wukesong:['音乐','面食'],lize:['电影','江浙菜'],
  xiyue:['唱歌','西餐'],sheraton:['咖啡'],tianqiao:['音乐','西餐'],
  door:['音乐'],bjhall:['音乐']
}
const integer=value=>Number.isSafeInteger(value)&&value>=0
function validDay(day,time,now){
  return integer(time)&&time>0&&time<=now+60000&&new Date(time+28800000).toISOString().slice(0,10)===day
}
function validProfile(mt,now) {
  if(!mt||![1,2].includes(mt.version)||!Array.isArray(mt.items)||!mt.items.length||mt.items.length>120||
    !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(mt.day)||!Number.isFinite(Date.parse(mt.day))||
    !integer(mt.matched)||!integer(mt.eligible)||!integer(mt.scanned)||mt.matched>mt.eligible||mt.eligible>mt.scanned)return false
  if(mt.version===2&&(!validDay(mt.day,mt.captured,now)||!mt.audit))return false
  const seen=new Set()
  let n=0
  for(const row of mt.items){
    if(!row||typeof row.key!=='string'||seen.has(row.key)||!integer(row.n)||!row.n||
      !integer(row.pair)||!integer(row.weak??0)||row.pair+(row.weak??0)>row.n||
      !Number.isFinite(row.power)||row.power<0)return false
    seen.add(row.key);n+=row.n
  }
  return n===mt.matched
}
// Keep broad category labels only when there is positive evidence.
// A peer vote, stored favourite and an inferred interest have separate meanings.
export function categoryHints(data,now=Date.now()){
  const mt=data?.mt
  const blank={orders:[],saved:[],day:''}
  if(data?.learn!==true||!validProfile(mt,now))return blank
  const allowed=types.filter(t=>!Array.isArray(data.muted)||!data.muted.includes(t))
  const orders=allowed.filter(t=>mt.items.some(r=>r.key===t&&r.n>(r.weak||0)&&(mt.countsOnly===true||r.power>0)))
  const s=mt.saved
  const saved=validDay(s?.day,s?.captured,now)?allowed.filter(t=>
    [s.topics?.[t],s.products?.[t]].some(v=>integer(v)&&v>0)):[]
  return {orders,saved,day:mt.day}
}
// Called only when a user follows a night link from a loaded co-editing page.
// A one-shot transfer within this tab, with no network request. No room info.
export function captureNightChoices(event,ready,settings,shared) {
  if(!event?.isTrusted||!event.target?.closest?.('a#night-link, a.night-show-action'))return
  try {
    sessionStorage.removeItem(handoff)
    if(!ready)return
    const hints=shared?categoryHints(settings):null
    const votes={}
    for(const store of stores) {
      const vote=settings.joint?.[store]
      if(!vote)continue
      if(vote.me===-1||vote.peer===-1)votes[store]='no'
      else if(vote.me===2&&vote.peer===2)votes[store]='both'
      else if(vote.me===2||vote.peer===2)votes[store]='one'
      else if(vote.idea)votes[store]='idea'
    }
    sessionStorage.setItem(handoff,JSON.stringify({hints,votes,tm:Date.now()}))
  } catch {}
}
export function sharedForVisit(now=Date.now()){
  try {
    const text=sessionStorage.getItem(handoff)
    sessionStorage.removeItem(handoff)
    if(!text)return null
    const data=JSON.parse(text)
    if(!integer(data.tm)||now-data.tm>120000||data.tm>now)return null
    const votes={}
    for(const key of stores)if(['both','one','no','idea'].includes(data.votes?.[key]))votes[key]=data.votes[key]
    const labels=a=>types.filter(k=>Array.isArray(a)&&a.includes(k))
    return {votes,hints:data.hints?{orders:labels(data.hints.orders),saved:labels(data.hints.saved)}:null}
  }catch{return null}
}
export function profile(data,shared){
  const single=categoryHints(data)
  const allow=t=>!Array.isArray(data?.muted)||!data.muted.includes(t)
  const hints=shared?.hints?{orders:shared.hints.orders.filter(allow),saved:shared.hints.saved.filter(allow)}:single
  const marks={},shows={}
  for(const id of stores){
    const m=data?.marks?.[id]
    if(['要去','不感兴趣','收藏','待定'].includes(m))marks[id]=m
    else if(data?.stars?.[id]===true)marks[id]='收藏'
  }
  for(const id of ['50052','48881','49727']){
    const d=data?.performances?.[id]
    if(!d||typeof d!=='object'||(d.time&&d.time!=='2026-12-31 22:30'))continue
    if(['要去','不感兴趣','收藏','待定'].includes(d.mark))shows[id]=d.mark
    else if(d.star===true)shows[id]='收藏'
  }
  return {...hints,shared:!!shared?.hints,linked:!!shared,marks,shows,votes:shared?.votes||{},disabled:data?.learn===false&&!shared?.hints}
}
export function evidence(p,meal,profile) {
  if(!profile)return {score:0,hits:[]}
  const key=p.offer?.[0],show=profile.shows[p.event],v=profile.votes[key],m=profile.marks[key]
  const rejected=show==='不感兴趣'
  const skipMeal=v==='no'||m==='不感兴趣'
  let score=0
  const hits=[]
  function add(n,t){score+=n;hits.push(t)}
  if(show==='要去'||show==='收藏')add(32,'原站演出清单 · '+show)
  if(show==='待定')add(2,'演出待定')
  if(meal&&!skipMeal){
    if(v==='both')add(48,'两人都投了想去这家餐厅')
    if(v==='one')add(16,'共编中一方想去这家餐厅')
    if(v==='idea')add(4,'共编备选餐厅')
    if(m==='要去'||m==='收藏')add(13,'原站餐厅清单 · '+m)
  }
  const labels=(themes[p.id]||[]).slice(0,meal&&!skipMeal?2:1)
  const lead=profile.shared?'共享':'本机'
  for(const t of labels) {
    if(profile.orders.includes(t))add(8,lead+'消费分类 · '+t)
    if(profile.saved.includes(t))add(6,lead+'收藏分类 · '+t)
  }
  return {score,hits,rejected,skipMeal}
}
