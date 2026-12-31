// Monetary inputs are in yuan, arithmetic and comparisons in integer fen.
// Unconfirmed food vouchers never become actual spending or part of a verified total.
export function money(raw) {
  return /^\d{1,5}(?:\.\d{1,2})?$/.test(String(raw)) ? Number(raw) : null
}
export const cents = v => Math.round(v * 100)
export const yuan = n => n == null ? '待确认' : '¥'+(cents(n)/100).toFixed(2)
export function localRead(key) {
  try {return JSON.parse(localStorage.getItem(key))} catch {return null}
}
export function voucher(p,market,changes,now=Date.now()) {
  if(!p.offer)return null
  const [shop,deal,name,title,record,stamp]=p.offer
  let latest=Date.parse(stamp), amount=record, invalid=0
  const id=shop+':'+deal
  if(Array.isArray(changes))for(const item of changes) {
    if(Array.isArray(item)&&item[0]===id&&Number.isFinite(item[1])&&item[1]<=now+60000)invalid=Math.max(invalid,item[1])
  }
  if(Array.isArray(market)&&market.length<=2000)for(const row of market) {
    if(!Array.isArray(row)||row.length!==6)continue
    const [store,n,d,t,v,checked]=row
    const when=typeof checked==='string'?Date.parse(checked):NaN
    if(store!==shop||d!==deal||name!==n||!Number.isFinite(when)||when<=latest||when>now+60000)continue
    if(t!==title){invalid=Math.max(invalid,when);continue}
    if(typeof v!=='number'||money(v)==null||v<record*.4||v>record*2)continue
    amount=v
    latest=when
  }
  if(latest<=invalid || latest>now+60000)return null
  const time=new Date(latest+28800000).toISOString().slice(5,16).replace('T',' ').replace('-','/')
  return {amount,title,time,url:'https://meishi.meituan.com/i/deal/'+deal,source:'/deals/#'+shop+'-'+deal}
}
export function bill(p,meal,opts={},quote=null) {
  const tier=p.pairs?.includes(opts.tier)?opts.tier:p.pairs?.[0]
  const ownTicket=money(opts.ticket)!=null
  const ticket=money(opts.ticket)??tier??null
  const food=meal?money(opts.food):0
  const total=ticket==null||food==null?null:(cents(ticket)+cents(food))/100
  // A snapshot establishes a historical quote only. Do not price an unconfirmed redemption.
  const value=total
  const split=value==null?null:[Math.floor(cents(value)/2)/100,Math.ceil(cents(value)/2)/100]
  const label=total!=null?(ownTicket||meal?'按填写合计':'双人票款'):ticket!=null?'仅活动':'待核价'
  return {ticket,food,tier,ownTicket,total,value,split,quote:meal?quote:null,label}
}
export const choices=['少走路','现场演出','集体倒数','轻松聊天','有座','新奇体验','电影','咖啡小坐','省钱','室内','京味','驻京办','看风景','不花钱']
export function preferences(data){
  const tags=arr=>choices.filter(t=>Array.isArray(arr)&&arr.includes(t))
  return [tags(data?.mine),tags(data?.other)]
}
export function suited(p,s,prefs,signal){
  const tags=['室内',...(p.match||['现场演出','有座']),...(p.same?['少走路']:[])]
  const both=tags.filter(t=>prefs.every(person=>person.includes(t)))
  const hits=tags.filter(t=>prefs.some(person=>person.includes(t)))
  let score=(p.same?30:0)+(p.pairs?15:0)+(p.offer?8:0)
  if(p.id==='wanshoulu')score+=15
  if(p.id==='wukesong')score+=4
  if(p.kind==='live')score+=6
  if(prefs.some(person=>person.includes('省钱')))score-=s.ticket==null?48:Math.min(50,s.ticket/8)
  score+=signal?.score||0
  const explicit=both.length?'双方标签 · '+both.join('、'):hits.length?'符合标签 · '+hits.join('、'):''
  return {score:score+hits.length*14+both.length*18,reason:[explicit,...(signal?.hits||[])].filter(Boolean).join(' / ')}
}
