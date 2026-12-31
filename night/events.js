// Beijing, 2026-12-31. Record prices in CNY. Never infer a ticket total from an ambiguous tier.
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
// Dinner [location, reserved, finish by, link]. An absent quote is never a zero price.
export const plans = [
  {
    phone:'010-66552100',id:'wanshoulu',event:'50052', area:'海淀', place:'万寿路', kind:'live', same:true,
    title:'一顿川菜，一场即兴喜剧', show:'笑咖喜剧 · 跨年即兴脱口秀', tags:'万寿路 五棵松 狂欢倒计时 喜剧 笑咖 完美世界影城 相声',
    building:'凯德晶品购物中心', meet:'5 层 · 渝信川菜门口', venue:'4 层 · 笑咖喜剧完美嘻哈小剧场',
    address:'复兴路 51 号', start:1350, lead:60, prices:[99,180,280,380],
    dinner:['5 层 · 渝信川菜',null,1260,'https://www.yuxin1997.com/'],
    offer:['mt1860385958','777317707','渝信川菜 · 金牌水煮鱼（凯德晶品店）','【超级干饭】元气满满双人餐',118,'2026-12-28T00:08:11.628Z'],
    foodPhone:'010-66183918', extra:['各选一张照片，讲讲今年最开心的五分钟',15,0,1280],
    pairs:[198,360,560,760], check:'小红帽单独列出 22:30 晚场。已把数量调到两张，四档分别显示 198、360、560、760 元。一人一票，有座，未锁定连座。',
    match:['现场演出','集体倒数','新奇体验','有座','轻松聊天'], fit:'一段能安静说话的晚饭，接一场有座的即兴喜剧。先问清川菜辣度，餐后直接下楼。海报写明大屏倒计时。',
    zero:'演出海报明确安排剧场大屏零点倒计时，全场一起倒数。散场时间以现场为准。',
    note:'地铁万寿路站东北侧，怕冷可直接在商场落客。北 1 门进楼，扶梯上 4 层，完美世界影城旁 04–06。先确认夜间电梯。餐券要问 12 月 31 日晚能否用、是否加收茶位和餐具费。',
    links:[['小红帽晚场','https://xhmpw.com/t50052.html'],['倒计时海报','https://img.alicdn.com/imgextra/i4/2251059038/O1CN01AO1avCPiOMF1WPi6_!!2251059038.gif'],['渝信官网','https://www.yuxin1997.com/']]
  },
  {
    id:'tianqiao', area:'西城', place:'天桥', kind:'live', same:false,
    title:'唱给未来的自己', show:'疆进酒 ·《给未来的自己》', tags:'OMNI SPACE 合唱 演唱会 派对 Livehouse',
    building:'天桥艺术中心', meet:'2 层 · LINES 门口', venue:'疆进酒 OMNI SPACE · B103',
    address:'天桥南大街 9 号', start:1350, lead:60, prices:[128,158,258,358],
    match:['现场演出','新奇体验','集体倒数'], fit:'适合喜欢合唱的两个人。下沉广场可能需要室外排队，严格室内请跳过。',
    dinner:['2 层 · LINES 西班牙餐厅',null,1245,'https://gs.ctrip.com/html5/you/foods/fooddetail/1/22478260.html'],
    extra:['餐后写两张给明年的明信片',35,0,1255],
    check:'购票通把早晚场合并展示，无法核实 22:30 双人价。餐厅也未核到当晚双人套餐。',
    zero:'晚场节目名称写明跨年倒计时。喜欢 Livehouse 大合唱的话，选 22:30 这场。',
    note:'B103 在下沉广场，进场或排队可能经过室外。要全程在楼内，请改选角门东或万寿路。提前看票面是否有座。',
    links:[['节目与票档','https://www.goupiaotong.cn/mobile/Product/69046.shtml'],['市文旅局节目表',city],['场地信息','https://m.bj.bendibao.com/news/379509_7.html?src=amap']]
  },
  {
    id:'door', area:'西城', place:'北京坊', kind:'live', same:false,
    title:'去一场跨年派对', show:'《派对动物》跨年倒计时', tags:'门空间 The Door Space 演唱会 大栅栏 前门 Livehouse',
    building:'北京坊二期东侧', meet:'门空间 · 2 层检票处', venue:'门空间 The Door Space',
    address:'廊房头条 2 号院 1 号楼 2 层 01 号', start:1350, lead:60, prices:[128,158,258,358],
    match:['现场演出','新奇体验','集体倒数'], fit:'喜欢站着听歌、一起跳舞再考虑。进场可能经过露天街区。',
    check:'早晚场共用票档，尚不能确认晚场两张票合计。未安排晚饭。',
    zero:'市文旅局节目表列有跨年倒计时。喜欢人多、能一起喊新年的氛围，可以看这场。',
    note:'建议吃过晚饭再来。北京坊街区有露天路段，场馆进场排队可能在室外。别选成同名的早场。',
    links:[['晚场票档','https://goupiaotong.com.cn/mobile/buy/69355.shtml'],['市文旅局节目表',city],['场地地址','https://www.showstart.com/venue/15302011']]
  },
  {
    phone:'010-66552100',id:'wukesong', area:'海淀', place:'五棵松', kind:'theme', same:true, event:'48881',
    title:'两碗热粉，听一场圆舞曲', show:'维也纳圆舞曲乐团 · 2027 新年音乐会', tags:'古典 爱乐汇 都市音乐厅 运动 情侣',
    building:'北京五棵松万达广场', meet:'4 层 · 小满手工粉门口', venue:'南区 6 层 601 · 爱乐汇都市音乐厅',
    address:'复兴路 69 号', start:1350, lead:60, prices:[180,280,480,680],
    dinner:['4 层 4029 · 小满手工粉',null,1260,'https://us.trip.com/restaurant/china/beijing/detail/restaurant-142239969/'],
    offer:['mt1388084439','1322798491','小满手工粉（北京五棵松万达店）','【招牌双享】番茄+贵州酸汤牛肉粉配小酥肉双人餐',70.9,'2026-12-27T17:43:10.125Z'],
    foodPhone:'4001036177', extra:['两人各选一首歌，做一张新年歌单',15,0,1280],
    match:['现场演出','新奇体验','有座'], fit:'把预算留给有座的新年音乐会，晚饭吃得简单一些。喜欢仪式感又不想跳舞可以选这条。',
    pairs:[360,560,960,1360], check:'小红帽已选 12 月 31 日 22:30，数量 2，四档均可选。早场和未确认的折扣未计入。',
    zero:'有新年音乐会的仪式感，未查到全场倒数安排。音乐厅和都市剧场有不同节目。',
    note:'先确认去 6 层南区的室内通道，无行李寄存。运动街区线上只见可订明日，今天不安排保龄球。',
    links:[['小红帽晚场','https://xhmpw.com/t48881.html'],['入场须知','https://www.goupiaotong.com.cn/Product/64707.shtml'],['市文旅局节目表',city],['运动票日期','https://touch.piao.qunar.com/touch/detail_1148799767.html']]
  },
  {
    id:'xiyue', area:'房山', place:'良乡大学城北', kind:'self', same:true,
    title:'包个小房间唱到明年', show:'宝乐迪量贩 KTV · 双人小包', tags:'良乡 房山线 熙悦天街 唱歌 卡拉OK 便宜 私人',
    building:'龙湖北京熙悦天街', meet:'A 馆 5 层 · 萨莉亚门口', venue:'宝乐迪量贩 KTV（熙悦天街店）5 层',
    address:'良乡大学城北 · 熙悦天街', start:1290, lead:15, end:1470,
    match:['轻松聊天','新奇体验','有座'],fit:'适合想两人自己唱的夜晚。两地通勤不均衡，先确认能订整段再去。',
    check:'宝乐迪未公示 21:30 至次日 00:30 跨年小包价格。问清三小时总价、低消、服务费，别按日常小时价推算。',foodPhone:'010-69360334',
    dinner:['A 馆 5 层 · 萨莉亚',null,1250,'https://shop.saizeriya.co.jp/sz_restaurant/spot/detail?code=240118'],
    extra:['各挑三首歌，给对方留一首惊喜',30,0,1265],
    zero:'建议订 21:30 到次日 00:30 的包厢。23:55 暂停点歌，打开本页倒计时，两个人一起跨年。',
    note:'时段为建议，先电话确认小包、整段价、最低消费、跨年营业和夜间电梯。注意店名是熙悦天街。',
    phone:'010-69362768', links:[['门店位置','https://jt.dushiquan.net/beijing/station_1915/zb/6.html'],['餐厅地址','https://shop.saizeriya.co.jp/sz_restaurant/spot/detail?code=240118']]
  },
  {
    id:'sheraton', area:'丰台', place:'丽泽', kind:'self', same:true,
    title:'中庭里慢慢聊到新年', show:'新青海喜来登 · 大堂吧 The Lounge', tags:'酒店 约会 安静 浪漫 丽泽商务区',
    building:'北京新青海喜来登酒店', meet:'酒店大堂 · 前台内侧', venue:'酒店中庭 · The Lounge',
    address:'丽泽金融商务区', start:1305, lead:10, end:1455,
    match:['轻松聊天','有座','咖啡小坐'],fit:'两人坐着聊天，行李多或路上累了可以考虑。没有公布节日费用，先询价。',
    check:'普通营业时间不能代表当晚报价。总机转 3505 问青海餐厅双人晚饭，转 3510 问室内中庭两人低消、服务费和保留时段。',
    dinner:['酒店内 · Qing Hai 餐厅',null,1280,'https://www.marriott.com/en-us/hotels/bjssl-sheraton-beijing-lize-hotel/dining/'],
    extra:['交换年度照片，拍一张合影',25,0,1280],
    zero:'官网列出大堂吧常规营业到次日 00:30。建议两人坐到 00:15，一起看本页倒数。',
    note:'没有确认官方跨年派对。致电酒店转 3510，先问当晚营业、可否预留双人位及最低消费。住宿另订。',
    phone:'010-63398888', links:[['酒店餐饮官网','https://www.marriott.com/en-us/hotels/bjssl-sheraton-beijing-lize-hotel/dining/']]
  },
  {
    id:'meilanfang', area:'西城', place:'车公庄', kind:'theme', same:false, event:'50166',
    title:'听一场中式新年音乐会', show:'《花好月圆 · 福启 2027》跨年音乐会', tags:'梅兰芳 民乐 剧院 新年',
    building:'梅兰芳大剧院', meet:'大剧场 · 检票处', venue:'梅兰芳大剧院 · 大剧场', address:'平安里西大街 32 号',
    start:1350, lead:60, prices:[100,180,280,380,480,580],
    blocked:true,check:'剧院官网详情显示已售罄。小红帽 100、180、280、380、480、580 元档均灰显。',
    zero:'适合喜欢坐着听音乐的两个人。跨年主题明确，现场倒数和实际结束时间待确认。',
    note:'建议用餐后在大剧场会合。提前核对检票口、取票方式和当晚交通。',
    links:[['剧院官网','https://www.bjmlfdjy.cn/piao/4/15499.html?v=1213130404#/allEvents/detail?projectId=242221027'],['票务详情',xhm(50166)],['节目表',city]]
  },
  {
    id:'ncpa', area:'西城', place:'国家大剧院', kind:'theme', same:false, event:'49676',
    title:'最后一小时，听迎钟声', show:'国家大剧院 · 迎钟声音乐会', tags:'古典 迎新 音乐厅 天安门',
    building:'国家大剧院', meet:'音乐厅 · 检票处', venue:'国家大剧院音乐厅', address:'西长安街 2 号',
    start:1380, lead:60, prices:[680,780,880,980,1080],
    blocked:true,check:'官网 23:00 场 280、480、680、780、880、980、1080 元档均灰显，不作为可订方案。',
    zero:'23:00 开场，主题是迎钟声。适合想盛装赴约的两个人，未确认有观众一起喊倒数。',
    note:'建议吃完饭再来。入场安检和从下车点到入口都需留时间，周边可能有交通管制或室外排队。认准 23:00。',
    links:[['剧院官网','https://wticket.chncpa.org/product.html?id=10003007'],['晚场详情',xhm(49676)],['市文旅局节目表',city]]
  },
  {
    id:'bjhall', area:'西城', place:'西单', kind:'theme', same:false, event:'49727',
    title:'在北京音乐厅等钟声', show:'《凯旋之夜》迎钟声新年音乐会', tags:'古典 北京音乐厅 迎新 国家大剧院附近',
    building:'北京音乐厅', meet:'北京音乐厅 · 检票处', venue:'北京音乐厅', address:'北新华街 1 号',
    start:1350, lead:60, prices:[480],
    pairs:[960],check:'小红帽 22:30 场，280 元票档灰显。已选 480 元档两张合计 960 元，其余票档未实点，不作合计。',fit:'坐着迎新年的晚场，价格偏高，适合明确想听这场才选。',
    zero:'迎钟声主题，适合把听音乐作为跨年的主节目。现场是否集体倒数待确认。',
    note:'建议用餐后到音乐厅会合，预留取票和安检时间。票档可能包含套票，下单时看两人实付金额。',
    links:[['节目与票档',xhm(49727)],['北京日报报道','https://xinwen.bjd.com.cn/content/s6b306fd3e4b0e42f8f04a674.html']]
  },
  {
    id:'lize', area:'丰台', place:'丽泽天街', kind:'film', same:true,
    title:'把新年留给一场喜剧', show:'《无名之辈：意义非凡》', tags:'电影 万象影城 杜比 商场 夜场',
    building:'龙湖北京丽泽天街', meet:'5 层北侧 · 湖里春风门口', venue:'万象影城（北京丽泽天街）4 层',
    address:'丽泽商务区 · 丽泽天街', start:1370, lead:25, end:1502,
    match:['电影','有座','轻松聊天'],fit:'一起吃饭、散场后再说新年快乐。价格清楚，零点在观影，适合更在意舒服和省钱的两个人。',
    phone:'13311511878',prices:[44.90],pairs:[89.80],check:'猫眼 12 月 31 日 22:50，5 号激光厅，国语 2D。单张显示 44.90 元，两张 89.80 元。未进入选座，特殊座位、平台结算差价另计。',
    dinner:['5 层北侧 · 湖里春风',null,1260,'https://www.trip.com/restaurant/china/beijing/detail/restaurant-136334811/'],
    offer:['mt1578110626','808749021','湖里春风·淮扬菜（丽泽天街店）','【工作日精选】超值·2人餐',218,'2026-12-27T18:43:38.140Z'],
    foodPhone:'13370150838',extra:['中庭雪国森林 · 一起拍张跨年照',35,0,1290,'https://sw.beijing.gov.cn/zwxx/swxx/202612/t20261216_4996126.html'],
    zero:'电影会放到次日 01:02，放映厅内没有安排倒数。手机静音，散场再互道新年快乐。',
    note:'中庭有室内雪景，模拟降雪时间以现场为准。餐券标“工作日”，须确认跨年夜是否除外。进影院前先交换新年祝福。3 号门附近 2 号客梯通 4 层，确认夜间出口。',
    links:[['猫眼排片','https://www.maoyan.com/cinema/36774?movieId=248172&poi=1304407136'],['商场资料','https://www.bjft.gov.cn/fengtaishibao/html/2026-11/16/content_9504_20027059.htm']]
  }
]
