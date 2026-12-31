'use strict';
const writers=[
['2009-09-06 01:23','搬家',`搬完了。三只纸箱，还有一床被子。来的时候嫌东西多，收拾完了看一下，柜子还有一半是空的。

妈说到了给她打个电话。我打了，接的是爸。他问我吃过没有，我说吃过了。他说那就好。然后就听见他在那头喘气，我在这头等。

以前店里有人，电话讲到这里就可以挂了。他会说等一等啊，来客人了。我也就说那你忙。

现在店都关了这么多年了，我们俩还在等那个客人。

我说我要下去买脸盆。这倒是真的。下午去超市，站在那排塑料盆前面，忽然发现我喜欢什么颜色就能买什么颜色，没人认得我，也没人问我爸妈身体好不好。最后买了个白的，跟家里的一个样。

晚上隔壁搬凳子，一会儿一声，楼下有人拿着喇叭收旧电视机。房东怕我嫌吵，说先住几天试试看。

其实我在青溪的时候，每天晚上躺在床上都在想，这个家太安静了，安静得我睡不着。

结果搬出来第一天，还是这个点。`],
['2011-05-19 03:42','梦见',`又做了那个梦。

梦里我在一扇门前面。醒过来想想，门的颜色好像不对。到底什么颜色我也记不清了。我站的地方有一点亮，从底下那条缝往里看，一点光都没有。

有人在门的另一边哭。我知道是谁。

我想这回好了，我知道后面要发生什么了。等她出来，我还可以陪她去找她的东西。来不及也不要紧，回去挨一顿骂，明天让爸爸开车带我们来拿。

梦里我连坐车的时候谁坐前面都想好了。

然后有人吹哨子。我走了。

三点多醒过来的，外面在下雨。我去倒了杯水，回来把台灯打开，想趁还记得写下来。打到一半去上了个厕所，回来就忘了她有没有叫我的名字。

我以前总觉得，要是能再来一次就好了。只要再来一次。

刚才坐在床上想了很久。

我为什么在梦里也不开。`],
['2012-02-02 22:14','别问了',`以后这种聚会谁叫我我也不去了。

去之前说好就是吃饭，大家难得回来一趟。菜还没上齐，有人说起以前班里一共多少个人，数来数去差一个。坐我斜对面的那个就问，小满后来有消息了吗？

他问的是班长。我知道他问的是班长。

可那桌人怎么一下子都不说话了？连旁边那桌也有人回头看。我坐了几分钟，说家里有事，去柜台把自己那份钱放下就出来了。外套忘了拿，还是人家追出来给我的。

回来路上越想越生气。你们谁没欺负过人？以前把许愿的书包挂到窗户外面的那几个，今天不也在那里说说笑笑。

再过十一天我才满九岁。你们现在倒是一个个什么都懂了。

刚才班长发短信给我，说收了两份饭钱，叫我明天去他那里拿。我打了好几行字，想问他到底是谁提议要数人的。翻回去看了看，他从头到尾只跟我说了饭钱的事。

我知道这话说出来难听。反正这里也没几个人看。

有人要结婚了，有人换了工作，还有人说过了年就出国。刚才吃饭的时候我也有事情想讲，轮到我就剩下那一句了。

凭什么我的人生就要停在九岁那年。`],
['2014-09-03 23:16','回去',`妈把拆迁那张纸上的字一个一个念给我听。念了两遍，我说听清楚了，过几天就回去。

问她店里还有些什么。她说还能有什么，你爸那些东西呗。

找了个在县里开工作室的周师傅。电话里听着挺年轻。他问我底片还在不在，说有人搬过几次家，照片早没了，有底片还能再洗一张。我说只要家里同意，他愿意留就都拿去。

有一回放学去店里等爸爸吃饭，碰上一个阿姨来取照片。她付了钱不走，把纸袋里的照片抽出来看一遍，装进去，过一会儿又抽出来。爸爸在柜台后面也不催她。

不知道我怎么还记得这个。

妈说钥匙在缝纫机抽屉里，长的开卷闸门，短的开后面那间。她怕我记错，又在电话里说了一遍。

我问她短的那把还套着一圈红皮筋吗。她说早就烂掉了。过了一会儿又说，你要是怕弄混，我明天去给你找一根。

车票已经买好了。明天还得请半天假去交房租。

该回去了。有些门，关了十五年也得开。`]
];
const whispers=[
['2014-05-21','楼下那家照相的招牌换了，晚上红的蓝的轮流闪。房东今天来量窗户，说星期天给我换块厚一点的窗帘。'],
['2013-12-30','把通讯录从旧手机抄过来了。抄了半天，有好几个号码都不知道现在是谁在用，还是没舍得扔那张纸。'],
['2013-09-23','下午在公交车上看见一个很像以前同学的人。她坐在我前面两排，一直看着窗外。等她下车回了一下头，才发现认错了。'],
['2013-06-27','调班表贴出来了，下个月能替的夜班我都填了。小方问我是不是要攒钱买什么东西。'],
['2013-02-09','外面放炮，电视机的声音开到三十几都听不见。刚才给家里打了个电话，妈说爸今天自己拿着勺子吃完了半碗饭。'],
['2012-11-04','有人把聚会的照片传上来了。能不能别再一个一个圈名字了，手机响了一下午。'],
['2012-08-05','终于能把台历翻过去了。上个月忘记交电费，趁今天休息，连水费也一起去交了。'],
['2012-03-16','公交站挪到了马路对面。早上站在原来的地方等了十几分钟，居然还有两个人排在我后头。'],
['2011-12-18','妈说爸现在能认出人了，叫他名字会抬头。她把电话放到他耳朵旁边，让我跟他说两句。'],
['2011-06-23','阳台上的衣服晒了三天还是湿的。隔壁屋在打牌，以前觉得这种声音很烦，现在倒是觉得有人说话也挺好的。'],
['2011-04-17','出差住的招待所，楼下就是个修车铺。每次换个地方住，头一天晚上倒睡得特别好。'],
['2010-12-24','今天走到商场门口看见这么多人，想想算了，绕到后面的小店买了袋面包回来。'],
['2010-06-29','又下雨了。阳台上有只空桶，滴答滴答响了半天，刚才起来把它翻了个身。'],
['2010-03-06','六十块买了个二手的MP3。说是充满了能听八个小时，回来听了两小时就没电了。算了，反正也只在睡不着的时候听听。'],
['2009-11-12','把前几天写的那篇删了。已经看过的就当没看过吧，不用打电话来问我。'],
['2009-10-13','楼下的面馆关门了。门上贴了新地址，照着找过去要走二十分钟，以后一早起来吃什么呢。'],
['2008-12-05','天气冷了，店门口那只猫又钻到卷闸门下面去了。今天特意留了点缝，妈回来又给关严了。'],
['2008-06-22','同学录最后几页没填完，明天带去。要贴大头贴的自己带，我没有。']
];
const handles='小石头 阿南 小鱼儿 许愿 木槿 花开半夏 晴天 追风 Siu 毛毛 熊仔 小布丁 海的那边 余冬 梦醒时分 等待 小敏 班长 Cerradura 流浪的云 王晨 阿飞 橘子汽水 星星 叶子 小北 蜗牛 五月雨 小周 低空飞行 一个人走 清风 小马哥 蓝海 小路 豆豆'.split(' ');
const chats=[
['2002-11-16',['18:41　班长　先把名字报一下，不然谁也认不出来。','18:43　小鱼儿　我坐第二排靠窗，猜猜看。','19:03　阿南　有人还留着五年级的通讯录吗？','19:32:17　系统消息　群成员「晓芸」已将昵称修改为「Cerradura」。','19:36　小敏　我的那本借出去了。','19:39　班长　有的明天带到学校来。']],
['2005-06-18',['16:32　小敏　谁有小学毕业照？我搬家搬丢了。','16:41　Siu　我有，可惜我家没扫描仪。','17:04　小鱼儿　拿到我爸单位可以扫。','17:06　小敏　好啊，等放假。']],
['2008-06-24',['20:15　班长　同学录都拿到没？还有几页散的。','20:17　小路　我收了一叠，放学时忘给你们了。','20:23　Siu　帮我也留一张。','20:31　小路　嗯，明天一起带过去。']],
['2012-01-26',['10:47　班长　初十六点，老地方二楼，来的人说一声。','11:02　阿南　算我一个。','11:30　小敏　晓芸今年回来吗？','12:05　班长　她说尽量。']],
['2014-09-18',['17:32　小鱼儿　红星照相馆要拆了，你们知道吗？','18:06　Siu　有人把老照片扫出来了，叫青溪旧影。','18:18　小敏　我去找找我爸妈的。','19:40　许愿　能把网址给我一下吗？']]
];
const photosDoor=['2008.06　放学以后','2010.06　末班车','2011.06　晾不干　·　福建省南平市','2014.09　楼道'];
const results=[
['全部告诉她','许愿　｜　次日 08:17',`我把你转来的那几篇都看了。昨晚看了一遍，今天早上又看了一遍。

以前我常想她大概早就忘了。说不定已经结婚，有了自己的孩子，星期天带小孩出去玩，回家路上买点菜。有时候想到这些，我会很生气。妈妈还在外面一个车站一个车站地贴寻人启事，她怎么就能过上这样的日子呢。

看到她写聚会那一段，我还是很生气。只是后来又翻回去看了那个梦。

我也做过差不多的梦。在我的梦里，听见哨声以后，我没走。

现在知道了这些，我却不知道自己应该是什么心情。

原来她也一直没走出来。`,0],
['只说大概','许愿　｜　22:51',`她还记得小满。

是吗。

知道了，谢谢你。`,1],
['什么都不说','周启明　｜　23:06',`……

也好。

有些话，大概还是应该由她自己来说。`,3]
];
function drawing(){
return `<svg class="sketch" viewBox="0 0 500 314" role="img" aria-label="晓芸画的生日蛋糕，蜡烛排成一行"><defs><filter id="grain"><feTurbulence baseFrequency=".48" numOctaves="3" seed="11" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/></filter></defs><rect width="500" height="314" fill="#e4d4ae"/><g filter="url(#grain)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M12 276L481 267M21 282L425 277" stroke="#728562"/><circle cx="430" cy="48" r="25" stroke="#be693d" fill="#eac16d"/><path d="M38 129Q13 39 88 44T136 131L120 90H51Z" stroke="#554339" fill="#584439"/><circle cx="86" cy="98" r="41" fill="#efd1a4" stroke="#955634"/><path d="M45 87L66 54 84 75 93 54 126 83M68 95v5M103 96v5" stroke="#54412e"/><path d="M72 113Q86 128 99 113" stroke="#bd5948"/><path d="M76 141L44 222 135 225 99 141Z" fill="#b76b60" stroke="#984c4a"/><path d="M76 150L21 176M100 150L151 122M70 225L67 270H50M107 226L110 268H124" stroke="#936251"/><path d="M164 182L462 180 458 257 166 255Z" fill="#df9980" stroke="#a25946"/><path d="M165 205Q196 235 218 207T265 208T317 206T368 205T415 208T459 205" stroke="#fff0cc" stroke-width="9"/>${Array.from({length:8},(_,i)=>`<g transform="translate(${184+i*36} 179) rotate(${i%3*4-4})"><path d="M-6 0L-7 -44 6 -45 6 0Z" fill="${['#7796a3','#cc785d','#94a56d'][i%3]}" stroke="#76624a"/><path d="M0 -50Q-15 -56 1 -77Q15 -56 0 -50Z" fill="#e7ad38" stroke="#be622e"/></g>`).join('')}</g></svg>`
}
function newDoor(){return {level:0,read:[],tries:0,notes:'',place:'',digits:'',birth:'',last:'letter'}}
function doorState(){return S.door??=newDoor()}
const dBtn=(id,t,c='link')=>btn('door',id,t,c);
const picture=i=>'<span class="dphoto" role="img" aria-label="'+photosDoor[i]+'" style="background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%"></span>';
const paragraphs=t=>t.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('');
const completeDoor=d=>['log0','log1','log2','log3','restore','trace'].every(k=>d.read.includes(k));
let doorError='';
function doorView(){
 if(!S.ending)return navLink('home','返回调查');
 const d=doorState(),done=completeDoor(d);if(d.digits.length>8)d.digits=d.level?'48650727':'';
 let k=activeDoc||d.last, i=Number(k.slice(-1)), html='';
 if(!/^(letter|face|reverse|book|board|memo|chat[0-4]|user\d{1,2})$/.test(k)&&d.level<3)k='board';
 if(k==='choice'&&!done)k='space';
 if(k==='end'&&d.finish==null)k='space';
 if(['log0','log1','log2','log3','trace','restore'].includes(k)&&!d.read.includes(k))d.read.push(k);
 d.last=k;save();
 const read=id=>d.read.includes(id)?' ✓':'';
 const box=(t,v)=>'<section class="dpanel"><h3>'+t+'</h3><div>'+v+'</div></section>';
 const menu=(pairs)=>pairs.map(([id,t])=>dBtn(id,t,k===id?'here':'link')).join(' ');
 const group=[['letter','站内信'],['chat4','同学群'],['book','同学录'],['face','旧照片'],['board','推理板'],['memo','线索笔记']];
 const tabs=[['space','主页'],['feed','说说'],['logs','日志'],['album','相册'],['wall','留言板'],['visits','访客记录']];
 const space=d.level===3&&!group.some(x=>x[0]===k)&&!k.startsWith('chat')&&!k.startsWith('user')&&k!=='reverse'&&k!=='end';
 const inbox=()=>box('青溪旧影　/　站内信　　2014.12.28',`<small>发件人　周启明　　　主题　她后来怎么样了？</small>
 <p>好久不见。小满已经安葬了。昨天许愿来取最后一份照片，临走的时候说了句话。</p><blockquote>“不知道这么些年顾晓芸是怎么过的，怎么想的。”</blockquote>
 <p>我没好意思拿这话直接去问晓芸。上次交接老店的东西，她留给我一块旧硬盘，里头有同学们当年互相备份的空间和聊天记录。她同意我们帮忙整理，只说家里的私事别发到网上。</p>
 <p>备份都是按号码分的，通讯录又只剩下前四位。许愿从她当初看到本站消息的同学群里找来几页旧记录，还借了我一本同学录。你帮我认一认，哪份是晓芸的？</p>
 <p>另外，清点红星照相馆的旧相片时，我翻到一张顾师傅拍的画，正反面都扫了。这个你可能用得上。</p>
 <hr>附件　${dBtn('chat4','群记录摘页')}　${dBtn('book','同学录')}　${dBtn('face','照片扫描件')}<p class="dnote">先认出顾晓芸用过的昵称，查到号码，再到推理板核对。</p>`);
 if(k==='letter')html=inbox();
 if(k==='face'||k==='reverse')html=box('红星照相馆　·　家庭留影 / '+(k==='face'?'正面':'背面'),(k==='face'?drawing():'<div class="postcard">1998. 7. 27<br>晓芸画的生日蛋糕<br>爸爸摄</div>')+'<center>'+dBtn(k==='face'?'reverse':'face','↻ 翻到'+(k==='face'?'背面':'正面'),'')+'</center>');
 if(k==='book')html=box('同学录　/　顾晓芸',`<div class="postcard">姓 名　顾晓芸<br>家里电话　××× 9030<br>最喜欢的季节　冬天<br><br>选号码有什么习惯？<br>喜欢把自己的生日放在最后，<br>这样比较容易记住。</div>`);
 if(k.startsWith('chat')){
 html=chatPage(i,menu)}
 if(k.startsWith('user')){
 const j=Number(k.slice(4));html=box('个人资料　/　'+handles[j],'<p>昵称　'+handles[j]+'</p><p>QQ 号码　<b>'+(j===18?'4865':String(1382+j*179))+'****</b></p><p>所在群　红星小学同学群</p><small>纸质通讯录仅保留号码前四位。</small><p>'+dBtn(d.source||'chat4','返回群成员')+'　'+dBtn('board','去推理板')+'</p>')}
 if(k==='memo')html=box('我的线索笔记','<small>只保存在本机，重玩本篇时清空。</small><textarea id="doorNotes" maxlength="4000" placeholder="在这里记下日期、名字或你的推测……">'+esc(d.notes)+'</textarea>');
 if(k==='board'){
 const asks=[['认领备份','输入顾晓芸的完整 QQ 号（8 位）','digits'],['旧档案验证','她曾用出生年月日给备份做标记。请还原八位日期（年月日）。','birth'],['备用问题','我最害怕的地方是？','place']];
 const hints=['翻到最早一页群记录，对照成员资料和同学录。尾号按两位月、两位日填写。','数一数画里的蜡烛，用相片背面的年份减去蜡烛数，月份和日期各占两位。','想想那年集合哨响起时，她站在哪扇门外。'];
 if(d.level===3)html=box('已找到备份　·　Cerradura',dBtn('space','打开空间副本'));
 else{let [title,q,f]=asks[d.level];html=box('推理板　/　'+title,(d.level?'<p>已匹配　Cerradura　4865****</p>':'')+(d.level===2?'<p class="dnote">旧日期标记相符。她后来改过口令，这份副本还留着一道备用问题。</p>':'')+'<form id="doorForm"><label>'+q+'<br><input name="reply" maxlength="32" autocomplete="off" required value="'+esc(d[f])+'"></label> <button>核对</button></form><p class="errorText">'+esc(doorError)+'</p>'+(d.tries>=3?'<blockquote>站内信 · 周启明<br>'+hints[d.level]+'</blockquote>':'')+'<small>号码为虚构剧情道具，与现实账号无关。请勿在游戏外搜索或联系。</small>')}
 }
 const logs=()=>writers.map(([time,title],j)=>'<p class="logrow">'+dBtn('log'+j,'《'+title+'》'+read('log'+j))+' <small>'+time+(j===1?'　仅自己可见':'')+'</small></p>').join('');
 if(k==='space')html=box('周启明　·　新消息','找到了？我还没看过里面的东西。<p>许愿说，她以前给晓芸留过言，也不知道晓芸看见没有。你要是翻到那一页，帮她留意一下。看完了给我回个话。</p>')+'<div class="split">'+box('日志',logs())+box('最近的照片',picture(3)+dBtn('album','查看全部照片 »'))+'</div>'+box('最近的说说',whispers.slice(0,2).map(([t,s])=>'<p>'+s+'</p><small>'+t+'</small>').join(''));
 if(k==='logs')html=box('日志（4）',logs());
 if(/^log\d$/.test(k)){let [t,title,body]=writers[i];html=box(title,'<small>'+t+(i===1?'　仅自己可见　·　个人备份':'　评论已关闭')+'</small><article>'+paragraphs(body)+'</article>'+dBtn('logs','返回日志列表')+'　'+(i<3?dBtn('log'+(i+1),'下一篇 »'):'')).replace('<article>','<article class="dtext">')}
 if(k==='feed')html=box('说说（18）',whispers.map(([t,s])=>'<div class="tweet"><small>Cerradura　　'+t+'</small><p>'+s+'</p></div>').join(''));
 if(k==='album')html=box('默认相册　/　4 张','<div class="split">'+photosDoor.map((s,j)=>'<div>'+dBtn('pic'+j,picture(j)+s,'thumbnail')+'</div>').join('')+'</div>');
 if(k.startsWith('pic'))html=box(photosDoor[i],picture(i)+dBtn('album','« 返回相册'));
 if(k==='wall'||k==='restore')html=box('留言板　/　按时间倒序','<p>小敏　2013-02-10<br>新年好呀，替我向陈老师问好。</p><hr><p>班长　2012-02-03<br>外套拿到了吧？昨天忘了跟你说，钱我给垫过了。</p><hr><p>Siu　2011-04-01<br>换号了，短信发你了哈。</p><hr>'+(k==='restore'?'<blockquote>许愿　2010-07-16 00:23<p>晓芸，你还记得小满吗？</p><small>回复 0　·　当日 23:51 删除　/　仅在副本中还原</small></blockquote>':'<p>此条留言已删除　'+dBtn('restore','回收站 · 还原副本'+read('restore'))+'</p>')+'<hr><p>小布丁　2009-09-09<br>新地址发给我一下，我把你的书寄过去。</p>');
 if(k==='visits'){
 let rows=[];for(let y=2014;y>=2009;y--){let j=y-2009;rows.push([y+'-10-02 15:22',handles[j+6]],[y+'-07-16 00:'+['17','11','04','41','36','09'][j],['纸鹤','纸鹤','南风','南风','南风','愿'][j],true],[y+'-0'+(j+1)+'-12 18:0'+j,handles[30-j]])}
 html=box('访客记录　/　历年留存','<small>选择昵称查看访客资料。</small>'+rows.map(([t,h,b])=>'<div class="logrow"><small>'+t+'</small>　'+dBtn(b?'trace':'user'+handles.indexOf(h),h)+'</div>').join(''))}
 if(k==='trace')html=box('访客资料','<p>同学录备注　许愿</p><p>历史昵称　纸鹤　/　南风　/　愿</p><p>到访次数　6</p>'+dBtn('visits','« 返回访客记录'));
 if(k==='choice')html=box('站内信　/　周启明','<p>查到了吗？许愿在等我回话。</p><p>我不知道她想听到什么。你读过那些东西了，你来决定吧。</p>'+['把四篇日志都告诉许愿，包括那场梦。','只说她在外地生活，也一直记得小满。','不转述她留下的私人记录。'].map((s,j)=>'<p>'+btn('decide',j,s,'decision')+'</p>').join(''));
 if(k==='end'){let [title,from,msg,p]=results[d.finish];html=box(from,'<div class="finalmsg">'+paragraphs(msg)+picture(p)+'</div><center>《门外》　完<p>'+navLink('ending','返回主线')+'　'+btn('again','','重玩后续篇','link')+'</p></center>')}
 const ready=completeDoor(d);
 const dock='<div class="caseBar"><b>青溪旧影　/　门外</b>'+menu(group)+(d.level===3&&!space?'　'+dBtn('space','进入空间 »'):'')+navLink('ending','返回主线')+'</div>';
 if(space)return zoneView(k,html,d,dock,menu(tabs),ready);
 return '<main class="outside"><div class="dframe">'+dock+html+'<footer>青溪旧影　·　个人档案副本　｜　仅供离线阅读</footer></div></main>'
}
function doorClick(a,id){
 if(!S.ending)return;
 let d=doorState();doorError='';
 if(a==='again'&&confirm('只清空《门外》的进度和笔记，保留主线通关记录？')){S.door=newDoor();go('door','letter')}
 if(a==='door'){if(activeDoc.startsWith('chat')&&id.startsWith('user'))d.source=activeDoc;go('door',id)}
 if(a==='decide'&&completeDoor(d)&&results[id]){d.finish=Number(id);go('door','end')}
}
function doorSubmit(fd){
 let d=doorState(),v=String(fd.get('reply')||'').trim(),l=d.level;
 if(!S.ending||l>2)return;
 d[['digits','birth','place'][l]]=v;
 if([v==='48650727',v==='19900727',/^(石桥村的?)?(废弃的?)?(老|旧)?(电影[院館馆]|影院|放映厅|地下室|地下储藏室|地下储物间|地下室的门|储藏室|储物室|地窖|地下库房|地下间)(的?(地下室|地下储藏室|储藏室|地窖|后台|门口))?$/.test(v.replace(/\s/g,''))][l]){
 d.level++;d.tries=0;doorError='';go('door',d.level===3?'space':'board')
 }else{d.tries++;doorError='没能核对上。再看看手头的资料。';save();render()}
}

