'use strict';
const writers=[
['2009-09-06 01:23',"搬家",`搬完了。三隻紙箱，還有一床被子。來的時候嫌東西多，收拾完了看一下，櫃子還有一半是空的。

媽說到了給她打個電話。我打了，接的是爸。他問我吃過沒有，我說吃過了。他說那就好。然後就聽見他在那頭喘氣，我在這頭等。

以前店裡有人，電話講到這裡就可以掛了。他會說等一等啊，來客人了。我也就說那你忙。

現在店都關了這麼多年了，我們倆還在等那個客人。

我說我要下去買臉盆。這倒是真的。下午去超市，站在那排塑膠盆前面，忽然發現我喜歡什麼顏色就能買什麼顏色，沒人認得我，也沒人問我爸媽身體好不好。最後買了個白的，跟家裡的一個樣。

晚上隔壁搬凳子，一會兒一聲，樓下有人拿著喇叭收舊電視機。房東怕我嫌吵，說先住幾天試試看。

其實我在青溪的時候，每天晚上躺在床上都在想，這個家太安靜了，安靜得我睡不著。

結果搬出來第一天，還是這個點。`],
['2011-05-19 03:42',"夢見",`又做了那個夢。

夢裡我在一扇門前面。醒過來想想，門的顏色好像不對。到底什麼顏色我也記不清了。我站的地方有一點亮，從底下那條縫往裡看，一點光都沒有。

有人在門的另一邊哭。我知道是誰。

我想這回好了，我知道後面要發生什麼了。等她出來，我還可以陪她去找她的東西。來不及也不要緊，回去挨一頓罵，明天讓爸爸開車帶我們來拿。

夢裡我連坐車的時候誰坐前面都想好了。

然後有人吹哨子。我走了。

三點多醒過來的，外面在下雨。我去倒了杯水，回來把檯燈開啟，想趁還記得寫下來。打到一半去上了個廁所，回來就忘了她有沒有叫我的名字。

我以前總覺得，要是能再來一次就好了。只要再來一次。

剛才坐在床上想了很久。

我為什麼在夢裡也不開。`],
['2012-02-02 22:14',"別問了",`以後這種聚會誰叫我我也不去了。

去之前說好就是吃飯，大家難得回來一趟。菜還沒上齊，有人說起以前班裡一共多少個人，數來數去差一個。坐我斜對面的那個就問，小滿後來有訊息了嗎？

他問的是班長。我知道他問的是班長。

可那桌人怎麼一下子都不說話了？連旁邊那桌也有人回頭看。我坐了幾分鐘，說家裡有事，去櫃檯把自己那份錢放下就出來了。外套忘了拿，還是人家追出來給我的。

回來路上越想越生氣。你們誰沒欺負過人？以前把許願的書包掛到窗戶外面的那幾個，今天不也在那裡說說笑笑。

再過十一天我才滿九歲。你們現在倒是一個個什麼都懂了。

剛才班長髮簡訊給我，說收了兩份飯錢，叫我明天去他那裡拿。我打了好幾行字，想問他到底是誰提議要數人的。翻回去看了看，他從頭到尾只跟我說了飯錢的事。

我知道這話說出來難聽。反正這裡也沒幾個人看。

有人要結婚了，有人換了工作，還有人說過了年就出國。剛才吃飯的時候我也有事情想講，輪到我就剩下那一句了。

憑什麼我的人生就要停在九歲那年。`],
['2014-09-03 23:16',"回去",`媽把拆遷那張紙上的字一個一個念給我聽。唸了兩遍，我說聽清楚了，過幾天就回去。

問她店裡還有些什麼。她說還能有什麼，你爸那些東西唄。

找了個在縣裡開工作室的周師傅。電話裡聽著挺年輕。他問我底片還在不在，說有人搬過幾次家，照片早沒了，有底片還能再洗一張。我說只要家裡同意，他願意留就都拿去。

有一回放學去店裡等爸爸吃飯，碰上一個阿姨來取照片。她付了錢不走，把紙袋裡的照片抽出來看一遍，裝進去，過一會兒又抽出來。爸爸在櫃檯後面也不催她。

不知道我怎麼還記得這個。

媽說鑰匙在縫紉機抽屜裡，長的開卷閘門，短的開後面那間。她怕我記錯，又在電話裡說了一遍。

我問她短的那把還套著一圈紅皮筋嗎。她說早就爛掉了。過了一會兒又說，你要是怕弄混，我明天去給你找一根。

車票已經買好了。明天還得請半天假去交房租。

該回去了。有些門，關了十五年也得開。`]
];
const whispers=[
['2014-05-21',"樓下那家照相的招牌換了，晚上紅的藍的輪流閃。房東今天來量窗戶，說星期天給我換塊厚一點的窗簾。"],
['2013-12-30',"把通訊錄從舊手機抄過來了。抄了半天，有好幾個號碼都不知道現在是誰在用，還是沒捨得扔那張紙。"],
['2013-09-23',"下午在公交車上看見一個很像以前同學的人。她坐在我前面兩排，一直看著窗外。等她下車回了一下頭，才發現認錯了。"],
['2013-06-27',"調班表貼出來了，下個月能替的夜班我都填了。小方問我是不是要攢錢買什麼東西。"],
['2013-02-09',"外面放炮，電視機的聲音開到三十幾都聽不見。剛才給家裡打了個電話，媽說爸今天自己拿著勺子吃完了半碗飯。"],
['2012-11-04',"有人把聚會的照片傳上來了。能不能別再一個一個圈名字了，手機響了一下午。"],
['2012-08-05',"終於能把檯曆翻過去了。上個月忘記交電費，趁今天休息，連水費也一起去交了。"],
['2012-03-16',"公交站挪到了馬路對面。早上站在原來的地方等了十幾分鍾，居然還有兩個人排在我後頭。"],
['2011-12-18',"媽說爸現在能認出人了，叫他名字會抬頭。她把電話放到他耳朵旁邊，讓我跟他說兩句。"],
['2011-06-23',"陽臺上的衣服曬了三天還是溼的。隔壁屋在打牌，以前覺得這種聲音很煩，現在倒是覺得有人說話也挺好的。"],
['2011-04-17',"出差住的招待所，樓下就是個修車鋪。每次換個地方住，頭一天晚上倒睡得特別好。"],
['2010-12-24',"今天走到商場門口看見這麼多人，想想算了，繞到後面的小店買了袋麵包回來。"],
['2010-06-29',"又下雨了。陽臺上有隻空桶，滴答滴答響了半天，剛才起來把它翻了個身。"],
['2010-03-06',"六十塊買了個二手的MP3。說是充滿了能聽八個小時，回來聽了兩小時就沒電了。算了，反正也只在睡不著的時候聽聽。"],
['2009-11-12',"把前幾天寫的那篇刪了。已經看過的就當沒看過吧，不用打電話來問我。"],
['2009-10-13',"樓下的麵館關門了。門上貼了新地址，照著找過去要走二十分鐘，以後一早起來吃什麼呢。"],
['2008-12-05',"天氣冷了，店門口那隻貓又鑽到卷閘門下面去了。今天特意留了點縫，媽回來又給關嚴了。"],
['2008-06-22',"同學錄最後幾頁沒填完，明天帶去。要貼大頭貼的自己帶，我沒有。"]
];
const handles="小石頭 阿南 小魚兒 許願 木槿 花開半夏 晴天 追風 Siu 毛毛 熊仔 小布丁 海的那邊 餘冬 夢醒時分 等待 小敏 班長 Cerradura 流浪的雲 王晨 阿飛 橘子汽水 星星 葉子 小北 蝸牛 五月雨 小周 低空飛行 一個人走 清風 小馬哥 藍海 小路 豆豆".split(' ');
const chats=[
['2002-11-16',["18:41　班長　先把名字報一下，不然誰也認不出來。","18:43　小魚兒　我坐第二排靠窗，猜猜看。","19:03　阿南　有人還留著五年級的通訊錄嗎？","19:32:17　系統訊息　群成員「曉芸」已將暱稱修改為「Cerradura」。","19:36　小敏　我的那本借出去了。","19:39　班長　有的明天帶到學校來。"]],
['2005-06-18',["16:32　小敏　誰有小學畢業照？我搬家搬丟了。","16:41　Siu　我有，可惜我家沒掃描器。","17:04　小魚兒　拿到我爸單位可以掃。","17:06　小敏　好啊，等放假。"]],
['2008-06-24',["20:15　班長　同學錄都拿到沒？還有幾頁散的。","20:17　小路　我收了一疊，放學時忘給你們了。","20:23　Siu　幫我也留一張。","20:31　小路　嗯，明天一起帶過去。"]],
['2012-01-26',["10:47　班長　初十六點，老地方二樓，來的人說一聲。","11:02　阿南　算我一個。","11:30　小敏　曉芸今年回來嗎？","12:05　班長　她說盡量。"]],
['2014-09-18',["17:32　小魚兒　紅星照相館要拆了，你們知道嗎？","18:06　Siu　有人把老照片掃出來了，叫青溪舊影。","18:18　小敏　我去找找我爸媽的。","19:40　許願　能把網址給我一下嗎？"]]
];
const photosDoor=["2008.06　放學以後","2010.06　末班車","2011.06　晾不幹　·　福建省南平市","2014.09　樓道"];
const results=[
["全部告訴她","許願　｜　次日 08:17",`我把你轉來的那幾篇都看了。昨晚看了一遍，今天早上又看了一遍。

以前我常想她大概早就忘了。說不定已經結婚，有了自己的孩子，星期天帶小孩出去玩，回家路上買點菜。有時候想到這些，我會很生氣。媽媽還在外面一個車站一個車站地貼尋人啟事，她怎麼就能過上這樣的日子呢。

看到她寫聚會那一段，我還是很生氣。只是後來又翻回去看了那個夢。

我也做過差不多的夢。在我的夢裡，聽見哨聲以後，我沒走。

現在知道了這些，我卻不知道自己應該是什麼心情。

原來她也一直沒走出來。`,0],
["只說大概","許願　｜　22:51",`她還記得小滿。

是嗎。

知道了，謝謝你。`,1],
["什麼都不說","周啟明　｜　23:06",`……

也好。

有些話，大概還是應該由她自己來說。`,3]
];
function drawing(){
return `<svg class="sketch" viewBox="0 0 500 314" role="img" aria-label="曉芸畫的生日蛋糕，蠟燭排成一行"><defs><filter id="grain"><feTurbulence baseFrequency=".48" numOctaves="3" seed="11" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/></filter></defs><rect width="500" height="314" fill="#e4d4ae"/><g filter="url(#grain)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M12 276L481 267M21 282L425 277" stroke="#728562"/><circle cx="430" cy="48" r="25" stroke="#be693d" fill="#eac16d"/><path d="M38 129Q13 39 88 44T136 131L120 90H51Z" stroke="#554339" fill="#584439"/><circle cx="86" cy="98" r="41" fill="#efd1a4" stroke="#955634"/><path d="M45 87L66 54 84 75 93 54 126 83M68 95v5M103 96v5" stroke="#54412e"/><path d="M72 113Q86 128 99 113" stroke="#bd5948"/><path d="M76 141L44 222 135 225 99 141Z" fill="#b76b60" stroke="#984c4a"/><path d="M76 150L21 176M100 150L151 122M70 225L67 270H50M107 226L110 268H124" stroke="#936251"/><path d="M164 182L462 180 458 257 166 255Z" fill="#df9980" stroke="#a25946"/><path d="M165 205Q196 235 218 207T265 208T317 206T368 205T415 208T459 205" stroke="#fff0cc" stroke-width="9"/>${Array.from({length:8},(_,i)=>`<g transform="translate(${184+i*36} 179) rotate(${i%3*4-4})"><path d="M-6 0L-7 -44 6 -45 6 0Z" fill="${['#7796a3','#cc785d','#94a56d'][i%3]}" stroke="#76624a"/><path d="M0 -50Q-15 -56 1 -77Q15 -56 0 -50Z" fill="#e7ad38" stroke="#be622e"/></g>`).join('')}</g></svg>`
}
function newDoor(){return {level:0,read:[],tries:0,notes:'',place:'',digits:'',birth:'',last:'letter'}}
function doorState(){return S.door??=newDoor()}
const dBtn=(id,t,c='link')=>btn('door',id,t,c);
const picture=i=>'<span class="dphoto" role="img" aria-label="'+photosDoor[i]+'" style="background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%"></span>';
const paragraphs=t=>t.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('');
const completeDoor=d=>['log0','log1','log2','log3','restore','trace'].every(k=>d.read.includes(k));
let doorError='';
function doorView(){
 if(!S.ending)return navLink('home',"返回調查");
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
 const group=[['letter',"站內信"],['chat4',"同學群"],['book',"同學錄"],['face',"舊照片"],['board',"推理板"],['memo',"線索筆記"]];
 const tabs=[['space',"主頁"],['feed',"說說"],['logs',"日誌"],['album',"相簿"],['wall',"留言板"],['visits',"訪客記錄"]];
 const space=d.level===3&&!group.some(x=>x[0]===k)&&!k.startsWith('chat')&&!k.startsWith('user')&&k!=='reverse'&&k!=='end';
 const inbox=()=>box("青溪舊影　/　站內信　　2014.12.28",`<small>發件人　周啟明　　　主題　她後來怎麼樣了？</small>
 <p>好久不見。小滿已經安葬了。昨天許願來取最後一份照片，臨走的時候說了句話。</p><blockquote>“不知道這麼些年顧曉芸是怎麼過的，怎麼想的。”</blockquote>
 <p>我沒好意思拿這話直接去問曉芸。上次交接老店的東西，她留給我一塊舊硬碟，裡頭有同學們當年互相備份的空間和聊天記錄。她同意我們幫忙整理，只說家裡的私事別發到網上。</p>
 <p>備份都是按號碼分的，通訊錄又只剩下前四位。許願從她當初看到本站訊息的同學群裡找來幾頁舊記錄，還借了我一本同學錄。你幫我認一認，哪份是曉芸的？</p>
 <p>另外，清點紅星照相館的舊相片時，我翻到一張顧師傅拍的畫，正反面都掃了。這個你可能用得上。</p>
 <hr>附件　${dBtn('chat4',"群記錄摘頁")}　${dBtn('book',"同學錄")}　${dBtn('face',"照片掃描件")}<p class="dnote">先認出顧曉芸用過的暱稱，查到號碼，再到推理板核對。</p>`);
 if(k==='letter')html=inbox();
 if(k==='face'||k==='reverse')html=box("紅星照相館　·　家庭留影 / "+(k==='face'?"正面":"背面"),(k==='face'?drawing():"<div class=\"postcard\">1998. 7. 27<br>曉芸畫的生日蛋糕<br>爸爸攝</div>")+'<center>'+dBtn(k==='face'?'reverse':'face',"↻ 翻到"+(k==='face'?"背面":"正面"),'')+'</center>');
 if(k==='book')html=box("同學錄　/　顧曉芸",`<div class="postcard">姓 名　顧曉芸<br>家裡電話　××× 9030<br>最喜歡的季節　冬天<br><br>選號碼有什麼習慣？<br>喜歡把自己的生日放在最後，<br>這樣比較容易記住。</div>`);
 if(k.startsWith('chat')){
 html=chatPage(i,menu)}
 if(k.startsWith('user')){
 const j=Number(k.slice(4));html=box("個人資料　/　"+handles[j],"<p>暱稱　"+handles[j]+"</p><p>QQ 號碼　<b>"+(j===18?'4865':String(1382+j*179))+"****</b></p><p>所在群　紅星小學同學群</p><small>紙質通訊錄僅保留號碼前四位。</small><p>"+dBtn(d.source||'chat4',"返回群成員")+'　'+dBtn('board',"去推理板")+'</p>')}
 if(k==='memo')html=box("我的線索筆記","<small>只儲存在本機，重玩本篇時清空。</small><textarea id=\"doorNotes\" maxlength=\"4000\" placeholder=\"在這裡記下日期、名字或你的推測……\">"+esc(d.notes)+'</textarea>');
 if(k==='board'){
 const asks=[["認領備份","輸入顧曉芸的完整 QQ 號（8 位）",'digits'],["舊檔案驗證","她曾用出生年月日給備份做標記。請還原八位日期（年月日）。",'birth'],["備用問題","我最害怕的地方是？",'place']];
 const hints=["翻到最早一頁群記錄，對照成員資料和同學錄。尾號按兩位月、兩位日填寫。","數一數畫裡的蠟燭，用相片背面的年份減去蠟燭數，月份和日期各佔兩位。","想想那年集合哨響起時，她站在哪扇門外。"];
 if(d.level===3)html=box("已找到備份　·　Cerradura",dBtn('space',"開啟空間副本"));
 else{let [title,q,f]=asks[d.level];html=box("推理板　/　"+title,(d.level?"<p>已匹配　Cerradura　4865****</p>":'')+(d.level===2?"<p class=\"dnote\">舊日期標記相符。她後來改過口令，這份副本還留著一道備用問題。</p>":'')+'<form id="doorForm"><label>'+q+'<br><input name="reply" maxlength="32" autocomplete="off" required value="'+esc(d[f])+"\"></label> <button>核對</button></form><p class=\"errorText\">"+esc(doorError)+'</p>'+(d.tries>=3?"<blockquote>站內信 · 周啟明<br>"+hints[d.level]+'</blockquote>':'')+"<small>號碼為虛構劇情道具，與現實帳號無關。請勿在遊戲外搜尋或聯絡。</small>")}
 }
 const logs=()=>writers.map(([time,title],j)=>'<p class="logrow">'+dBtn('log'+j,'《'+title+'》'+read('log'+j))+' <small>'+time+(j===1?"　僅自己可見":'')+'</small></p>').join('');
 if(k==='space')html=box("周啟明　·　新訊息","找到了？我還沒看過裡面的東西。<p>許願說，她以前給曉芸留過言，也不知道曉芸看見沒有。你要是翻到那一頁，幫她留意一下。看完了給我回個話。</p>")+'<div class="split">'+box("日誌",logs())+box("最近的照片",picture(3)+dBtn('album',"檢視全部照片 »"))+'</div>'+box("最近的說說",whispers.slice(0,2).map(([t,s])=>'<p>'+s+'</p><small>'+t+'</small>').join(''));
 if(k==='logs')html=box("日誌（4）",logs());
 if(/^log\d$/.test(k)){let [t,title,body]=writers[i];html=box(title,'<small>'+t+(i===1?"　僅自己可見　·　個人備份":"　評論已關閉")+'</small><article>'+paragraphs(body)+'</article>'+dBtn('logs',"返回日誌列表")+'　'+(i<3?dBtn('log'+(i+1),"下一篇 »"):'')).replace('<article>','<article class="dtext">')}
 if(k==='feed')html=box("說說（18）",whispers.map(([t,s])=>'<div class="tweet"><small>Cerradura　　'+t+'</small><p>'+s+'</p></div>').join(''));
 if(k==='album')html=box("預設相簿　/　4 張",'<div class="split">'+photosDoor.map((s,j)=>'<div>'+dBtn('pic'+j,picture(j)+s,'thumbnail')+'</div>').join('')+'</div>');
 if(k.startsWith('pic'))html=box(photosDoor[i],picture(i)+dBtn('album',"« 返回相簿"));
 if(k==='wall'||k==='restore')html=box("留言板　/　按時間倒序","<p>小敏　2013-02-10<br>新年好呀，替我向陳老師問好。</p><hr><p>班長　2012-02-03<br>外套拿到了吧？昨天忘了跟你說，錢我給墊過了。</p><hr><p>Siu　2011-04-01<br>換號了，簡訊發你了哈。</p><hr>"+(k==='restore'?"<blockquote>許願　2010-07-16 00:23<p>曉芸，你還記得小滿嗎？</p><small>回覆 0　·　當日 23:51 刪除　/　僅在副本中還原</small></blockquote>":"<p>此條留言已刪除　"+dBtn('restore',"回收站 · 還原副本"+read('restore'))+'</p>')+"<hr><p>小布丁　2009-09-09<br>新地址發給我一下，我把你的書寄過去。</p>");
 if(k==='visits'){
 let rows=[];for(let y=2014;y>=2009;y--){let j=y-2009;rows.push([y+'-10-02 15:22',handles[j+6]],[y+'-07-16 00:'+['17','11','04','41','36','09'][j],["紙鶴","紙鶴","南風","南風","南風","願"][j],true],[y+'-0'+(j+1)+'-12 18:0'+j,handles[30-j]])}
 html=box("訪客記錄　/　歷年留存","<small>選擇暱稱檢視訪客資料。</small>"+rows.map(([t,h,b])=>'<div class="logrow"><small>'+t+'</small>　'+dBtn(b?'trace':'user'+handles.indexOf(h),h)+'</div>').join(''))}
 if(k==='trace')html=box("訪客資料","<p>同學錄備註　許願</p><p>歷史暱稱　紙鶴　/　南風　/　願</p><p>到訪次數　6</p>"+dBtn('visits',"« 返回訪客記錄"));
 if(k==='choice')html=box("站內信　/　周啟明","<p>查到了嗎？許願在等我回話。</p><p>我不知道她想聽到什麼。你讀過那些東西了，你來決定吧。</p>"+["把四篇日誌都告訴許願，包括那場夢。","只說她在外地生活，也一直記得小滿。","不轉述她留下的私人記錄。"].map((s,j)=>'<p>'+btn('decide',j,s,'decision')+'</p>').join(''));
 if(k==='end'){let [title,from,msg,p]=results[d.finish];html=box(from,'<div class="finalmsg">'+paragraphs(msg)+picture(p)+"</div><center>《門外》　完<p>"+navLink('ending',"返回主線")+'　'+btn('again','',"重玩後續篇",'link')+'</p></center>')}
 const ready=completeDoor(d);
 const dock="<div class=\"caseBar\"><b>青溪舊影　/　門外</b>"+menu(group)+(d.level===3&&!space?'　'+dBtn('space',"進入空間 »"):'')+navLink('ending',"返回主線")+'</div>';
 if(space)return zoneView(k,html,d,dock,menu(tabs),ready);
 return '<main class="outside"><div class="dframe">'+dock+html+"<footer>青溪舊影　·　個人檔案副本　｜　僅供離線閱讀</footer></div></main>"
}
function doorClick(a,id){
 if(!S.ending)return;
 let d=doorState();doorError='';
 if(a==='again'&&confirm("只清空《門外》的進度和筆記，保留主線通關記錄？")){S.door=newDoor();go('door','letter')}
 if(a==='door'){if(activeDoc.startsWith('chat')&&id.startsWith('user'))d.source=activeDoc;go('door',id)}
 if(a==='decide'&&completeDoor(d)&&results[id]){d.finish=Number(id);go('door','end')}
}
function doorSubmit(fd){
 let d=doorState(),v=String(fd.get('reply')||'').trim(),l=d.level;
 if(!S.ending||l>2)return;
 d[['digits','birth','place'][l]]=v;
 if([v==='48650727',v==='19900727',/^(石橋村的?)?(廢棄的?)?(老|舊)?(電影[院館館]|影院|放映廳|地下室|地下儲藏室|地下儲物間|地下室的門|儲藏室|儲物室|地窖|地下庫房|地下間)(的?(地下室|地下儲藏室|儲藏室|地窖|後臺|門口))?$/.test(v.replace(/\s/g,''))][l]){
 d.level++;d.tries=0;doorError='';go('door',d.level===3?'space':'board')
 }else{d.tries++;doorError="沒能核對上。再看看手頭的資料。";save();render()}
}

