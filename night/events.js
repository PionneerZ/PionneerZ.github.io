// Source snapshots for the night of 2026-12-31, Beijing. Amounts are RMB.
// Each late show is independent of the early performance at the same venue.
const city = 'https://whlyj.beijing.gov.cn/ggfw/wh/202009/t20200904_1997492.html'
const xhm = id => 'https://www.xhmpw.com/t' + id + '.html'
export const kinds = { live:'现场倒计时', theme:'跨年专场', self:'两人倒数', film:'电影过零点' }
export const warning = {
  terms:'保利 国际 影城 天安门 CINITY 7号厅 8号厅 零点 经典金曲 民谣 摇滚 派对',
  text:'保利天安门店 22:30 的厅号与节目资料有出入。合唱和脱口秀请先向影院核对，暂不排进行程。',
  links:[['节目表',city],['合唱票页',xhm(50151)]]
}
// start and end are minutes from Dec 31 midnight. 1470 means Jan 1 00:30.
// Dinner and flexible activities use estimated totals for two. Show prices
// are printed tiers only. No assumption is made about current ticket stock.
export const plans = [
  {
    id:'yangqiao', area:'丰台', place:'角门东', kind:'live', same:true,
    title:'一起唱到零点', show:'《我们的歌》流行金曲 Live', tags:'华谊兄弟 洋桥 大红门 合唱 演唱会 唱歌 角门东站',
    building:'银泰百货（北京大红门店）', meet:'1 层星巴克 · 西 7 门', venue:'华谊兄弟影院（洋桥店）6 层',
    address:'马家堡东路 101 号院 10 号楼', start:1350, lead:30, prices:[116,196,336,436],
    dinner:['5 层 · 绿茶餐厅 L5-02',150,1260,'https://map.gaode.com/place/B0FFHXQ5G0'],
    extra:['1 层喝杯热饮，交换新年愿望',35,60,1305],
    zero:'节目介绍写明有全场倒计时。想跟大家一起唱，认准 22:30 晚场。',
    note:'另有 20:30 早场。演出页提示无寄存、禁带外食，大件行李先放好。先问影院晚场入口和散场出口。',
    phone:'010-56530888', links:[['节目介绍','https://huodong.com/event/detail/qmxlkk'],['晚场票档','https://www.goupiaotong.com.cn/Product/65027.shtml'],['绿茶官网','https://www.china-greentea.com.cn/store-layout'],['影院地址','https://h5.imanm.com/moviev3/cinamermoviedetails/779/2435']]
  },
  {
    id:'wanshoulu', area:'海淀', place:'万寿路', kind:'theme', same:true,
    title:'先吃烤鸭，再去听喜剧', show:'嘻哈包袱铺 · 跨年即兴脱口秀', tags:'万寿路 五棵松 狂欢倒计时 喜剧 笑咖 完美世界影城 相声',
    building:'凯德晶品购物中心', meet:'5 层 · 羲和雅苑门口', venue:'4 层 · 笑咖喜剧完美嘻哈小剧场',
    address:'复兴路 51 号', start:1350, lead:30, prices:[99,180,280,380],
    dinner:['5 层 · 羲和雅苑烤鸭坊',240,1250,'https://www.dianping.com/shop/13797957/photos/album'],
    extra:['在商场选一对新年小礼物',30,60,1300],
    zero:'票页标题有“狂欢倒计时”，另有页面标到 23:59。先问剧场是否会带全场倒数。',
    note:'场地在万寿路凯德晶品 4 层完美世界影城旁，别走到五棵松万达。订票前看清晚场和座位类型。',
    links:[['场次与票档','https://xhmpw.com/t50052.html'],['市文旅局节目表',city]]
  },
  {
    id:'tianqiao', area:'西城', place:'天桥', kind:'live', same:false,
    title:'唱给未来的自己', show:'疆进酒 ·《给未来的自己》', tags:'OMNI SPACE 合唱 演唱会 派对 Livehouse',
    building:'天桥艺术中心', meet:'2 层 · LINES 门口', venue:'疆进酒 OMNI SPACE · B103',
    address:'天桥南大街 9 号', start:1350, lead:40, prices:[128,158,258,358],
    dinner:['2 层 · LINES 西班牙餐厅',270,1245,'https://gs.ctrip.com/html5/you/foods/fooddetail/1/22478260.html'],
    extra:['餐后写两张给明年的明信片',35,0,1255],
    zero:'晚场节目名称写明跨年倒计时。喜欢 Livehouse 大合唱的话，选 22:30 这场。',
    note:'B103 在下沉广场，进场或排队可能经过室外。要全程在楼内，请改选角门东或万寿路。提前看票面是否有座。',
    links:[['节目与票档','https://www.goupiaotong.cn/mobile/Product/69046.shtml'],['市文旅局节目表',city],['场地信息','https://m.bj.bendibao.com/news/379509_7.html?src=amap']]
  },
  {
    id:'door', area:'西城', place:'北京坊', kind:'live', same:false,
    title:'去一场跨年派对', show:'《派对动物》跨年倒计时', tags:'门空间 The Door Space 演唱会 大栅栏 前门 Livehouse',
    building:'北京坊二期东侧', meet:'门空间 · 2 层检票处', venue:'门空间 The Door Space',
    address:'廊房头条 2 号院 1 号楼 2 层 01 号', start:1350, lead:40, prices:[128,158,258,358],
    zero:'市文旅局节目表列有跨年倒计时。喜欢人多、能一起喊新年的氛围，可以看这场。',
    note:'建议吃过晚饭再来。北京坊街区有露天路段，场馆进场排队可能在室外。别选成同名的早场。',
    links:[['晚场票档','https://goupiaotong.com.cn/mobile/buy/69355.shtml'],['市文旅局节目表',city],['场地地址','https://www.showstart.com/venue/15302011']]
  },
  {
    id:'wukesong', area:'海淀', place:'五棵松', kind:'theme', same:true, event:'48881',
    title:'泰餐、保龄球和圆舞曲', show:'维也纳圆舞曲乐团 · 2027 新年音乐会', tags:'古典 爱乐汇 都市音乐厅 运动 情侣',
    building:'北京五棵松万达广场', meet:'北区 6 层 · 泰香米门口', venue:'南区 6 层 601 · 爱乐汇都市音乐厅',
    address:'复兴路 69 号', start:1350, lead:30, prices:[180,280,480,680],
    dinner:['北区 6 层 602 · 泰香米泰国餐厅',300,1280,'/?v=continuity44b&open=mt1540257737'],
    extra:['3 层 · 不可思议运动街区打保龄球',40,120,1305,'/?v=continuity44b&open=q1148799767'],
    zero:'有新年音乐会的仪式感，未查到全场倒数安排。音乐厅和都市剧场有不同节目。',
    note:'餐厅与音乐厅分属北区和南区，留出走路时间。先核对跨区通道和 22 点后的入场口，运动项目看排队情况。',
    links:[['晚场详情','https://www.goupiaotong.com.cn/Product/64707.shtml'],['市文旅局节目表',city],['运动场地','https://you.ctrip.com/sight/beijing1/143171367.html']]
  },
  {
    id:'xiyue', area:'房山', place:'良乡大学城北', kind:'self', same:true,
    title:'包个小房间唱到明年', show:'宝乐迪量贩 KTV · 双人小包', tags:'良乡 房山线 熙悦天街 唱歌 卡拉OK 便宜 私人',
    building:'龙湖北京熙悦天街', meet:'A 馆 5 层 · 萨莉亚门口', venue:'宝乐迪量贩 KTV（熙悦天街店）5 层',
    address:'良乡大学城北 · 熙悦天街', start:1290, lead:15, end:1470, allowance:360,
    dinner:['A 馆 5 层 · 萨莉亚',100,1250,'https://shop.saizeriya.co.jp/sz_restaurant/spot/detail?code=240118'],
    extra:['各挑三首歌，给对方留一首惊喜',30,0,1265],
    zero:'建议订 21:30 到次日 00:30 的包厢。23:55 暂停点歌，打开本页倒计时，两个人一起跨年。',
    note:'时段为建议，先电话确认小包、整段价、最低消费、跨年营业和夜间电梯。注意店名是熙悦天街。',
    phone:'010-69362768', links:[['门店位置','https://jt.dushiquan.net/beijing/station_1915/zb/6.html'],['餐厅地址','https://shop.saizeriya.co.jp/sz_restaurant/spot/detail?code=240118']]
  },
  {
    id:'sheraton', area:'丰台', place:'丽泽', kind:'self', same:true,
    title:'中庭里慢慢聊到新年', show:'新青海喜来登 · 大堂吧 The Lounge', tags:'酒店 约会 安静 浪漫 丽泽商务区',
    building:'北京新青海喜来登酒店', meet:'酒店大堂 · 前台内侧', venue:'酒店中庭 · The Lounge',
    address:'丽泽金融商务区', start:1305, lead:10, end:1455, allowance:200,
    dinner:['酒店内 · Qing Hai 餐厅',400,1280,'https://www.marriott.com/en-us/hotels/bjssl-sheraton-beijing-lize-hotel/dining/'],
    extra:['点一份甜品，交换年度照片',35,80,1280],
    zero:'官网列出大堂吧常规营业到次日 00:30。建议两人坐到 00:15，一起看本页倒数。',
    note:'没有确认官方跨年派对。致电酒店转 3510，先问当晚营业、可否预留双人位及最低消费。住宿另订。',
    phone:'010-63398888', links:[['酒店餐饮官网','https://www.marriott.com/en-us/hotels/bjssl-sheraton-beijing-lize-hotel/dining/']]
  },
  {
    id:'meilanfang', area:'西城', place:'车公庄', kind:'theme', same:false, event:'50166',
    title:'听一场中式新年音乐会', show:'《花好月圆 · 福启 2027》跨年音乐会', tags:'梅兰芳 民乐 剧院 新年',
    building:'梅兰芳大剧院', meet:'大剧场 · 检票处', venue:'梅兰芳大剧院 · 大剧场', address:'平安里西大街 32 号',
    start:1350, lead:35, prices:[100,180,280,380,480,580],
    zero:'适合喜欢坐着听音乐的两个人。跨年主题明确，现场倒数和实际结束时间待确认。',
    note:'建议用餐后在大剧场会合。提前核对检票口、取票方式和当晚交通。',
    links:[['票务详情',xhm(50166)],['节目表',city]]
  },
  {
    id:'ncpa', area:'西城', place:'国家大剧院', kind:'theme', same:false, event:'49676',
    title:'最后一小时，听迎钟声', show:'国家大剧院 · 迎钟声音乐会', tags:'古典 迎新 音乐厅 天安门',
    building:'国家大剧院', meet:'音乐厅 · 检票处', venue:'国家大剧院音乐厅', address:'西长安街 2 号',
    start:1380, lead:50, prices:[780,880,980],
    zero:'23:00 开场，主题是迎钟声。适合想盛装赴约的两个人，未确认有观众一起喊倒数。',
    note:'建议吃完饭再来。入场安检和从下车点到入口都需留时间，周边可能有交通管制或室外排队。认准 23:00。',
    links:[['晚场详情',xhm(49676)],['市文旅局节目表',city]]
  },
  {
    id:'bjhall', area:'西城', place:'西单', kind:'theme', same:false, event:'49727',
    title:'在北京音乐厅等钟声', show:'《凯旋之夜》迎钟声新年音乐会', tags:'古典 北京音乐厅 迎新 国家大剧院附近',
    building:'北京音乐厅', meet:'北京音乐厅 · 检票处', venue:'北京音乐厅', address:'北新华街 1 号',
    start:1350, lead:40, prices:[280,480,680,880,1080,2027],
    zero:'迎钟声主题，适合把听音乐作为跨年的主节目。现场是否集体倒数待确认。',
    note:'建议用餐后到音乐厅会合，预留取票和安检时间。票档可能包含套票，下单时看两人实付金额。',
    links:[['节目与票档',xhm(49727)],['北京日报报道','https://xinwen.bjd.com.cn/content/s6b306fd3e4b0e42f8f04a674.html']]
  },
  {
    id:'lize', area:'丰台', place:'丽泽天街', kind:'film', same:true,
    title:'把新年留给一场喜剧', show:'《无名之辈：意义非凡》', tags:'电影 万象影城 杜比 商场 夜场',
    building:'龙湖北京丽泽天街', meet:'4 层 · 小大董门口', venue:'万象影城（北京丽泽天街）4 层',
    address:'丽泽商务区 · 丽泽天街', start:1370, lead:25, end:1502, allowance:140,
    dinner:['4 层 · 小大董',280,1270,'https://www.trip.com/restaurant/china/beijing/detail/restaurant-129607921/'],
    extra:['同层喝点东西，写封给明年的信',45,50,1290],
    zero:'电影会放到次日 01:02，放映厅内没有安排倒数。手机静音，散场再互道新年快乐。',
    note:'选择 12 月 31 日 22:50 的场次。排片可能调整，先在猫眼确认选座和夜间电梯位置。',
    links:[['猫眼排片','https://www.maoyan.com/cinema/36774?movieId=1335906&poi=1304407136'],['商场资料','https://www.bjft.gov.cn/fengtaishibao/html/2026-11/16/content_9504_20027059.htm']]
  }
]