function chatPage(i,menu){
 const [day,msg]=chats[i];
 const people=handles.map((h,j)=>{
 const no=(j===18?'4865':String(1382+j*179))+'****';
 return `<button type="button" class="buddy" aria-label="${h}，${no}" style="--h:${j*71%360}"><i></i><span>${h}</span><em>${no}</em></button>`
 }).join('');
 const lines=msg.map(t=>{
 const [time,name,...body]=t.split('　');
 return name==='系统消息'?`<div class="systemLine">※ 系统消息　${time}<br>${body.join('　')}</div>`:`<div class="icqLine"><b>${name}　${time}</b><div>${body.join('　')}</div></div>`
 }).join('');
 return `<section class="icq"><div class="icqTitle"><i>✿</i> 红星小学同学群　·　OICQ聊天记录摘页 ${dBtn('letter','×','icqClose')}</div>
 <div class="icqTools">消息记录　│　${menu(chats.map(([date],j)=>['chat'+j,date.slice(0,4)+' 年']))}</div>
 <div class="icqGrid"><div class="icqLeft"><div class="icqPaper"><center>────　${day}　────</center>${lines}</div>
 <div class="icqFormat"><b>Ａ</b>　<i> I </i>　<u> U </u> │ <span>☻</span>　✉　│　历史消息</div><div class="icqInput">聊天记录备份（只读）<br>系统消息由备份中的昵称变更记录生成。</div></div>
 <div class="icqRight"><b>群成员 (36)</b><div>${people}</div></div></div>
 <div class="icqFoot"><small>悬停或轻触昵称查看号码前四位</small>${dBtn('board','推理板 (B)','icqBtn')} ${dBtn('letter','关闭 (C)','icqBtn')}</div></section>`
}
function zoneView(k,html,d,dock,tabs,ready){
 const module=(label,body)=>`<section class="zmodule"><h4>◆　${label}</h4><div>${body}</div></section>`;
 const side=module('个人档',`<div class="zportrait"></div><b>Cerradura</b><br><small>女　｜　故乡　浙江 青溪</small><hr>个人说明<br>有话请留言。`)+
 module('相册',dBtn('album',picture(1)+'默认相册 (4)','thumbnail'))+
 module('最近访客',`<div class="zpeople">${['毛毛','愿','小北'].map((n,j)=>dBtn(['user9','trace','user25'][j],'<i></i>'+n,'link')).join('')}</div>${dBtn('visits','更多访客 »')}`)+
 module('空间统计','日志　4　　说说　18<br>相册　1　　照片　4');
 const reply=ready&&k!=='choice'?dBtn('choice','✉　周启明正在等你回复　»','mailNow'):'';
 const status=ready?'':'<div class="zprogress">整理进度　日志 '+d.read.filter(x=>x.startsWith('log')).length+' / 4　·　旧留言 '+(d.read.includes('restore')?'✓':'○')+'　·　访客身份 '+(d.read.includes('trace')?'✓':'○')+'</div>';
 return `<main class="outside zone"><div class="dframe">${dock}<div class="ztop"><b>★ Qzone</b>　 我的空间　│　好友空间　<small>个人空间备份　·　只读</small></div>
 <div class="zsky"><strong>Cerradura</strong><div>有些话，留在这里。</div><small>个人主页　/　4865****</small></div>
 <nav class="ztabs">${tabs}</nav>${reply}<div class="zbody"><aside>${side}</aside><div class="zmain">${html}${status}</div></div>
 ${reply}<footer>☆　Cerradura 的空间　·　最后更新于 2014 年 9 月 3 日　☆</footer></div></main>`
}
