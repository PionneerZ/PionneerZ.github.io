// Small opt-in entry for the existing app. The ordinary planner keeps its own state.
import { plans as allPlans, warning } from './events.js?v=48'
import { archive, matches } from './planner.js?v=48'

const plans=allPlans.filter(p=>!p.blocked)
if (Date.now()<archive) {
  const style=document.createElement('style')
  style.textContent=`
    #night-link{isolation:isolate;position:relative;overflow:hidden;margin:0 0 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:14px 18px;background:radial-gradient(circle at 73% 130%,#b94357,transparent 42%),linear-gradient(118deg,#261d3c,#631f40);color:white;border-radius:16px;text-decoration:none;text-align:left;box-shadow:0 4px 12px #29152e10}
    #night-link::before{content:"✴";position:absolute;right:22%;bottom:-45px;font:126px/1 serif;color:#ffd38c36;transform:rotate(11deg);z-index:-1}
    #night-link b{display:block;font-size:17px;font-weight:750;line-height:1.45;color:white}
    #night-link small{display:block;color:#ffdfbd;font-size:12px;line-height:1.55;margin-top:3px}
    #night-link strong{font-size:13px;line-height:1.3;color:#59203a;background:#ffe6c0;border-radius:24px;padding:9px 14px;white-space:nowrap}
    .night-show-action{display:block;text-decoration:none;background:#fff2ef;color:#a61e39;font:600 13px/1.6 system-ui;padding:9px 12px;border-radius:10px;grid-column:1/-1}
    @media(max-width:540px){#night-link{padding:12px;gap:6px}#night-link b{font-size:15px}#night-link small{font-size:11px}#night-link strong{padding:8px 10px;font-size:12px}}
  `
  document.head.append(style)
  const bar=document.createElement('a')
  bar.id='night-link'
  bar.innerHTML='<span><b></b><small></small></span><strong>挑路线 ›</strong>'
  const headline=bar.querySelector('b'), caption=bar.querySelector('small')
  function suggest(q='') {
    const term=q.trim().slice(0,60)
    const n=term ? plans.filter(p=>matches(p,term)).length : 0
    const alert=/保利|7号厅|8号厅/.test(term)
    if(/洋桥|角门东|我们的歌/.test(term)){ headline.textContent='洋桥《我们的歌》已取消'; caption.textContent='查看大麦通知及其他跨年路线';bar.href='/night/?from=home#id=yangqiao';return }
    headline.textContent=alert?'保利场次待核对':n?'跨年夜 · 找到 '+n+' 条相关路线':'✦  一起跨到 2027'
    caption.textContent=alert?warning.text:'12.31 · '+plans.length+' 条室内路线 · 按本机偏好和已同步的共编选择排序'
    bar.href='/night/?from=home'+(n||alert?'#q='+encodeURIComponent(term):'')
  }
  const mount=()=>{
    const main=document.querySelector('main#content')
    if (!main || !main.querySelector('h1')) return
    const q=document.querySelector('input[name="query"]')?.value||''
    if(bar.parentElement!==main) {
      main.querySelector('h1').after(bar)
      suggest(q)
    }
    for(const a of main.querySelectorAll('article.show31 a[href*="xhmpw.com/t"]')) {
      const article=a.closest('article')
      const id=a.href.match(/\/t(\d+)\.html/)?.[1]
      const p=allPlans.find(x=>x.event===id && id)
      if((!p&&id!=='50151')||article.querySelector('.night-show-action')) continue
      const link=document.createElement('a')
      link.className='night-show-action'
      link.href=p?'/night/?from=home#id='+p.id:'/night/?from=home#q=保利'
      link.textContent=p?p.blocked?'本场暂无可选票档，查看其他晚场 ›':'排进 12 月 31 日晚间行程 ›':warning.text+' 查看来源 ›'
      article.append(link)
    }
  }
  let queued=false
  const observer=new MutationObserver(changes=>{
    if(Date.now()>=archive) {
      observer.disconnect()
      bar.remove()
      document.querySelectorAll('.night-show-action').forEach(a=>a.remove())
      return
    }
    if(queued || (bar.isConnected && !changes.some(change=>Array.from(change.addedNodes).some(node=>node.nodeType===1 &&
      (node.matches('article.show31,article.show31 a')||node.querySelector('article.show31')))))) return
    queued=true
    requestAnimationFrame(()=>{queued=false;mount()})
  })
  observer.observe(document.body,{childList:true,subtree:true})
  document.addEventListener('input',e=>{if(e.target.matches('input[name="query"]'))suggest(e.target.value)})
  document.addEventListener('click',()=>requestAnimationFrame(()=>{
    if (bar.isConnected) suggest(document.querySelector('input[name="query"]')?.value||'')
  }))
  mount()
}
