import { plans, kinds } from './events.js?v=46'

export const newYear = Date.parse('2027-01-01T00:00:00+08:00')
export const archive = newYear + 3 * 3600000
export const pad = n => String(n).padStart(2,'0')
export function clock(n) {
  return (n >= 1440 ? '次日 ' : '') + pad(Math.floor(n / 60) % 24) + ':' + pad(n % 60)
}
export function countdown(now) {
  const s = Math.max(0, Math.ceil((newYear-now)/1000))
  return [Math.floor(s / 3600),Math.floor(s / 60) % 60, s % 60].map(pad).join(':')
}
export function money(raw) {
  return /^\d{1,5}$/.test(String(raw)) ? Number(raw) : null
}
export function minutes(time) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return 1170
  const [h,m] = time.split(':').map(Number)
  return Math.max(960,Math.min(1330,h*60+m))
}
export function readHash(hash) {
  const p = new URLSearchParams(hash.replace(/^#/,''))
  const id = plans.find(x => x.id === p.get('id'))?.id || ''
  return {
    id, at:minutes(p.get('at')), same:p.get('in')==='1',
    a:(p.get('a')||'').slice(0,60), b:(p.get('b')||'').slice(0,60),
    q:(p.get('q')||'').slice(0,60),
    opts:id ? {meal:p.get('meal')!=='0', play:p.get('play')!=='0', ticket:money(p.get('ticket')), food:money(p.get('food')), fun:money(p.get('fun'))} : {}
  }
}
// Only an allowlist of itinerary options leaves this device when sharing.
// Never serialize the two departure points, favourites or search history.
export function shareHash(id,at,same,opts={}) {
  const p = new URLSearchParams({id,at:clock(at)})
  if (same) p.set('in','1')
  for (const key of ['meal','play']) if (opts[key]===false) p.set(key,'0')
  for (const key of ['ticket','food','fun']) if (money(opts[key])!==null) p.set(key,opts[key])
  return '#' + p.toString()
}
export function schedule(p,at,opts={}) {
  const checkin = p.start - p.lead
  if (at>checkin) return null
  const mealWindow = p.dinner ? Math.min(checkin-10,p.dinner[2])-at-10 : 0
  const canMeal = mealWindow>=50
  const duration = Math.min(mealWindow,75)
  const meal = canMeal && opts.meal!==false
  const canPlay = Boolean(p.extra && (!meal || duration===75) && at+10+(meal?10+duration:0)+p.extra[1]<=Math.min(checkin-10,p.extra[3]))
  const play = canPlay && opts.play!==false
  const food = meal ? money(opts.food) ?? p.dinner[1] : 0
  const fun = play ? money(opts.fun) ?? p.extra[2] : 0
  const ticket = money(opts.ticket) ?? (p.prices ? p.prices[0]*2 : p.allowance)
  const steps = []
  const push = (t,title,desc='',url='') => steps.push({t,title,desc,url})
  if (at<checkin) {
    push(at,(meal||play)?p.meet:'场馆会合', (meal||play)?p.building:p.venue)
  }
  let cursor=at
  if (meal) {
    cursor=at+10
    push(cursor, p.dinner[0],'预留 '+duration+' 分钟。'+(duration<75?'时间较紧，确认还能点餐，有排队就换同层简餐。':'排队太久就换同层快餐。'),p.dinner[3])
    cursor+=duration
  }
  if (play) {
    cursor+=10
    push(cursor,p.extra[0],'预留 '+p.extra[1]+' 分钟，可跳过。',p.extra[4])
    cursor+=p.extra[1]
  }
  if (checkin-cursor>=30) {
    push(cursor+10,'留给两个人的时间','找个室内座位，挑一张今年最喜欢的合照。')
  }
  push(checkin,(at===checkin?'会合 · ':'')+((p.prices||p.kind==='film')?'提前检票':'确认预订、入座'),p.venue)
  push(p.start,p.show,p.kind==='self'?'建议预订时段，以门店答复为准。':'12 月 31 日晚场')
  push(1440,p.kind==='live'?'跟大家一起倒数':p.kind==='film'?'在银幕前跨年':p.kind==='self'?'两个人数到新年':'迎接 2027',p.zero)
  if (p.end) push(p.end,p.kind==='film'?'预计散场':'建议离场','按当晚情况安排下一站。')
  return {steps,meal,play,canMeal,canPlay,food,fun,ticket,total:food+fun+ticket,
    destination: (meal||play)?p.building:p.venue, checkin}
}
export function tokens(q) {
  return q.toLowerCase().replace(/(北京|情侣|双人|室内|约会|氛围|跨年夜?|202[67]|今晚|12月31日|想去|最好|有点|可以|一起|哪里|的|区)/g,' ')
    .replace(/(海淀|西城|房山|丰台|合唱|倒(?:数|计时)|音乐会|脱口秀|晚饭|晚餐|同楼|零点|现场|ktv)/g,' $1 ')
    .split(/[\s,.，。·、+／/!！?？]+/u).filter(Boolean)
}
export function matches(p,query) {
  const index = [p.area,p.place,p.title,p.show,p.building,p.venue,p.tags,p.address,p.dinner?.[0],p.extra?.[0],
    kinds[p.kind],p.kind==='live'?'零点 倒数 现场 合唱':p.kind==='self'?'零点 自己':'',
    p.same?'同楼 同一栋 商场':'',p.dinner?'晚饭 晚餐 吃饭':''].join(' ').toLowerCase().replaceAll('区','')
  return tokens(query).every(q=>index.includes(q))
}
export function route(from,to) {
  const q = new URLSearchParams({origin:from.trim(),destination:to,mode:'transit',region:'北京',output:'html',src:'pionneerz.date'})
  return 'https://api.map.baidu.com/direction?' + q
}