function chatPage(i,menu){
 const [day,msg]=chats[i];
 const people=handles.map((h,j)=>{
 const no=(j===18?'4865':String(1382+j*179))+'****';
 return `<button type="button" class="buddy" aria-label="${h}，${no}" style="--h:${j*71%360}"><i></i><span>${h}</span><em>${no}</em></button>`
 }).join('');
 const lines=msg.map(t=>{
 const [time,name,...body]=t.split('　');
 return name==="系統訊息"?`<div class="systemLine">※ 系統訊息　${time}<br>${body.join('　')}</div>`:`<div class="icqLine"><b>${name}　${time}</b><div>${body.join('　')}</div></div>`
 }).join('');
 return `<section class="icq"><div class="icqTitle"><i>✿</i> 紅星小學同學群　·　OICQ聊天記錄摘頁 ${dBtn('letter','×','icqClose')}</div>
 <div class="icqTools">訊息記錄　│　${menu(chats.map(([date],j)=>['chat'+j,date.slice(0,4)+" 年"]))}</div>
 <div class="icqGrid"><div class="icqLeft"><div class="icqPaper"><center>────　${day}　────</center>${lines}</div>
 <div class="icqFormat"><b>Ａ</b>　<i> I </i>　<u> U </u> │ <span>☻</span>　✉　│　歷史訊息</div><div class="icqInput">聊天記錄備份（只讀）<br>系統訊息由備份中的暱稱變更記錄生成。</div></div>
 <div class="icqRight"><b>群成員 (36)</b><div>${people}</div></div></div>
 <div class="icqFoot"><small>懸停或輕觸暱稱檢視號碼前四位</small>${dBtn('board',"推理板 (B)",'icqBtn')} ${dBtn('letter',"關閉 (C)",'icqBtn')}</div></section>`
}
function zoneView(k,html,d,dock,tabs,ready){
 const module=(label,body)=>`<section class="zmodule"><h4>◆　${label}</h4><div>${body}</div></section>`;
 const side=module("個人檔",`<div class="zportrait"></div><b>Cerradura</b><br><small>女　｜　故鄉　浙江 青溪</small><hr>個人說明<br>有話請留言。`)+
 module("相簿",dBtn('album',picture(1)+"預設相簿 (4)",'thumbnail'))+
 module("最近訪客",`<div class="zpeople">${["毛毛","願","小北"].map((n,j)=>dBtn(['user9','trace','user25'][j],'<i></i>'+n,'link')).join('')}</div>${dBtn('visits',"更多訪客 »")}`)+
 module("空間統計","日誌　4　　說說　18<br>相簿　1　　照片　4");
 const reply=ready&&k!=='choice'?dBtn('choice',"✉　周啟明正在等你回覆　»",'mailNow'):'';
 const status=ready?'':"<div class=\"zprogress\">整理進度　日誌 "+d.read.filter(x=>x.startsWith('log')).length+" / 4　·　舊留言 "+(d.read.includes('restore')?'✓':'○')+"　·　訪客身份 "+(d.read.includes('trace')?'✓':'○')+'</div>';
 return `<main class="outside zone"><div class="dframe">${dock}<div class="ztop"><b>★ Qzone</b>　 我的空間　│　好友空間　<small>個人空間備份　·　只讀</small></div>
 <div class="zsky"><strong>Cerradura</strong><div>有些話，留在這裡。</div><small>個人主頁　/　4865****</small></div>
 <nav class="ztabs">${tabs}</nav>${reply}<div class="zbody"><aside>${side}</aside><div class="zmain">${html}${status}</div></div>
 ${reply}<footer>☆　Cerradura 的空間　·　最後更新於 2014 年 9 月 3 日　☆</footer></div></main>`
}
