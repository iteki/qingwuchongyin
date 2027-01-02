'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const key='qingxi_mystery_v2';
const fresh=()=>({started:false,stage:0,seen:[],noted:[],completed:[],compare:false,ending:false,noticeRead:[],visits:0});
let saved;
try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
let S={...fresh(),...(saved&&typeof saved==='object'?saved:{})}, page='start', activeDoc='', searchTerm='', filter='all', hintOpen=false, error='', zoom=1, brightness=100, overlay=0, lastOptions={}, endTimer=null;
const stages=[
 {name:'陌生的女孩',desc:'到留言板核对认领信息，查明旧照片里多了谁。'},
 {name:'十五年前的失踪案',desc:'许愿来信了。查一查她记忆中那个夏天的报纸。'},
 {name:'第一次集合哨',desc:'根据林美琴的手记，整理第一次哨响时全班十八人的位置，查明去电影院的三个人。'},
 {name:'铁皮盒中的底片',desc:'先查看并收藏返校照片，再去暗房找出活动胶卷，分别比对人物和背景。'},
 {name:'她在寻找谁',desc:'阅读重新调查的结果，重新理解旧照片中女孩的行为。',hint:'读许愿的新信和调查进展附件，再看看登记为三人的家庭照。',need:['reopen','m4','p96'],question:'为什么真相揭晓之后，女孩仍然留在这些照片中？',options:['她必须吓走所有浏览者','她在等待母亲和许愿完成一个约定','她想彻底毁掉照相馆'],correct:1,evidence:['m4','p96'],mail:'m4'},
 {name:'最后一张全家福',desc:'从影像档案中找出能够完成约定的照片。',hint:'找到林美琴、小时候的许愿和旧照相馆布景。让中央留出一个空位。',need:['mother','outing','backdrop'],mail:'m5'},
 {name:'归档',desc:'调查结束。'}
];
const photos=[
 {id:'p87',code:'A-0087',year:1987,title:'夫妻留影',sheet:'A',x:0,y:0,cat:'人像',stage:0,desc:'顾长林摄。红星照相馆室内布景。照片主人已认领，但不记得当时有第三个人。',comment:'青溪老陈：这张是我爸妈结婚二十周年拍的。那时候他们说只有两个人。你们能帮我看看吗？'},
 {id:'p94',code:'A-0196',year:1994,title:'新婚纪念',sheet:'A',x:50,y:0,cat:'人像',stage:0,desc:'红星照相馆婚庆档案。原始登记为两人合照。',comment:'阿琴：新郎新娘我认识。左边好像多了一个人，我家当年洗的那张搬家时碎了。我把碎片都扫过来了，能帮忙拼回去吗？'},
 {id:'p96',code:'A-0241',year:1996,title:'一家三口',sheet:'A',x:100,y:0,cat:'人像',stage:0,desc:'红星照相馆家庭摄影档案。拍摄记录：三人。女孩的目光并未看向镜头。',comment:'站长：登记簿确实只有三个人。'},
 {id:'village',code:'B-0314',year:1999,title:'石桥村 · 村口',sheet:'A',x:0,y:50,cat:'街巷',stage:0,desc:'1999年7月16日上午，搬迁前的石桥村。石桥村位于县城上游河谷，不是县城的一部分。'},
 {id:'cinema',code:'B-0316',year:1999,title:'石桥村 · 老电影院',sheet:'A',x:50,y:50,cat:'街巷',stage:0,desc:'活动当天上午拍摄。该建筑后来因暴雨发生局部坍塌。'},
 {id:'oldman',code:'A-0054',year:1992,title:'村口的自行车',sheet:'A',x:0,y:100,cat:'街巷',stage:0,desc:'九十年代初的青溪乡间生活。已认领。'},
 {id:'street',code:'A-0120',year:1993,title:'县城老街',sheet:'A',x:50,y:100,cat:'街巷',stage:0,desc:'县城商业街旧貌。路边有许多当年常见的自行车。'},
 {id:'backdrop',code:'C-0402',year:1999,title:'红星照相馆 · 山水布景',sheet:'A',x:100,y:100,cat:'人像',stage:4,desc:'照相馆样片归档。木质长椅和绘制的山水背景，曾用于拍摄全家福。'},
 {id:'original',code:'B-0317',year:1999,title:'石桥村原始底片 · 第07格',sheet:'B',x:0,y:0,cat:'学校',stage:3,desc:'1999-07-16 上午。石桥村拍摄的人像。女孩手持纪念册，裙摆向右飘起。'},
 {id:'gate',code:'B-0323',year:1999,title:'红星小学校门 · 第23格',sheet:'B',x:100,y:0,cat:'学校',stage:3,desc:'1999-07-16 下午。空校门底片。画面中没有学生。'},
 {id:'outing',code:'B-0218',year:1998,title:'秋游留影 · 小满与许愿',sheet:'B',x:0,y:100,cat:'学校',stage:1,desc:'1998年红星小学秋游。左：林小满；右：许愿。顾长林摄。许愿提供的家庭相册扫描件。'},
 {id:'mother',code:'C-0388',year:1999,title:'林美琴 · 个人留影',sheet:'B',x:100,y:100,cat:'人像',stage:4,desc:'1999年林美琴于红星照相馆拍摄的个人照片。由许愿从遗物中找到。'},
 {id:'tin',code:'C-0501',year:2014,title:'暗房里的铁皮盒',sheet:'D',x:0,y:100,cat:'街巷',stage:3,desc:'周启明清理照相馆时拍摄。盒盖手写“请勿冲印”。盒内胶片已分卷编号。'},
 {id:'darkroom',code:'C-0502',year:2014,title:'红星照相馆 · 暗房遗址',sheet:'D',x:100,y:100,cat:'街巷',stage:3,desc:'停业十三年后，暗房里的设备已落满灰尘。'},
 {id:'fake',code:'X-0001',year:1999,title:'林美琴保存的返校照片',cat:'学校',stage:3,desc:'林美琴从顾长林处取得的照片。长期作为失踪案的关键线索保存。画面显示小满站在校门梧桐树旁。'}
];
const order=['p87','oldman','street','p94','cinema','village','p96'];
photos.sort((a,b)=>(order.indexOf(a.id)+1||99)-(order.indexOf(b.id)+1||99));
const attachments={m1:['missing','searchyears'],m2:['roster'],reply2:['statement'],m3:['case','boxlog'],m4:['reopen']};
const publicDoc=d=>!Object.values(attachments).flat().includes(d.id);
const docList=[
 {id:'notice',stage:0,date:'2014-09-12',category:'站务公告',title:'关于红星照相馆旧底片的数字化整理',keys:['红星照相馆','底片','周启明','2014'],body:['红星照相馆于2001年停止营业。因老城区即将拆迁，本站近日获顾氏家属同意，将其留存的部分老照片与底片进行数字化整理。','本站仅为地方公益影像档案。欢迎青溪居民通过留言板认领照片、补充时间及人物信息。对无法确认的影像，我们将暂标记为待认领。','旧底片受潮、褪色等问题较多。如果发现扫描错误，请将照片编号告知站长。'],sign:'站长 周启明'},
 {id:'closure',stage:0,date:'2001-11-08',category:'地方旧闻',title:'红星照相馆停止营业',keys:['照相馆','顾长林','2001'],body:['位于县城老街的红星照相馆于近日停止营业。该店已经营三十余年，曾为本县多所学校以及机关单位提供摄影服务。','店主因个人原因，不再接受摄影和冲印业务。尚未领取的照片请与顾家联系。']},
 {id:'reservoir',stage:0,date:'2014-06-21',category:'地方旧闻',title:'青溪水库秋冬季设施检修公告',keys:['水库','石桥村','检修','2014'],body:['因大坝及泄洪设施检修需要，青溪水库拟于当年秋冬季分阶段降低水位。检修期间禁止无关人员进入旧库区。','石桥村等曾位于上游河谷的村落部分旧址可能重新露出水面。有关部门将对相关区域进行安全排查。'],sign:'青溪县水库管理部门'},
 {id:'migration',stage:0,date:'1996-09-03',category:'地方旧闻',title:'青溪水库建设工程正式启动',keys:['水库','石桥村','搬迁','1996'],body:['我县启动水库建设工程。位于上游河谷的石桥村等村庄纳入搬迁规划。预计大坝于2000年前后完成建设。','有关部门将分批落实村民搬迁。']},
 {id:'missing',stage:1,date:'1999-07-18',category:'寻人档案',title:'寻人启事：林小满',keys:['林小满','小满','失踪','寻人','林美琴','1999'],body:['林小满，女，9岁，红星小学学生。1999年7月16日参加学校暑期社会实践活动后失去联系。失踪时身穿浅黄色连衣裙、白色凉鞋，随身携带一个小布包。','请知晓情况的群众及时联系当地公安机关。其母林美琴盼女早日回家。'],sign:'林美琴 · 寻人启事留存件'},
 {id:'searchyears',stage:1,date:'2013-11-08',category:'寻人档案',title:'十四年寻找记录 · 林美琴遗物',keys:['林美琴','寻人启事','失踪','寻找','2013'],body:['林美琴在女儿失踪后离开需要轮班的工作，以修改衣物和零工维持生活。自1999年以来，她曾多次前往周边县市与外省寻找疑似失踪女童。','家里的相框中一直保存着顾长林提供的所谓返校照片。林美琴把它视为女儿尚在人世的最后希望。2013年，林美琴因病去世，直至最后也未能知道女儿的下落。'],sign:'许愿整理的家庭遗物'},
 {id:'roster',stage:2,date:'1999-07-17',category:'活动记录',title:'林美琴手记 · 其他学生目击及活动情况整理',keys:['石桥村'],body:["学校点名册上共十八个孩子，坐原车回来的只有十七个。陈老师留在村里找人。", "七月十七日，学校问了孩子们昨天下午在哪里玩。下面是我记下来的几段，去电影院的孩子另记。", 
 "徐勇｜我跟赵强、马平在晒谷场比谁跳得远。赵强拿竹竿量，说我踩线了。后来张峰也跑来了。",
 "黄婷｜我跟周蕾、李佳在河边捡石子。张峰和陈涛比打水漂，张峰输了，揣着我捡的两颗白石子就跑了。",
 "罗洁｜我和高敏在老祠堂拓门上的花纹，方琴也来帮着按纸。王宁蹲在台阶上，拿叶涛的铅笔画乌龟。",
 "孙旭｜我跟吴晓明去杂货铺买汽水，门上挂着锁。我俩就坐在门槛上等。第一声哨响了，老板也没回来。",
 "张峰｜我到晒谷场时，赵强扛着竹竿说要去找孙旭。马平追出去讨竹竿了。我就跟徐勇画了个棋盘，白石子正好当棋子。",
 "高敏｜河边一阵叫好，方琴丢下纸就跑了。幸好叶涛来替她按住。哨子一响，我和罗洁、叶涛才把纸揭下来。",
 "李佳｜方琴跑到河边，非说陈涛刚才只打了三个漂。第一声哨响的时候，陈涛又扔了一块，我和黄婷、周蕾、方琴都看见了，就一下！",
 "叶涛｜王宁还我铅笔的时候，问我张峰上哪儿去了。我说晒谷场那头有人喊他下棋。王宁连乌龟的尾巴都没画就走了。",
 "吴晓明｜孙旭靠着赵强睡着了。第一声哨把他吓得一抖，脑袋磕在杂货铺的门板上。马平正从赵强手里抽竹竿呢，笑得一屁股坐在门槛上。",
 "王宁｜张峰还欠我两颗白棋子呢。我蹲在晒谷场帮他想了半天，刚要落子，第一声哨就响了。徐勇一抹，把棋盘全擦了。"
 ],sign:'林美琴手记 · 许愿誊录'},
 {id:'statement',stage:2,date:'1999-07-17',category:'调查记录',title:'电影院里的三个孩子 · 许愿整理的询问摘要',keys:['顾晓芸','许愿','电影院','地下室','小满','询问','证词'],body:['带队的陈秀兰老师是顾晓芸的母亲。那天随行拍照的顾长林是陈老师的丈夫，也是晓芸的父亲。下午五点十分，顾长林给坐车返校的十七名学生拍了合影。','许愿回忆：以前我怕没人理我，晓芸叫我做什么我都答应。后来我和小满走得近了，有时不肯听她的，她就藏小满的文具。上回我送给小满的生日礼物也被她弄坏了。','那天下午是晓芸提议去老电影院的。我们在舞台后面吵了起来。晓芸说我现在什么都听小满的。小满回了一句：“她自己想跟谁玩就跟谁玩。”晓芸一把抢过她的小布包，扔到了楼梯下面。','布景板后有扇木门，门里是一段很陡的楼梯，下面是以前堆胶片和杂物的地下储藏室。布包里有我们的秋游合照。小满下去捡，晓芸把木门一关，插上了外面的铁栓。','我去拉门栓，她把我推开，说要告诉陈老师我偷了她的发卡。陈老师是她妈妈。集合哨响了，她说：“你先去，我走之前会开。”我回头的时候，还听得见小满在拍门。','我在村口告诉陈老师，小满还在舞台后面。我没说出地下室三个字。我以为她马上就能出来。','顾晓芸当年向大人说：我开了门，亲眼看见她走出电影院。她说还要找布包。','陈秀兰当年称：我后来在电影院附近找到小满。丈夫开车把我们接回县城。','记录中没有独立目击者能够确认林小满曾在当晚回到县城。'],sign:'许愿据本人回忆与当年资料整理，非公开警方原件'},
 {id:'storm',stage:2,date:'1999-07-19',category:'青溪日报',title:'我县山区遭遇持续暴雨',keys:['石桥村','暴雨','滑坡','电影院','坍塌','1999'],body:['本报讯　受近日持续强降雨影响，我县多个山区村落发生山体滑坡及房屋受损情况。石桥村原电影院后部发生局部坍塌，相关部门已对危险建筑设置警示标志。','目前，受灾区域的道路抢修及安全排查工作正在进行中。'],photo:'rain',sign:'《青溪日报》1999年7月19日'},
 {id:'boxlog',stage:3,date:'2014-09-24',category:'整理日志',title:'暗房发现的铁皮饼干盒',keys:['请勿冲印','铁皮盒','顾长林','底片','暗房'],photo:'tin',body:['整理暗房时在堆积的物品中发现一只铁皮饼干盒，盖上写着“请勿冲印”。盒内有几十卷已经显影的旧底片，其中包含居民所报告的异常照片。纸套只标了三位流水号。','顾长林家属曾提及，他后期害怕独自进暗房，并在2001年彻底停止营业。他本人现在因脑卒中难以表达。','奇怪的是，直接观察底片时看不到女孩；重新呈现影像时，女孩却出现。尝试扫描其他相馆的底片，没有这种现象。'],sign:'周启明 · 工作日志'},
 {id:'case',stage:3,date:'1999-07-28',category:'调查记录',title:'失踪案补充线索 · 返校照片',keys:['底片','顾长林','返校','照片','失踪','翻拍'],body:['顾长林提供一张小满站在红星小学校门口的照片，称原始底片已经损毁，现有底片系照片翻拍。','学校方面证实校门上的欢迎横幅于7月16日下午悬挂。照片真实性当时未能确认。该证物成为小满可能已经返回县城的重要线索。'],photo:'fake',sign:'失踪资料留存摘要'},
 {id:'reopen',stage:4,date:'2014-10-09',category:'调查进展',title:'林小满失踪案 · 重新调查进展',keys:['林小满','陈秀兰','顾晓芸','顾长林','真相','重新调查'],body:['原始底片经专业鉴定，确认当年所谓返校照片为人工合成。公安机关非常重视这个案件, 经过反复调查, 顾晓芸承认并未打开地下室木门。作为班主任的母亲陈秀兰随后交代，当天暴雨来临后，小满被困在废弃电影院的地下储藏室，可能因意外跌落受伤，最终在积水中死亡。发现孩子后，她没有如实报警，而是与丈夫共同隐瞒了这个消息。他们为了保护自己的女儿，也为了逃避失职责任，谎称小满已被送回县城。','案件已经重新调查。1999年暴雨导致电影院局部坍塌，当年部分地下区域未能彻底勘查。警方将结合水库检修与旧址情况，在安全条件具备后搜寻。'],sign:'许愿与周启明整理 · 2014年10月'},
 {id:'recovery',stage:6,date:'2014-12-22',category:'地方旧闻',title:'石桥村旧址调查取得进展',keys:['石桥村','林小满','遗骸','水库'],body:['水库检修期间，石桥村部分旧址重新露出水面。经专业搜寻和综合法医检验，调查人员确认遗址发现的儿童遗骸身份为林小满。','林小满的遗骸随后安葬于母亲林美琴墓旁。'],sign:'青溪县地方档案'}
];
const mails=[
 {id:'m0',stage:0,from:'周启明（站长）',subject:'请帮忙看看编号 A-0087',date:'2014-09-17 21:08',body:"您好，我是周启明，在青溪县城开摄影工作室。《青溪旧影》是我这个月刚搭起来的，谢谢您来帮忙。\n老街要拆了。红星照相馆关门十三年，老板顾长林中风后一直住在康复院。他女儿回来收拾店面，问我愿不愿意接手那批老器材。店里还有几十年攒下来的底片，连街对面早就拆掉的茶楼都拍进去了。我舍不得扔，征得她同意，扫了一批放到网上，请老街坊来认。\n这两天好几户人家说，合照里多了个不认识的孩子。我对着灯看过底片，没找着人。\n能麻烦您先看看 A-0087 吗？认照片的几位街坊都在留言板上说了自家照片里有哪些人。请点进去核对一下，有些细节我怕自己记岔了。我去换台机器试试。要是在别处也看到她，请把编号和年份记下来。"},
 {id:'lead',stage:1,from:'许愿',subject:'十五年前的暑假',date:'2014-09-18 23:40',body:'你好。我叫许愿，是刚才在留言板联系周师傅的人。\n我认识那个女孩。十五年前的夏天，我们还在红星小学一起念书。那年暑假，学校带我们去看快要搬走的村子。后来，有人把一张寻人启事贴遍了车站。\n我记得《青溪日报》也登过那份启事，上面写着她那天穿的衣服。十五年了，我怕自己记岔了。\n能不能请你去县里的报刊档案馆查一查？先别听我说名字。你看看启事上的穿着，跟照片里那个女孩对得上吗？要是对得上，把启事上的名字私信发给我，好吗？'},
 {id:'m1',stage:1,from:'许愿',subject:'那个女孩，我认识',date:'2014-09-19 20:12',body:"你好，我是昨天在留言板上找站长的许愿。周师傅说，是你帮他把几张照片对上的。\n穿黄裙子的女孩叫林小满。我们在红星小学同班。1999年夏天她失踪的时候才九岁。可你们那张夫妻照拍于1987年，那时我们俩都还没出生。\n我小时候住在福利院。小满常拉我去她家吃饭。她妈妈叫林美琴，后来小满不见了，她还是每星期都来看我。几年后她办了收养手续，我也跟着小满叫她妈妈。\n妈妈去年走了。我翻出她当年贴到车站的寻人启事，上面有小满那天的穿着。\n我还从家里的相册里抽出一张合照。1998年秋游，学校请顾师傅给我们拍的，洗了两份，我和小满一人留一张。今天我把我这张带去周师傅的工作室，请他扫进影像档案，方便你对照。他给的编号是 B-0218。右边扎辫子的是我。你帮我看看，我有没有认错？\n妈妈一直留着小满的房间，连她床头的布娃娃都不让挪，说她回来一推门就该知道这是自己的家。\n除了寻人启事，我还附上了整理遗物时抄下来的寻找记录。你看过就知道，妈妈这些年去过多少地方。里面有些家里的事，请留在信里，别贴到留言板上。"},
 {id:'m2',stage:2,from:'许愿',subject:'那天我们去了电影院',date:'2014-09-20 18:33',body:'那年石桥村要搬迁，学校带我们去看老房子。带队的是陈秀兰老师。\n那天我们班一早就匆匆出发了。大家平时都有几个经常一起玩的小伙伴，所以到了村子里，也都是三五成群地待在一起。\n那天下午，我们几个离开了其他同学，去了村里的老电影院。我走的时候，小满还在舞台后面那扇门里。那个人答应过我会开门。\n后来陈老师说她找到了小满。我就一直盼着，有人能告诉我，回来的路上跟小满说过哪怕一句话。\n妈妈后来去学校核对过返程人数，还记下了事发第二天同学们口述的活动情况。我把那份记录整理了一下，附在信里了。\n那天下了很大的雨。县报后来登过石桥村的消息，你可以到地方旧闻里找找。'},
 {id:'reply2',stage:2,from:'许愿',subject:'那扇门',date:'2014-09-21 08:16',body:'是她。\n顾晓芸。\n十五年了，我还是记得她当时站在那扇门前的样子。\n这次，我照着妈妈留下的笔记，把我亲眼看到的、晓芸说过的，还有陈老师后来告诉大家的事情，整理了一遍。你看看吧。'},
 {id:'m3',stage:3,from:'周启明（站长）',subject:'铁皮盒中的底片',date:'2014-09-24 20:45',body:"看完许愿寄来的询问摘要，我才知道顾师傅那天也去了石桥村。许愿送来一张照片，林美琴生前一直把它摆在客厅。\n请先打开返校照片 X-0001，把它收入资料夹。仔细看看小满的裙摆，还有她身后的校门和树枝。再读读随信的留存摘要，你就明白她母亲为什么一直相信小满回过县城了。\n我把接手红星照相馆那天拍的照片又翻了一遍。\n店堂后面有间没窗的小屋，是顾师傅以前洗照片的暗房。搬放大机时，我在架子底下摸到一只铁皮饼干盒，盖上写着“请勿冲印”。里面的底片已经显过影了。我当时想，扫一份存档总没关系吧，就把它们和别的底片一起编了号。\n今天按登记本倒查，街坊说多了孩子的那几张，全出自这个盒子。我把开盒时的照片和这几天换机器复查的结果放进了随信的整理日志。\n我把当初清理时随手拍的现场影像整理成了索引。纸套上的日期早看不清了，只剩卷号。顾师傅一向记账，或许你能从工作台上找到线索。\n我已开放比对工具。找到有用的底片格后，把它们保存下来。用返校照片作底图，换上不同的叠片，分别核对人物和背景，看看它们究竟出自哪里。"},
 {id:'m4',stage:4,from:'许愿',subject:'我想起一个约定',date:'2014-10-10 00:16',body:"那天你做完比对，周师傅就陪我把底片和妈妈留下的照片送去了公安局。昨天办案的人给我回了电话。我怕自己听漏，挂了电话就记了下来，又请周师傅核对过。随信附上这份调查进展，你也该知道结果。\n原来那天小满根本没回过县城..\n妈妈找了十四年。每次出远门前，她都要看一眼客厅里那张照片。\n今晚我又打开了网站。小满还在。我把那几张合影翻来覆去地看，想弄明白她在看谁。你再看看那张《一家三口》好吗？\n我忽然想起那年夏天，妈妈说等厂里发了奖金，就带我们去红星照相馆拍全家福。小满连坐哪儿都分好了。她说让我坐靠边，挨着她，她坐中间。\n那本来会是我人生中的第一张全家福。"},
 {id:'m5',stage:5,from:'周启明（站长）',subject:'未完成的照片',date:'2014-10-11 22:20',body:"许愿今天带来一张林美琴在红星照相馆拍的个人照。她说，能不能请我把十五年前没拍成的全家福补上？\n我把这张个人照编为 C-0388。许愿想用秋游合影里小时候的自己。至于背景，我从顾师傅的样片里找到了当年店里那张长椅，后面画着山水。\n我问她，小满用哪一张？她说：“中间给她留着就好。”\n工作台已经备好了。请你帮忙选好这三份素材，预览后传到站里。"}
];
const guest=[
 ['青溪老陈','2014-09-14 10:23','谢谢站长，我找到父母年轻时候的照片了。保存得还挺好。','p87'],
 ['小城阿琴','2014-09-15 16:02','这个结婚照是我姨妈家的！就是左边的孩子，我问过家里人，都不认识。','p94'],
 ['游客_0917','2014-09-17 21:46','0087右边那块是不是洗坏了？我把屏幕调亮才看见一点轮廓。','p87'],
 ['周启明','2014-09-17 22:10','感谢反馈，登记为一家三口的那张也很奇怪，我留了灯箱下的底片和扫描件。','p96'],
 ['青溪往事','2014-09-17 23:48','石桥村小时候去过。现在已经沉在水库底下了。','village'],
 ['许愿','2014-09-18 23:12','站长您好，请问可以联系您吗？有一张照片对我非常重要。','']
];
const titles={guest:'照片认领留言板',compare:'底片叠加比对记录',...Object.fromEntries(photos.map(p=>[p.id,p.code+' '+p.title])),...Object.fromEntries(docList.map(d=>[d.id,d.title])),...Object.fromEntries(mails.map(m=>[m.id,m.subject]))};
const navs=[['home','网站首页'],['gallery','影像档案'],['archives','地方旧闻'],['guest','留言板'],['mail','站内信'],['investigate','调查笔记']];
let archivePreview=false;
function save(){if(archivePreview)return;try{localStorage.setItem(key,JSON.stringify(S))}catch{}}
function seen(id){if(!S.seen.includes(id)){S.seen.push(id);save()}}
function note(id){seen(id);if(!S.noted.includes(id)){S.noted.push(id);save()}render()}
S.noted=S.noted.filter(id=>id!=='childhood');
function isOpen(o){
 if(!o||o.stage>S.stage)return false;
 let f=S.lab||{};
 if(S.stage===2){
 if(o.id==='reply2')return !!f.cinema;
 if(o.id==='statement')return !!f.cinema&&S.seen.includes('reply2');
 if(o.id==='roster')return S.seen.includes('m2')
 }
 if(S.stage===1){
 if(o.id==='missing')return !!f.unlocked;
 if(o.id==='m1'||o.id==='searchyears')return !!f.named;
 if(o.id==='outing')return !!f.named&&S.seen.includes('m1');
 }
 if(S.stage===3&&['original','gate'].includes(o.id))return !!f[o.id];
 return true
}
function byId(id){return photos.find(p=>p.id===id)}
function docById(id){return docList.find(d=>d.id===id)}
function mailById(id){return mails.find(m=>m.id===id)}
function pLink(id,label){return '<button class="link" data-action="photo" data-id="'+id+'">'+esc(label||byId(id)?.title||id)+'</button>'}
function dLink(id,label){return '<button class="link" data-action="doc" data-id="'+id+'">'+esc(label||docById(id)?.title||id)+'</button>'}
function navLink(p,label){return '<button class="link" data-action="nav" data-id="'+p+'">'+esc(label)+'</button>'}
function shot(p,extra=''){
 if(!p)return '<div class="shot no-photo">影像未读取</div>';
 if(p.id==='fake')return composite(extra);
 if(!S.ending&&['p87','p94','p96'].includes(p.id)){
 let base=p.id==='p87'?'sheetC':'sheetD',pos=p.id==='p87'?'0% 100%':p.id==='p94'?'0% 0%':'100% 0%';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot spirit '+base+' '+p.id+' '+extra+'" style="background-position:'+pos+'"><i class="apparition sheetA" style="background-position:'+p.x+'% 0%"></i></div>'
 }
 if(S.ending&&p.id==='p87')return '<div role="img" aria-label="已恢复的夫妻合影" class="shot sheetC '+extra+'" style="background-position:0% 100%"></div>';
 if(S.ending&&(p.id==='p94'||p.id==='p96'))return '<div role="img" aria-label="恢复后的旧照片" class="shot sheetD '+extra+'" style="background-position:'+(p.id==='p94'?'0%':'100%')+' 0%"></div>';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot sheet'+p.sheet+' '+extra+'" style="background-position:'+p.x+'% '+p.y+'%"></div>';
}
function composite(extra=''){return '<div class="composite '+extra+'"><div class="shot sheetB" style="background-position:100% 0%"></div><span class="bannerText">欢迎红星小学暑期社会实践队返校</span><div class="shot sheetB personLayer" style="background-position:0% 0%"></div></div>'}
function panel(title,body,right=''){return '<section class="panel"><div class="bar">'+title+(right?'<span class="meta">'+right+'</span>':'')+'</div><div class="pad">'+body+'</div></section>'}
function btn(action,id,label,cls=''){return '<button class="'+cls+'" data-action="'+action+'" data-id="'+id+'">'+label+'</button>'}
function tile(p){return '<div class="tile"><button data-action="photo" data-id="'+p.id+'">'+shot(p)+'<span class="name">'+esc(p.year+'年 · '+p.title)+'</span></button><span class="meta">'+p.code+' '+(S.seen.includes(p.id)?'<span class="noted">已阅</span>':'')+'</span></div>'}
function docRow(d){return '<li><span class="date">'+d.date+'</span>'+dLink(d.id,d.title)+' <span class="meta">['+d.category+']</span></li>'}
function renderStart(){
 const resume=S.started;
 $('#app').innerHTML='<main class="start"><div class="startFrame"><div class="startPhoto">'+shot(byId('p94'),'coverPic')+'<div class="startSeal">红星照相馆 · 档案影像 / 1994</div></div><div class="startText"><div class="kicker">网页微灵异推理游戏</div><h1>请勿冲印</h1><p>2014年，浙江青溪。一家已经关闭十三年的照相馆即将被拆除。年轻摄影师将遗留下来的旧底片扫描上传到地方公益网站《青溪旧影》。</p><p>然而，有居民发现，几张相隔多年的老照片里，似乎站着同一个陌生女孩。</p><p class="tagline">你是一名协助站长整理档案的匿名访客。请浏览照片与留言，搜索旧闻，核对线索，并在调查笔记中提交推理。你的进度将保存在本机浏览器。</p>'+btn('start','',resume?'继续调查':'进入青溪旧影')+(resume?btn('restart','','重新开始','alt'):'')+'<div class="fine">原创虚构故事 · 含儿童失踪、死亡及轻微灵异主题 · 无突然惊吓（Jump Scare）<br>建议使用电脑浏览器体验。<div style="margin-top:22px;border-top:1px solid #4b4d41;padding-top:12px;font-size:13px;line-height:1.8;color:#8f8c78"><b>AI 使用声明</b><br>本作的制作过程中使用了 AI 工具辅助：程序代码、界面文案润色、繁体与日语翻译等。最终内容由作者审定。</div></div></div></div></main>';
}
function sideBar(){
 const unread=mails.filter(m=>isOpen(m)&&!S.seen.includes(m.id)).length;
 let st=stages[S.stage],count=S.noted.length, percent=Math.round(S.stage/6*100),need=[];
 return panel('调查进度','<div class="step">'+esc(st.name)+'</div><div class="meter"><div style="width:'+percent+'%"></div></div><div class="statusline">'+S.stage+' / 6 项调查已完成</div><p>'+esc(st.desc)+'</p>'+(need.length?'<p class="meta '+(need.every(x=>S.seen.includes(x))?'readOK':'')+'">所需资料已阅：'+need.filter(x=>S.seen.includes(x)).length+' / '+need.length+'</p>':'')+btn('nav','investigate',S.stage===6?'查看调查结论':'打开调查笔记','sideBtn')+(S.stage<6?btn('hint','','查看提示','sideBtn'):'')+(hintOpen&&st.hint?'<div class="hint">'+esc(st.hint)+'</div>':''),'本地存档')
 +panel('本站检索','<form id="searchForm" class="searchrow"><input name="q" value="'+esc(searchTerm)+'" placeholder="姓名 / 年份 / 地点" aria-label="检索关键词"><button type="submit">检索</button></form><div class="meta" style="margin-top:7px">查询开放档案中的关键词。</div>')
 +panel('我的资料夹','<p>已收藏 <b>'+count+'</b> 份资料</p>'+btn('nav','notes','查看收藏证据','sideBtn')+'<p class="meta">在照片或档案详情中点击“收入资料夹”。</p>')
 +panel('站内动态','<ul class="list"><li>'+navLink('mail','站内信')+' <span class="newtag'+(unread?' unread':'')+'">'+unread+' 封未读</span></li><li>'+dLink('reservoir','水库秋冬季检修公告')+'</li><li>'+navLink('guest','照片认领留言')+'</li></ul>');
}
function render(){
 if(page==='door'){$('#app').innerHTML=doorView();return}
 if(page==='story'){$('#app').innerHTML=storyView();return}
 if(page==='start'){renderStart();return}
 const label=navs.find(n=>n[0]===page)?.[1]||({lab:'调查工作台',photo:'影像详情',doc:'档案详情',message:'信件详情',notes:'资料夹',search:'检索结果',compare:'影像比对',family:'全家福工作台',ending:'档案归档'}[page]||'网站首页');
 let main=({lab:labView,home:homeView,gallery:galleryView,archives:archivesView,guest:guestView,mail:mailView,message:messageView,photo:photoView,doc:docView,investigate:investigateView,search:searchView,notes:notesView,compare:compareView,family:familyView,ending:endingView}[page]||homeView)();
 $('#app').innerHTML='<main class="browser"><div class="toolbar"><span class="browser-icon">◀</span>'+btn('back','','后退')+btn('refresh','','刷新')+'<span>地址</span><div class="address">http://qingxi-oldphoto.example/'+esc(page)+'.html</div>'+btn('nav','home','首页')+'</div><header class="mast"><div><h1>青溪旧影</h1><div class="sub">留住青溪的过去，寻找照片中的你。</div></div><div class="right"><span class="mark">地方影像档案</span><p class="compact">网站创建于 2014年9月<br>红星照相馆历史照片整理计划</p></div></header><nav class="nav">'+navs.map(([id,n])=>'<button class="'+(page===id?'active':'')+'" data-action="nav" data-id="'+id+'">'+n+(id==='mail'&&mails.some(m=>isOpen(m)&&!S.seen.includes(m.id))?' <span class="mailDot" aria-label="有未读站内信">●</span>':'')+'</button>').join('')+'</nav><div class="ticker"><span>当前位置：'+esc(label)+'</span><span>档案日期：2014年'+(['9月17日','9月19日','9月20日','9月24日','10月10日','10月11日','12月22日'][S.stage])+'</span></div><div class="layout"><div class="main">'+main+'</div><aside class="side">'+sideBar()+'</aside></div><footer class="foot"><div class="footerlinks">'+btn('startscreen','','返回游戏开始画面','link')+'　|　'+btn('restart','','清除本机存档','link')+'</div>青溪旧影 © 2014　本站为虚构公益影像档案网站。<br>访问计数：<span class="num">'+String(2847+S.visits).padStart(6,'0')+'</span>　　《请勿冲印》</footer></main>';
}
function homeView(){
 const archive=photos.filter(isOpen);let features=S.stage===6?[byId('p87'),byId('village'),byId('street')]:archive.slice(0,7);
 let notice='<div class="notice"><strong>本站公告</strong>　2014-09-12<p style="margin-top:7px">红星照相馆首批旧照片已完成数字化整理。欢迎青溪市民前来认领。如您认识照片中的人物，请在留言板与我们联系。'+dLink('notice','阅读全文')+'</p></div>';
 if(S.ending)notice='<div class="notice"><strong>影像档案已归档</strong><p>感谢各位访客过去几个月的帮助。'+navLink('ending','查看最后一张全家福')+'</p></div>';
 return notice+panel('最新上传的照片','<div class="gallery">'+features.map(tile).join('')+'</div><div class="stageFooter"><span class="meta">按档案序号浏览</span>'+navLink('gallery','查看全部影像')+'</div>','红星照相馆')+panel('最新认领留言',guest.slice(0,4).map(g=>'<div class="comment"><span class="author">'+g[0]+'</span> <span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],'照片 '+byId(g[3]).code):'')+'</div>').join('')+'<p class="compact" style="margin-top:10px">'+navLink('guest','进入留言板')+'</p>')+panel('地方旧闻','<ul class="list">'+docList.filter(isOpen).filter(publicDoc).filter(d=>d.id!=='notice').slice(-5).reverse().map(docRow).join('')+'</ul>');
}
function galleryView(){
 let list=photos.filter(isOpen).filter(p=>filter==='all'||p.cat===filter);
 return panel('影像档案','<div class="actions" style="margin-bottom:13px">'+[['all','全部'],['人像','人物 / 全家福'],['街巷','街巷 / 村庄'],['学校','学校活动']].map(([id,label])=>btn('filter',id,label,filter===id?'step':'')).join('')+'</div><div class="gallery">'+list.map(tile).join('')+'</div><div class="meta" style="margin-top:13px">共 '+list.length+' 张。点击照片查看大图及认领记录。</div>'+(S.stage>=3&&S.stage<6?'<hr class="line">'+btn('nav','compare','进入影像比对工具'):'')+(S.stage>=5?'<hr class="line">'+btn('nav',S.ending?'ending':'family',S.ending?'查看最后的全家福':'打开全家福工作台'):''));
}
let sortDir=0;
function archivesView(){let docs=docList.filter(isOpen).filter(publicDoc);if(sortDir)docs.sort((a,b)=>sortDir*a.date.localeCompare(b.date));return (S.stage>=1?paperLink():'')+panel('地方旧闻与公告',btn('sort','',sortDir===0?'按时间排序':sortDir===1?'时间 ↑ 由早到晚':'时间 ↓ 由晚到早')+'<ul class="list">'+docs.map(docRow).join('')+'</ul>','共 '+docList.filter(isOpen).filter(publicDoc).length+' 份')}
function guestView(){seen('guest');return panel('照片认领留言板',guest.map(g=>'<div class="comment"><span class="author">'+esc(g[0])+'</span>　<span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],'关联照片 '+byId(g[3]).code):'')+'</div>').join('')+(S.stage>=1?'<div class="comment"><span class="author">许愿</span><div class="body">我刚给你发了站内信，麻烦你了。</div>'+navLink('mail','站内信')+'</div>':'')+'<div class="stageFooter">'+btn('note','guest',S.noted.includes('guest')?'已收入资料夹':'收入资料夹')+'<span class="meta">留言内容为剧情档案，访客不可发送真实留言。</span></div>','2014年9月')}
function mailView(){return panel('站内信','<table class="table"><thead><tr><th>状态</th><th>主题</th><th>发件人</th></tr></thead><tbody>'+mails.filter(isOpen).map(m=>'<tr><td>'+(!S.seen.includes(m.id)?'<b class="newtag">新邮件</b>':'已读')+'</td><td><button class="link" data-action="mail" data-id="'+m.id+'">'+esc(m.subject)+'</button><br><span class="meta">'+m.date+'</span></td><td>'+esc(m.from)+'</td></tr>').join('')+'</tbody></table>')}
function messageView(){let m=mailById(activeDoc);if(!isOpen(m))return panel('站内信','<div class="locked">此封信尚未送达。</div>');seen(m.id);return panel('站内信详情','<div class="msghead">'+esc(m.subject)+'<div class="meta">发件人：'+esc(m.from)+'　'+m.date+'</div></div><div class="message">'+esc(m.body).replace('留言板',navLink('guest','留言板')).replace('B-0218',pLink('outing','B-0218《秋游留影》')).replace('返校照片 X-0001',pLink('fake','返校照片 X-0001')).replace('比对工具','<a href="#compare" data-action="nav" data-id="compare">比对工具</a>')+'</div>'+letterLinks(m.id)+'<ul class="list">'+(attachments[m.id]||[]).map(id=>docRow(docById(id))).join('')+'</ul><div class="stageFooter">'+btn('note',m.id,S.noted.includes(m.id)?'已收入资料夹':'收入资料夹')+navLink('mail','返回信箱')+'</div>')}
function photoView(){
 let p=byId(activeDoc);if(!isOpen(p))return panel('影像详情','<div class="locked">该影像尚未公开。</div>');seen(p.id);
 return panel('影像详情 · '+p.code,photoIntro(p.id)+'<div class="photoDetail"><div class="photobox" id="photoZoom" title="滚轮或双指缩放，放大后按住拖动">'+shot(p)+'</div><div class="tools">'+btn('zoom','out','缩小')+'<output class="meta">100%</output>'+btn('zoom','in','放大')+btn('zoom','reset','还原')+btn('full',p.id,'大图查看')+((['original','fake','outing'].includes(p.id)||(!S.ending&&['p87','p94','p96'].includes(p.id)))?'<label class="meta taskLabel">亮度 <input id="brightness" type="range" min="70" max="175" value="100" aria-label="照片亮度" style="width:110px"></label>':'')+'<small>滚轮缩放，按住拖动查看</small></div><h2 class="compact">'+esc(p.title)+'</h2><div class="infoLine"><span>拍摄年份</span><span>'+p.year+'</span></div><div class="infoLine"><span>档案编号</span><span>'+p.code+'</span></div><div class="captiontext">'+esc(p.desc)+'</div>'+(p.comment?'<div class="notice" style="margin-top:10px"><strong>认领记录</strong><div>'+esc(p.comment)+'</div></div>':'')+'<div class="stageFooter">'+btn('note',p.id,S.noted.includes(p.id)?'已收入资料夹':'收入资料夹')+navLink('gallery','返回影像档案')+'</div></div>')
}
function docView(){let d=docById(activeDoc);if(!isOpen(d))return panel(publicDoc(d)?'档案详情':'站内信 · 私人附件','<div class="locked">该档案尚未公开。</div>');seen(d.id);let ph=byId(d.photo);
 return panel(publicDoc(d)?'档案详情':'站内信 · 私人附件','<article class="doc"><div class="case-title">'+esc(d.category)+'</div><h2>'+esc(d.title)+'</h2><div class="meta">'+d.date+'　摘录 / 数字档案</div>'+(d.photo==='rain'?'<figure class="rain"><img src="assets/rain.webp" alt="暴雨中，石桥村电影院入口竖起禁止入内的牌子"><figcaption>7月17日，石桥村老电影院门前。　本报记者摄</figcaption></figure>':ph?'<div class="docimg">'+shot(ph)+'<div class="meta">'+(isOpen(ph)?pLink(ph.id,'查看原影像'):'留存资料照片')+'</div></div>':'')+d.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'<p class="signature">'+esc(d.sign||'青溪旧影档案组')+'</p>'+docExtra(d.id)+'<p class="source">本资料为游戏内虚构档案。</p></article><div class="stageFooter">'+btn('note',d.id,S.noted.includes(d.id)?'已收入资料夹':'收入资料夹')+(publicDoc(d)?navLink('archives','返回档案目录'):navLink('mail','返回信箱'))+'</div>')
}
function searchView(){
 let q=searchTerm.trim().toLowerCase(); let ds=docList.filter(isOpen).filter(publicDoc).filter(d=>q&&[d.title,d.category,d.date,...d.keys].some(x=>x.toLowerCase().includes(q))),ps=photos.filter(isOpen).filter(p=>q&&[p.title,p.code,String(p.year),p.desc].some(x=>x.toLowerCase().includes(q)));
 return panel('档案检索结果','<p>关键词：<b>'+esc(searchTerm||'（空）')+'</b>　找到 '+(ds.length+ps.length)+' 条记录。</p>'+(ds.length?'<ul class="list">'+ds.map(docRow).join('')+'</ul>':'')+(ps.length?'<ul class="list">'+ps.map(p=>'<li>'+pLink(p.id,p.code+' · '+p.year+'年 · '+p.title)+'</li>').join('')+'</ul>':'')+(!ds.length&&!ps.length?'<div class="notice">没有找到相关的开放档案。可以尝试照片中出现的姓名、年份或地点。</div>':''));
}
function notesView(){return freeNotes()+panel('我的资料夹',S.noted.length?'<ul class="list">'+S.noted.map(id=>'<li><span class="tag">已收藏</span> '+(byId(id)?pLink(id,titles[id]):docById(id)?dLink(id,titles[id]):mailById(id)?btn('mail',id,esc(titles[id]),'link'):navLink(id, titles[id]||id))+'</li>').join('')+'</ul>':'<p>还没有收藏资料。在照片或档案页点击“收入资料夹”。已阅资料同样可用于提交推理。</p>')}
function investigateView(){
 if(S.stage<4)return notebook();
 let st=stages[S.stage];
 if(S.stage===6)return panel('调查笔记','<div class="success">所有调查已完成。</div><ul class="list">'+stages.slice(0,6).map(s=>'<li>✓ '+esc(s.name)+'</li>').join('')+'</ul><p>'+navLink('ending','查看最终档案')+'</p>');
 let complete=st.need.every(id=>S.seen.includes(id));
 let options=st.options?.map((o,i)=>'<label class="choice"><input type="radio" name="answer" value="'+i+'" '+(lastOptions.answer===String(i)?'checked':'')+'> '+esc(o)+'</label>').join('');
 let ev=Array.from(new Set([...S.seen,...S.noted])).filter(id=>titles[id]&&id!=='compare'&&(!stages.slice(0,S.stage).some(x=>x.evidence?.includes(id))||stages.slice(S.stage).some(x=>x.evidence?.includes(id))));
 const select=(name)=>'<select name="'+name+'" required><option value="">请选择已阅证物</option>'+ev.map(id=>'<option value="'+id+'" '+(lastOptions[name]===id?'selected':'')+'>'+esc(titles[id])+'</option>').join('')+'</select>';
 return panel('调查笔记 · '+st.name,'<p class="taskNote">'+esc(st.desc)+'</p>'+(S.stage<5?'<hr class="line"><form id="deduce"><h3>'+esc(st.question)+'</h3>'+options+'<div class="formgrid"><div class="formline"><label>支持结论的证据（一）</label>'+select('ev1')+'</div><div class="formline"><label>支持结论的证据（二）</label>'+select('ev2')+'</div>'+(st.evidence.length===3?'<div class="formline"><label>支持结论的证据（三）</label>'+select('ev3')+'</div>':'')+'</div>'+(error?'<div class="error">'+esc(error)+'</div>':'')+'<div class="stageFooter"><button type="submit">提交推理</button><span class="meta">'+(complete?'<span class="readOK">资料已阅齐，可提交。</span>':'仍有线索未核实。')+'</span></div></form>':'<hr class="line"><p>将母亲和许愿的旧照片还原到同一张影像中。</p>'+btn('nav','family','进入照片合成工作台')))+panel('调查记录','<div class="stageList">'+stages.slice(0,6).map((t,i)=>'<div class="'+(i<S.stage?'done':i===S.stage?'current':'pending')+'">'+(i<S.stage?'✓ ':i===S.stage?'■ ':'□ ')+esc(i<=S.stage?t.name:'尚未开放')+'</div>').join('')+'</div>');
}
function compareView(){return S.stage>=3?bench():panel('影像比对','尚未开放。')}
let familySelections={mother:'',girl:'',backdrop:''}, familyDraft=false;
function familyView(){
 if(S.ending)return endingView();
 if(S.stage<5)return panel('工作台','<div class="locked">尚未开放。</div>');
 const st=stages[5];
 if(familyDraft)return panel('照片合成工作台','<p>合成预览。中间的位置尚未填写。</p><div class="endingPhoto"><div class="shot sheetC" style="background-position:0% 0%"></div></div><div class="endingText"><p>许愿：就这样吧。那个位置，不用再放别的照片了。</p></div><div class="stageFooter">'+btn('familyedit','','重新调整')+btn('uploadfamily','','上传照片《全家福》')+'</div>');
 const pick=(name,caption,opts)=>'<div class="formline"><label>'+caption+'</label><select name="'+name+'" required><option value="">请选择</option>'+opts.filter(([id])=>S.seen.includes(id)).map(([id,label])=>'<option value="'+id+'" '+(familySelections[name]===id?'selected':'')+'>'+label+'</option>').join('')+'</select></div>';
 return panel('照片合成工作台','<div class="notice taskNote">许愿希望照片中的她们还是十五年前的模样。请选择来自红星照相馆的影像素材，将中间的位置留空。</div><div class="gallery">'+[byId('mother'),byId('outing'),byId('backdrop')].map(tile).join('')+'</div><form id="familyform">'+pick('mother','左侧人物',[['mother','C-0388 林美琴（1999年）'],['p87','A-0087 夫妻合影']])+pick('girl','右侧人物',[['outing','B-0218 秋游：许愿（1998年）'],['p96','A-0241 一家三口']])+pick('backdrop','照相馆布景',[['backdrop','C-0402 山水布景'],['gate','B-0323 红星小学校门']])+'<div class="formline"><label>中央位置</label><select disabled><option>留空</option></select></div>'+(error?'<div class="error">'+esc(error)+'</div>':'')+'<button type="submit">生成合成预览</button></form>');
}
function endingView(){
 if(!S.ending)return panel('档案归档','<div class="locked">最后一张照片尚未上传。</div>');
 return panel('影像档案 · 全家福','<div class="endingPhoto"><div class="shot reunion" role="img" aria-label="林美琴、小满与许愿的全家福"></div></div><div class="endingText"><h2>全家福</h2><div class="meta">拍摄日期：未填写　编号：未分配</div><hr class="line"><p>第二天清晨，周启明打开网站。<br>留空的位置上，多了一个穿浅黄色连衣裙的小女孩。</p><p>她坐在母亲和许愿之间。<br>这一次，她终于看向了镜头。</p><p>从此，旧照片里的异常再也没有出现。</p><hr class="line"><p>2014年冬，石桥村部分旧址露出水面。调查人员在电影院遗址找到遗骸，并确认了林小满的身份。许愿将她安葬在母亲的墓旁，留下一张照片。</p><p><strong>那是一张迟到了十五年的全家福。</strong></p><div class="endcredit">《请勿冲印》　完<br>原创虚构灵异推理游戏</div><section class="aftergame"><div class="epilogue">主线完结　·　现已开放</div><p>感谢你参与本次调查。建议阅读原作小说，了解完整的故事背景。</p>'+btn('nav','story','<b>阅读原作小说《请勿冲印》</b><small>全九章　·　回到一九九九年的夏天　›</small>','novelGate')+'<button type="button" class="doorGate" disabled><small>后 续 篇　 /　 另 一 份 档 案</small><strong>门　外</strong><span>开发中，敬请期待</span></button></section><div style="margin:18px auto 4px;max-width:420px;border:1px solid #c9c4a8;background:#faf6e9;padding:14px 18px;line-height:2;font-size:16.8px">Bilibili账号搜索 <b>Petrichor-05</b><br>QQ官方群组：<b>528308708</b><br>小红书号：<b>1099784082</b></div><div class="actions" style="justify-content:center;margin-top:15px">'+dLink('recovery','查看后续调查档案')+navLink('gallery','重访影像档案')+'</div></div>');
}
let depth=0,run=Date.now();
const route=()=>({run,depth,page,activeDoc,filter,searchTerm,sortDir,y:window.scrollY||0});
const hist=window.history;
if(hist)hist.scrollRestoration='manual';
hist?.replaceState(route(),'');
window.addEventListener?.('popstate',e=>{
 if($('#modal').open)$('#modal').close();
 const r=e.state;
 if(r?.run!==run){depth=0;go('start','',false);return}
 ({depth,filter,searchTerm,sortDir}=r);go(r.page,r.activeDoc,false);window.scrollTo(0,r.y)
});
function go(p,id='',push=true){
 if(push){hist?.replaceState({...hist.state,y:window.scrollY||0},'');depth++}
 page=p;activeDoc=id;error='';zoom=1;brightness=100;dx=dy=0;hintOpen=false;
 if(push)hist?.pushState(route(),'');else hist?.replaceState(route(),'');
 if(p==='guest')seen('guest');
 if(p==='photo'&&isOpen(byId(id)))seen(id);
 if(p==='doc'&&isOpen(docById(id)))seen(id);
 if(p==='message'&&isOpen(mailById(id)))seen(id);
 save();render();window.scrollTo({top:0,behavior:'instant'});
}
let dx=0,dy=0,drag=null;
function viewer(){return $('#modal').open?$('#fullZoom'):$('#photoZoom')}
function setZoom(){
 const v=viewer();if(!v)return;
 let obj=v.firstElementChild,lim=(n,m)=>Math.max(-m,Math.min(m,n));
 dx=lim(dx,v.clientWidth*(zoom-1)/2);dy=lim(dy,v.clientHeight*(zoom-1)/2);
 obj.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')';
 let t=Math.max(0,Math.min(1,(brightness-100)/65));
 obj.style.setProperty('--alpha',.24+.54*t);obj.style.setProperty('--soft',(2.4-1.55*t)+'px');
 obj.style.filter='brightness('+brightness+'%) saturate(.78) contrast('+(Number($('#levelContrast')?.value||92)/100)+')';
 document.querySelectorAll('.tools output').forEach(o=>o.textContent=Math.round(zoom*100)+'%');
 document.querySelectorAll('#brightness,#fullBright').forEach(o=>o.value=brightness);
}
function openFull(id){let p=byId(id);if(!isOpen(p))return;
 $('#modal-body').innerHTML='<div class="modalHead"><b>'+esc(p.code+' '+p.title)+'</b><button data-action="close">关闭</button></div><div class="photobox" id="fullZoom">'+shot(p)+'</div><div class="tools">'+$('.photoDetail .tools').innerHTML.replace('id="brightness"','id="fullBright"')+'</div>';
 $('#modal-body .tools [data-action=full]').remove();$('#modal').showModal();setZoom()}
$('#modal').addEventListener('close',()=>{$('#modal-body').innerHTML='';setZoom()});
let pinchPtrs=new Map(),pinchDist=0,pinchZoom=1;
document.addEventListener('pointerdown',e=>{const v=viewer();if(!v||!v.contains(e.target))return;pinchPtrs.set(e.pointerId,[e.clientX,e.clientY]);try{v.setPointerCapture(e.pointerId)}catch{}
 if(pinchPtrs.size===2){const[a,b]=[...pinchPtrs.values()];pinchDist=Math.hypot(a[0]-b[0],a[1]-b[1]);pinchZoom=zoom;drag=null;window.__pinchAt=Date.now()}
 else if(zoom>1)drag=[e.clientX-dx,e.clientY-dy,e.pointerId]});
document.addEventListener('pointermove',e=>{if(!pinchPtrs.has(e.pointerId))return;pinchPtrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(pinchPtrs.size===2&&pinchDist>0){const[a,b]=[...pinchPtrs.values()];zoom=Math.min(4,Math.max(1,pinchZoom*Math.hypot(a[0]-b[0],a[1]-b[1])/pinchDist));window.__pinchAt=Date.now();setZoom();return}
 if(drag&&drag[2]===e.pointerId){dx=e.clientX-drag[0];dy=e.clientY-drag[1];setZoom()}});
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,e=>{pinchPtrs.delete(e.pointerId);if(pinchPtrs.size<2)pinchDist=0;if(drag&&drag[2]===e.pointerId)drag=null});
document.addEventListener('wheel',e=>{let v=viewer();if(!v||!v.contains(e.target))return;e.preventDefault();zoom=Math.min(4,Math.max(1,zoom-Math.sign(e.deltaY)*.25));setZoom()},{passive:false});
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-action]');if(!el)return;
 let a=el.dataset.action,id=el.dataset.id||'';
 if(['door','again','decide'].includes(a)){doorClick(a,id);return}
 if(a==='start'){S.started=true;S.visits++;save();go(S.ending?'ending':S.stage?'investigate':'home')}
 if(a==='restart'){if(confirm('确定清除本机的调查进度，重新开始吗？')){clearTimeout(endTimer);S=fresh();save();run=Date.now();depth=0;sortDir=0;familyDraft=false;familySelections={mother:'',girl:'',backdrop:''};lastOptions={};overlay=0;go('start','',false)}}
 if(a==='startscreen'){go('start')}
 if(a==='chapter'&&S.ending)go('story',id);
 if(a==='nav'){e.preventDefault?.();go(id,id==='door'?(S.door?.last||'letter'):'')}
 if(a==='sort'){sortDir=sortDir===1?-1:1;render()}
 if(a==='photo'&&isOpen(byId(id)))go('photo',id);
 if(a==='doc'&&isOpen(docById(id)))go('doc',id);
 if(a==='mail'&&isOpen(mailById(id)))go('message',id);
 if(a==='filter'){filter=id;go('gallery')}
 if(a==='hint')nextHint(el);
 if(a==='note'){if(!S.noted.includes(id))note(id);if(page==='photo')setZoom()}
 if(a==='back'){if(depth)hist.back();else go('home','',false)}
 if(a==='refresh'){render()}
 if(a==='zoom'){if(id==='reset'){brightness=100;dx=dy=0}zoom=id==='reset'?1:Math.min(4,Math.max(1,zoom+(id==='in'?.25:-.25)));setZoom()}
 if(a==='full')openFull(id);
 if(a==='close')$('#modal').close();
 if(a==='familyedit'){familyDraft=false;render()}
 if(a==='uploadfamily'&&S.stage===5&&familyDraft){
  S.ending=true;S.stage=6;S.completed.push(5);save();familyDraft=false;go('ending');
  window.scrollTo({top:0,behavior:'instant'});
  const ph=document.querySelector('.endingPhoto .shot');if(ph){ph.animate([{filter:'brightness(1.9)',opacity:.15},{filter:'brightness(.97)',opacity:1}],{duration:2200,fill:'both'})}
 }
});
document.addEventListener('input',e=>{if(e.target.id==='doorNotes'){doorState().notes=e.target.value;save()}if(['brightness','fullBright'].includes(e.target.id)){brightness=Number(e.target.value);setZoom()}});
document.addEventListener('submit',e=>{
 e.preventDefault();const fd=new FormData(e.target);
 if(e.target.id==='doorForm'){doorSubmit(fd);return}
 if(e.target.id==='searchForm'){searchTerm=String(fd.get('q')||'').trim();go('search')}
 if(e.target.id==='deduce'&&S.stage===4){
  let st=stages[S.stage];lastOptions=Object.fromEntries(fd);
  if(!st.need.every(x=>S.seen.includes(x))){error='仍有线索未核实。请继续调查，卡住时可点右侧提示。';render();return}
  if(Number(fd.get('answer'))!==st.correct||fd.get('answer')===null){error='这个结论尚不能成立。重新检查相关档案。';render();return}
  const picked=st.evidence.map((_,i)=>fd.get('ev'+(i+1)));if(!st.evidence.every(x=>picked.includes(x))){error='结论可能正确，但提交的证据不足以直接支持它。请选出'+st.evidence.length+'份不同的相关资料。';render();return}
  S.completed.push(S.stage);S.stage++;S.visits++;save();lastOptions={};go('mail');
 }
 if(e.target.id==='familyform'){
  familySelections=Object.fromEntries(fd);
  if(!stages[5].need.every(x=>S.seen.includes(x))||fd.get('mother')!=='mother'||fd.get('girl')!=='outing'||fd.get('backdrop')!=='backdrop'){error='请再核对许愿的来信，选择正确的三份影像。';render();return}
  familyDraft=true;error='';render()
 }
});
try{var __r=JSON.parse(sessionStorage.getItem('qingxi_route')||'null');sessionStorage.removeItem('qingxi_route');if(__r&&__r.page&&__r.page!=='start'&&S.started){page=__r.page;activeDoc=__r.activeDoc||''}}catch(e){}
if(new URLSearchParams(location.search).get('archive')==='1'){archivePreview=true;S={...S,started:true,stage:6,completed:[0,1,2,3,4,5],ending:true};page='ending'}
const __film=Number(new URLSearchParams(location.search).get('film'));if(__film>=28&&__film<=51){archivePreview=true;S={...S,started:true,stage:Math.max(S.stage,3),lab:{...(S.lab||{}),roll:__film,frame:1,pos:false}};page='lab';activeDoc='film'}
render();


const novel=[["一、石桥村", [[2, "1999年夏天，石桥村里只剩下几位还没搬走的老人。\n三年前，浙江西南的青溪县动工修建水库。等大坝建成，水一蓄起来，上游河谷里好几个村子都得淹在水下。石桥村也在搬迁的名单上。\n如今，大坝的主体工程眼看就要完工了。"], [4, "县城的红星照相馆开了三十多年。小到一寸证件照，大到学校、工厂和机关单位的集体照，老板顾长林都接。县里许多人结婚时请他照相，过上几年，又带着孩子回来拍全家福。\n顾长林的妻子陈秀兰在红星小学教书。夫妻俩结婚多年，有个即将满九岁的女儿，叫顾晓芸。\n晓芸班上有两个同她年纪相仿的女孩，一个叫林小满，一个叫许愿。"], [6, "小满三岁那年，父亲因工伤去世。母亲林美琴靠纺织厂里的一份工资，独自把她拉扯大。林美琴常上夜班，小满很早就学会了照顾自己，也懂得照顾别人。\n许愿在县福利院长大。她话少，不大知道怎么跟人打交道。班上有孩子因为她没爹没妈而排挤她，肯主动来找她玩的没几个，小满是其中一个。\n没过多久，两个人便形影不离了。\n林美琴得知许愿的身世，常常征得福利院同意，接她到家里吃饭。到了年节，许愿偶尔也留下来过夜。林家日子过得紧，两个孩子在林美琴这里，待遇却从来都是一样的。\n那年夏天，林美琴答应她们，等这个月的奖金发下来，就带她们一起去红星照相馆拍张全家福。"], [10, "这个约定最终没有实现。"]]], ["二、失踪", [[12, "7月16日，红星小学的十八个孩子跟着陈秀兰老师到了石桥村。\n这是学校安排的暑期社会实践。趁村里的老房子还在，带孩子们去看一看，也给搬迁前的石桥村留个记录。跟来拍照的是顾长林。\n一上午都很顺利。下午三点左右，顾长林还要给几户没搬走的人家拍最后的全家福。陈秀兰让孩子们在村口附近自己玩一会儿，等照片拍完，就一道回县城。"], [14, "是顾晓芸提议去老电影院看看的。\n小满和许愿相互看了一眼，答应了。\n这座电影院建于六十年代，曾是附近几个村子唯一的娱乐场所。如今放映机搬走了，座椅拆了，连电线也抽得干干净净。三个女孩走进去，只见一座空荡荡的大厅。\n舞台后面，几块废弃的布景板挡着一道木门。门后是一段又窄又陡的水泥楼梯，几级台阶已经破损。顺着楼梯下去，就是从前存放电影胶片的地下储藏室，里面还堆着许多没人要的杂物。"], [17, "顾晓芸是班主任的女儿，向来习惯了别的孩子围着她转。以前许愿怕受排挤，晓芸说什么，她多半都肯听。跟小满要好以后，许愿也敢说“不”了。\n大人眼里不值一提的小事，还不满九岁的晓芸一件件记在了小满头上。她原本就不怎么喜欢小满，渐渐地，连许愿送给小满的生日礼物她看着也来气，故意给弄坏了。她还藏过小满的文具，偷偷把她的作业本扔进过垃圾桶。"], [19, "那天下午，两个女孩在电影院里拌了几句嘴。晓芸一把抢过小满随身带着的小布包，转身就扔下了楼梯。\n包里有妈妈给的零花钱，还有去年学校秋游时，顾长林给小满和许愿拍的那张合照。\n小满沿着楼梯下去找。晓芸和许愿留在门口。等小满进了储藏室，晓芸便把木门合上，从外面插上了铁栓。她想让小满在黑屋子里待一会儿，吓唬吓唬她。\n许愿上前阻止，晓芸一把推开了她。"], [22, "「不许开门！你要是敢说是我关的门，我就告诉我妈你偷了我的发卡，让你以后再也不能来学校！」"], [23, "许愿不敢再出声了。\n过了一会儿，村口响起集合哨。晓芸叫许愿先回去，说自己走之前一定会放小满出来。许愿只好信了她。\n许愿走后，晓芸独自在门外站了一阵。隔着门，她听得见小满在哭，听得见她一下一下地拍门。\n第二遍哨声响起，晓芸才离开电影院。\n没人知道她临走时是怎么想的。那道铁栓，她始终没有拉开。"], [27, "下午四点二十分，学生们陆续返回集合地点。陈秀兰正在帮助丈夫收拾摄影器材，便让班长按照名单清点人数。班长发现林小满没有回来。"], [28, "许愿主动告诉陈秀兰，小满还在电影院里，顾晓芸正在等她一起回来。她没敢直接说小满被关在地下室，一是因为顾晓芸刚才的威胁，二是她以为顾晓芸只是吓唬小满，很快就会把人放出来。"], [29, "「在电影院哪里？」陈秀兰追问。\n许愿低下头。「在舞台后面……顾晓芸让她等她。」\n“地下室”三个字，她没敢说出口。"], [34, "陈秀兰让她留在集合点，自己先去电影院找。刚要动身，恰好碰见回来的顾晓芸。"], [35, "面对母亲，顾晓芸谎称："], [36, "「我把她关在后台杂物间，已经开门让她出来了。她说布包丢了，正在电影院附近找。」"], [37, "陈秀兰知道电影院舞台后面有一间堆放杂物的后台，却并不知道那里还有一间地下储藏室。她赶去后台和电影院周围找了一圈，没有发现小满。"], [38, "此时顾长林也加入寻找。夫妻二人找了大约二十分钟，始终没有找到小满。"], [39, "随着天色逐渐阴暗，山区突然下起大雨，司机催促众人尽快离开，以免山路因暴雨发生塌方。陈秀兰决定先让司机和丈夫将其他学生送回学校，自己留在村里继续寻找小满。"], [40, "那天下午，坐车离开石桥村的学生一共十七人。\n五点十分，顾长林按学校原先的安排，给回到学校的孩子们拍了一张纪念合影。\n照片上有十七个孩子。带队的陈老师也不在。"]]], ["三、谎言", [[43, "陈秀兰还在村里找人。几位没搬走的村民也来帮忙。\n县城里，雨点不停地拍打着顾家的窗玻璃。晓芸不知道妈妈找到小满没有，越想越怕，却又不敢跟爸爸说自己做过的事。\n傍晚六点多，家里的电话响了。陈秀兰借了村民家的电话打回来。顾长林接电话时，晓芸就在身旁。\n听父亲转述说小满还没找到，晓芸终于承认，她把小满关在了电影院的地下室里。\n临走时，她没开门。\n顾长林立刻把这件事告诉了电话那头的妻子。"], [48, "陈秀兰赶回电影院，照女儿说的位置找到了木门。门一打开，她才发现底下已经积了很深的水。\n雨水顺着影院后面的山坡往屋里灌。电影院废弃多年，排水设施早已失灵，水全汇到了地势最低的储藏室里。\n陈秀兰把手电筒的光束缓缓移向楼梯下方。\n浑浊的积水中，露出了一角浅黄色的裙摆。\n她认出了那条裙子。\n是林小满。\n女孩倒在水里，连衣裙已经湿透了。她一动不动，一只手里仍然紧紧攥着那只小布包。\n小满的额头上有一道明显的伤口。就在她身旁，几级水泥台阶已经残缺不全。\n或许，她曾试着在黑暗中沿楼梯爬回门口，却不慎踩空，跌了下去。她很可能在撞伤头部后失去了意识，最终溺死在不断上涨的积水里。"], [53, "没有人知道她究竟是在什么时候停止哭泣的。"], [54, "陈秀兰把小满从水里救出来，试着给她做急救。小满始终没有反应。\n这时，帮忙找人的几位村民早已各自回家避雨。电影院里只剩下她和小满。\n她头一个念头是找人来帮忙。可一想到人来了要问些什么，她就怕了。\n把小满反锁在地下室里的是她的亲生女儿。晓芸再过十一天才满九岁，往后那么长的日子，走到哪里都要背着害死同学的名声吗？她自己是带队的老师，出了这么大的事，怎么向学校、向另外十七个孩子的家长交代？\n还有林美琴。她们认识这么多年，她该怎么去见林美琴？\n到头来，陈秀兰只联系了丈夫。\n那天夜里，顾长林独自开车，冒雨赶回石桥村。夫妻俩在电影院里待了很久。\n他们决定隐瞒林小满的死。"], [62, "村里大半的房子已经空了，电影院也在拆除名单上。再过几个月，这里就要蓄水。夫妻俩存了一丝侥幸，盼着这件事也能随村子一道沉下去。\n他们把小满的遗体藏在地下储藏室一处隐蔽的角落，冒雨回了县城。\n雨还在下。\n深夜，电影院后面的山坡发生滑坡。泥土裹着碎石冲进影院，后半座楼局部坍塌，连底下的储藏室也遭到了严重破坏。"], [66, "第二天清晨，尚未搬离的村民发现了电影院的坍塌情况，并向村干部报告。"], [67, "顾长林夫妇直到后来才得知此事。"], [68, "回到县城，夫妻俩先得想好一件事。放学时车上少了一个人，十七个孩子都在场，班长还点过名。这件事瞒不过去。\n于是他们承认，小满没坐那趟车。\n照陈秀兰后来的说法，她在村里找到了小满。顾长林把其他孩子送到学校以后，又开车回来接了她们。小满家离学校只有几条街，她在学校附近下了车，自己走回家了。\n为了让人相信这番话，顾长林后来还拿出了一张照片。\n那张照片成了整桩失踪案里最重要的证据之一。"], [74, "当晚，林美琴发现女儿迟迟没有回家，在联系学校、询问邻居并沿途寻找无果后，立即向公安机关报案。"], [75, "第二天，警方开始调查。"], [76, "十七名学生都证实林小满没有乘坐原来的车辆返回学校，这与陈秀兰夫妇的说法并不矛盾。"], [77, "然而，许愿在单独接受警方询问时透露，小满最后一次出现的地方是石桥村的电影院，而且顾晓芸曾经将她关在地下室里。"], [78, "警方因此对顾晓芸进行了询问。"], [79, "顾晓芸承认自己曾将小满关起来，但在父母事先要求下，坚称自己后来已经将门打开，并且亲眼看见小满走出了电影院。陈秀兰则表示，自己后来确实在电影院附近找到了小满。"], [80, "警方随后赶往石桥村，重点勘验那间地下储藏室。"], [81, "然而，前一晚的滑坡已经严重破坏了电影院后部的建筑结构。地下储藏室内不仅存在大量积水，还堆积着坍塌形成的建筑残骸。"], [82, "警方与当地救援人员对能够安全进入的区域进行了多次搜寻，但始终没有发现林小满的踪迹。由于建筑结构存在进一步坍塌的危险，部分地下区域未能完成勘查。"], [83, "警方没有因此排除林小满仍然留在电影院内的可能性。"], [84, "几天之后，顾长林向警方提供了一张照片。"], [85, "梧桐树下，小满穿着那天的浅黄色连衣裙，手里拿着学校发的纪念册。她身后就是红星小学的大门。门上方拉着一条横幅。\n“欢迎红星小学暑期社会实践队返校”。\n这条横幅，学校是当天下午才挂上去的。"], [89, "顾长林声称，拍摄校门场景的原始底片已经意外损毁，只能向警方提供照片及其翻拍底片。"], [90, "办案民警对这份证据抱有疑虑，但当时青溪县的技术条件有限，照片的真实性未能得到有效确认。"], [91, "其实，照片里的小满还站在石桥村。\n那是顾长林当天上午替她拍的。他把小满从那张照片里移到了校门口。红星照相馆平日就替人修复遗像、翻拍老照片，也接合成合影的活儿。这些暗房里的手艺，顾长林用了许多年。"], [94, "警方仍然怀疑顾家夫妇，却找不到能直接证明他们撒谎的证据。小满究竟在电影院里出了意外，还是回到县城以后才失踪？两种可能都还在。\n后来，调查人员也沿着小满回家的路，追查过她被人拐走或遭遇其他意外的可能。始终没有结果。"], [98, "林小满最终被登记为失踪人员。"], [99, "2000年，石桥村完成整体搬迁。电影院残存的地上建筑被拆除，已经受损的部分地下结构仍然保留在原址。"], [100, "同年，水库大坝建成，开始蓄水。"], [101, "随着水位不断上涨，这座曾经热闹的山村，最终沉入了水底。"]]], ["四、请勿冲印", [[103, "在此后的十多年里，林美琴从未停止寻找女儿。"], [104, "她辞去了需要轮班的工作，靠替别人修改衣服、做零工维持生活。她印刷了大量寻人启事，走遍周边县市，甚至多次前往外省寻找疑似被拐卖的孩子。"], [105, "她也曾怀疑过陈秀兰夫妇。尤其是许愿始终坚持，小满最后一次出现时确实被关在电影院的地下室里。"], [106, "可每回疑心一起，她就会想起那张照片。\n林美琴把照片放大，装进相框，摆在家中的客厅里。\n照片里的小满站在学校门口的梧桐树下，穿着那条浅黄色的连衣裙，手里拿着学校发给她的纪念册。\n每天出门寻找女儿之前，林美琴都会看她一眼。\n只要照片是真的，小满就一定离开过石桥村。\n也就还有回家的可能。\n十四年来，林美琴始终抱着这样的希望。\n而亲手制作这张照片的人，直到她去世，也没有告诉她真相。"], [110, "警方和学校一次次问许愿，那天下午究竟发生了什么。她是最后见过小满的几个孩子之一。\n往后的许多年里，许愿也一遍遍地想，要是那时没听晓芸的话，自己伸手把铁栓拉开了呢？"], [113, "林美琴却从未责怪过她。"], [114, "相反，在女儿失踪之后，林美琴依然经常去福利院看望许愿。她会给许愿买衣服，替她缴纳一些生活费用，在学校举办家长会时，也会在福利院工作人员同意下陪同出席。"], [115, "几年之后，林美琴正式办理了收养手续。许愿依然保留着自己原来的名字。"], [116, "她住进了小满曾经生活过的家，却始终没有真正走进小满的房间。"], [117, "那个房间一直保持着1999年夏天的样子：书桌上的暑假作业只完成了前几页，床头放着一个已经褪色的布娃娃，衣柜里挂着几件早已不合身的儿童服装。"], [118, "林美琴始终相信，女儿有一天会回来。"], [119, "许愿也一直陪着她寻找。"], [120, "顾家也没能过上安稳日子。\n小满死后的第七天，顾长林在暗房里洗出一张老两口的合照。相纸右边，隐隐约约多出一个人影。\n起初他以为是底片重复曝光，没怎么在意。可接下来几天，那人影出现在越来越多的照片里，轮廓也一天天清楚起来。\n是个小女孩。"], [124, "有时站在客人身后，有时躲在照相馆的布景旁边，有时只露出一双白色凉鞋。"], [125, "无论顾长林如何检查相机、更换胶卷、清洗设备，都无法找到问题所在。"], [126, "他不敢对家人提起有关此事的任何一个字。"], [127, "后来，他连多年前拍的老底片都翻了出来。重新洗出的照片上，竟也有她。\n其中几张拍下时，小满还在襁褓里。再往前翻，她甚至还没出生。\n可照片里的她，永远九岁。"], [129, "顾长林渐渐发现，小满从来没有看向镜头。"], [130, "她总是侧着身体，望向照片的边缘。有时候，她的手会伸向画面之外，仿佛想要牵住一个并不存在于照片中的人。"], [131, "奇怪的是，这种现象只发生在红星照相馆拍摄的影像中。顾长林从其他照相馆取得的底片，即使经过相同的冲印过程，也没有出现任何异常。"], [132, "顾长林确信，这是死去的小满在向自己索命。"], [133, "他开始酗酒，天一黑就不敢独自进暗房。他烧过那些相片。可烧掉一批，女孩又会从另一批照片里冒出来。\n剩下的底片，他却不敢烧。他怕一把火下去，反倒把小满“放出来”。\n他找来一只铁皮饼干盒，把所有出过问题的底片，连同1999年7月16日那天拍的原始底片，一起装进盒里，藏在暗房深处。\n盒盖上，四个字写得有些狰狞。\n请勿冲印！"], [138, "此后，顾长林逐渐停止了摄影工作。"], [139, "2001年，红星照相馆正式关闭。顾长林此后再也没有从事摄影工作。"], [140, "顾晓芸成年后离开了青溪县，在外省生活，极少回家。"]]], ["五、十五年", [[142, "2013年，林美琴因病去世。\n她留下了十四年间攒下的寻人资料、报纸剪报、警方回执，还有许多女孩的照片。\n那些女孩，都曾被人认作小满。\n直到生命的最后一刻，林美琴也没能知道自己的女儿究竟去了哪里。"], [145, "2014年夏天，青溪县水库管理部门公布了水库大坝及泄洪设施的检修计划。按照计划，水库将在当年秋冬季逐步降低水位，部分被淹没多年的村庄旧址可能重新露出水面。"], [146, "当地报纸刊登了相关消息，其中还提到了石桥村。"], [147, "不过，对于大多数已经搬离故乡的村民而言，这只是一条普通的地方新闻。"], [148, "2014年9月，青溪县老城区启动拆迁工程。已经关闭十三年的红星照相馆也在拆迁名单之中。"], [149, "顾长林在三年前因脑卒中失去大部分语言表达能力，长期接受康复治疗。陈秀兰身体状况不佳，无力清理照相馆内堆积多年的物品。"], [150, "于是，已经在外地定居的顾晓芸回到青溪县，负责处理父母的房产。"], [151, "她将照相馆内的大量摄影器材和旧底片交给了一名经营摄影工作室的年轻人周启明。"], [152, "周启明对这些记录着县城历史的底片非常感兴趣。在得到顾晓芸同意后，他建立了一个名为《青溪旧影》的公益网站，希望通过数字化方式保存这些即将消失的影像，并让曾经在红星照相馆拍摄过照片的人重新找到自己的过去。"], [153, "那只铁皮饼干盒，是周启明收拾暗房时翻出来的。\n盒子已经生了锈，盖上手写的“请勿冲印”四个字还认得清。打开一看，里面整整几十卷旧底片，都已显过影。\n周启明只当是顾师傅从前有什么私人忌讳。再说，他想，在暗房里洗照片才叫冲印，放进扫描仪里扫一遍，总不算吧。\n急着抢救这批旧影像，他也就没有再细想。接下来几天，盒里还能读的底片陆续扫完，传上了《青溪旧影》。"], [158, "网站上线后不久，周启明陆续收到一些反馈。"], [159, "一些已经认领照片的老人发现，自己年轻时的结婚照、家庭合影中出现了一个完全不认识的小女孩。"], [160, "其中甚至有一张拍摄于1987年的照片。"], [161, "是底片没保管好，还是扫描仪出了毛病？\n周启明把底片对着光看，又去看屏幕上同一个位置。\n底片上没有她。\n只有红星照相馆留下的影像，在重新冲印、扫描，或是显示在屏幕上时，才会多出这个女孩。"], [164, "与此同时，许愿也通过当地的QQ群得知了《青溪旧影》网站的存在。"], [165, "她在网站上看到了那个穿着浅黄色连衣裙、白色凉鞋的女孩。"], [166, "时隔十五年，她依然一眼认出了林小满。"], [167, "她联系了周启明。"], [168, "两人开始共同整理红星照相馆留下的旧照片。在这个过程中，他们发现了1999年7月16日当天的原始底片。"], [169, "许愿也从林美琴留下的遗物中，取出了那张曾经被用来证明小满安全返回学校的照片。"], [170, "周启明越看越觉得，那张返校照像是拼出来的。\n在当天上午拍摄的一卷底片里，他找到了站在石桥村的小满。两张照片叠在一起，女孩的姿势、头发、衣服上的每一道褶子，都严丝合缝。\n甚至连她裙摆被风吹起的角度都一模一样。\n另一卷底片里，他又找到了那棵梧桐树，那条横幅，还有红星小学的大门。\n树下空无一人。\n两卷底片，凑齐了十五年前顾长林交给警方的那张照片。"], [175, "小满很可能从未离开过石桥村。"]]], ["六、照片之外", [[177, "周启明与许愿将整理出来的原始底片、合成照片以及当年的案件资料提交给警方。"], [178, "由于石桥村早已被水库淹没，警方无法立即确认林小满的下落。但新发现的影像证据，使十五年前的失踪案重新进入调查程序。"], [179, "经过进一步的图像物证鉴定，警方确认了当年那张返校照片并非真实拍摄所得。"], [180, "警方又找到了顾晓芸。\n看着两张几乎完全重合的人像，顾晓芸沉默了很久。\n十五年后，她终于承认，那天离开电影院的时候，她没开门。至于后来小满怎么样了，她说自己并不知情。\n轮到陈秀兰接受询问时，她起初仍坚持当年的说法。\n直到办案人员告诉她，顾长林留下的原始底片找到了，晓芸也承认自己撒过谎，陈秀兰才不再辩解。\n她交代了那个暴雨之夜发生的一切。"], [187, "许愿听完，没有哭。\n她只把同一句话问了好几遍。"], [189, "「所以，那天小满根本没有回到县城？」"], [190, "十五年来，她无数次想象过小满被陌生人带走、在另一个城市长大、结婚生子，甚至想象过两个人在街头擦肩而过的场景。"], [191, "她曾经以为，只要自己和林美琴坚持寻找，总有一天能够再次见到小满。"], [192, "但原来，在她们寻找小满的第一个夜晚，一切就已经结束了。"], [193, "循着陈秀兰的供述，警方调来了搬迁前的建筑资料、水库建设档案和旧村地图，逐一核对电影院的位置。\n当年的案卷里还留着影院坍塌的记录。那场雨过后，《青溪日报》登过一条地方新闻。"], [196, "青溪日报"], [197, "1999年7月19日　星期一"], [198, "我县山区遭遇持续暴雨"], [199, "石桥村多处建筑受损，部分山路中断"], [200, "本报讯　受近日持续强降雨影响，我县多个山区村落发生山体滑坡及房屋受损情况。石桥村原电影院后部发生局部坍塌，相关部门已对危险建筑设置警示标志。"], [201, "目前，受灾区域的道路抢修及安全排查工作正在进行中。"], [202, "恰逢水库即将按照原定计划降低水位，警方与水库管理部门取得联系，准备在具备安全搜寻条件后，对电影院遗址展开进一步调查。"]]], ["七、她在寻找谁", [[204, "周启明以为，既然当年的事都说清楚了，那些照片也该恢复原样了。\n可小满还在。\n许愿把网站上有小满的照片一张一张重新打开。这一次，她留意的是小满的眼睛。"], [209, "在结婚照里，她望着身穿婚纱的新娘。"], [210, "在全家福里，她望着坐在孩子身旁的母亲。"], [211, "在一张年轻母亲牵着女儿逛街的照片中，小满站在画面最右侧，伸出自己的左手，仿佛也想牵住什么人。"], [212, "她从来没有看过镜头。"], [213, "她始终在看着那些与自己年龄相仿的孩子，以及陪伴在孩子身边的大人。"], [214, "许愿忽然想起了1999年的夏天。\n那年夏天，妈妈答应过她们，等领了奖金，就带她们去红星照相馆拍一张全家福。\n那会是许愿这辈子第一张全家福。小满也一直盼着。\n后来，她们谁都没再提过。"], [219, "许愿终于明白，小满或许并不知道自己已经死了。"], [220, "对她而言，那个夏天可能从未结束。"], [221, "她还在等待妈妈带着自己和许愿去拍照。"]]], ["八、最后一张全家福", [[223, "许愿回到林美琴留下的老房子，第一次主动走进了小满的房间。\n书桌还在原处，褪了色的布娃娃还在床头。衣柜里挂着那几条小裙子。十五年过去，这间屋子里还是1999年的夏天。\n许愿从家里的旧相册中挑出了两张照片。一张是林美琴1999年在红星照相馆拍的个人照。另一张是她和小满的秋游合影。\n两张照片，都是顾长林拍的。"], [228, "她将这些照片带给了周启明，请他帮自己完成一件事情。"], [229, "一张全家福。"], [230, "周启明翻遍红星照相馆留下的影像档案，找到了当年拍全家福用的布景照。\n布景前，林美琴还是1999年的模样。坐在她身旁的许愿，也还是秋游照片里那个九岁的孩子。\n两人中间，许愿特意让周启明空出一个人的位置。\n周启明什么也没问。"], [235, "照片制作完成后，他按照许愿的要求，将其上传到了《青溪旧影》网站。"], [236, "照片没有拍摄日期，也没有编号。"], [237, "标题只有三个字。"], [238, "《全家福》。"], [239, "第二天清晨，周启明打开网站。\n长椅中间的位子上，有人了。\n一个穿浅黄色连衣裙、白色凉鞋的小女孩，安安静静地坐在林美琴和许愿之间。她的双手自然地放在膝盖上。"], [242, "与此前所有出现过她的照片不同。"], [243, "这一次，她没有望向照片的边缘。"], [244, "她第一次看向了镜头。"], [245, "她在笑。"], [246, "此后，《青溪旧影》网站上所有异常照片中的小满都消失了。"], [247, "唯独那张全家福，再也没有发生过变化。"]]], ["九、尾声", [[249, "2014年冬天，水库按计划检修，水位一天天降了下去。\n沉在水下十四年的石桥村，有几处旧址重新露了出来。\n警方对照陈秀兰的供述、当年的建筑资料和灾害记录，重新确认了老电影院的位置。在专业人员的协助下，搜寻人员终于得以进入十五年前因坍塌而没能查完的那片地下区域。"], [253, "在那里，他们找到了部分人类遗骨。\n法医检验表明，遗骨属于一个孩子，年龄与小满失踪时相符。警方结合遗骨所在的位置、陈秀兰的供述和十五年前的案卷，最终确认了孩子的身份。\n是林小满。"], [255, "许愿将小满安葬在林美琴的墓旁。"], [256, "她没有在墓前停留太久，只是放下了一张照片。"], [257, "那是一张迟到了十五年的全家福。"]]]];
function storyView(){
 if(!S.ending)return panel('原作小说','完成调查后开放。');
 const n=Number(activeDoc)||0,link=(i,t)=>btn('chapter',String(i),t,'link');
 const foot=navLink('ending','返回游戏结局');
 const head='<main class="reader"><div class="book"><header>青溪旧影　／　文学专栏　·　原作小说</header>';
 if(!novel[n-1])return head+'<h1>请勿冲印</h1><div class="edition">全九章　·　完结</div><nav class="contents">'+novel.map(([title],i)=>link(i+1,title)).join('')+'</nav><footer>'+link(1,'从头阅读')+foot+'</footer></div></main>';
 const [title,parts]=novel[n-1];
 const controls='<footer>'+(n>1?link(n-1,'« 上一章'):'')+link(0,'返回目录')+(n<9?link(n+1,'下一章 »'):foot)+'</footer>';
 function fig(id,caption){return '<figure>'+shot(byId(id))+'<figcaption>'+caption+'</figcaption></figure>'}
 const illustrations={2:()=>fig('village','石桥村　·　1999年夏'),19:()=>fig('outing','秋游留影　·　1998年'),153:()=>fig('tin','红星照相馆暗房遗物　·　2014年'),245:()=>'<figure><img src="assets/family.webp" alt="全家福"><figcaption>全家福</figcaption></figure>'};
 const body=parts.map(([i,t])=>{
 if(i===196)return '<aside class="clipping"><strong>'+t+'</strong>';
 if(i===197)return '<small>'+t+'</small>';
 if(i===198)return '<h3>'+t+'</h3>';
 if(i===199)return '<b>'+t+'</b><img src="assets/rain.webp" alt="暴雨中的老电影院">';
 return t.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('')+(i===201?'</aside>':'')+(illustrations[i]?.()||'')
 }).join('');
 return head+'<div class="booknav">'+link(0,'《请勿冲印》目录')+'　·　'+n+' / 9　·　'+foot+'</div><h2>'+title+'</h2><article>'+body+'</article>'+(n===9?'<div class="edition">—　全 文 完　—</div>':'')+controls+'</div></main>';
}
