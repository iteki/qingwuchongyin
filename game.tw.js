'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const key='qingxi_mystery_v2';
const fresh=()=>({started:false,stage:0,seen:[],noted:[],completed:[],compare:false,ending:false,noticeRead:[],visits:0});
let saved;
try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
let S={...fresh(),...(saved&&typeof saved==='object'?saved:{})}, page='start', activeDoc='', searchTerm='', filter='all', hintOpen=false, error='', zoom=1, brightness=100, overlay=0, lastOptions={}, endTimer=null;
const stages=[
 {name:"陌生的女孩",desc:"到留言板核對認領資訊，查明舊照片裡多了誰。"},
 {name:"十五年前的失蹤案",desc:"許願來信了。查一查她記憶中那個夏天的報紙。"},
 {name:"第一次集合哨",desc:"根據林美琴的手記，整理第一次哨響時全班十八人的位置，查明去電影院的三個人。"},
 {name:"鐵皮盒中的底片",desc:"先檢視並收藏返校照片，再去暗房找出活動膠捲，分別比對人物和背景。"},
 {name:"她在尋找誰",desc:"閱讀重新調查的結果，重新理解舊照片中女孩的行為。",hint:"讀許願的新信和調查進展附件，再看看登記為三人的家庭照。",need:['reopen','m4','p96'],question:"為什麼真相揭曉之後，女孩仍然留在這些照片中？",options:["她必須嚇走所有瀏覽者","她在等待母親和許願完成一個約定","她想徹底毀掉照相館"],correct:1,evidence:['m4','p96'],mail:'m4'},
 {name:"最後一張全家福",desc:"從影像檔案中找出能夠完成約定的照片。",hint:"找到林美琴、小時候的許願和舊照相館佈景。讓中央留出一個空位。",need:['mother','outing','backdrop'],mail:'m5'},
 {name:"歸檔",desc:"調查結束。"}
];
const photos=[
 {id:'p87',code:'A-0087',year:1987,title:"夫妻留影",sheet:'A',x:0,y:0,cat:"人像",stage:0,desc:"顧長林攝。紅星照相館室內佈景。照片主人已認領，但不記得當時有第三個人。",comment:"青溪老陳：這張是我爸媽結婚二十週年拍的。那時候他們說只有兩個人。你們能幫我看看嗎？"},
 {id:'p94',code:'A-0196',year:1994,title:"新婚紀念",sheet:'A',x:50,y:0,cat:"人像",stage:0,desc:"紅星照相館婚慶檔案。原始登記為兩人合照。",comment:"阿琴：新郎新娘我認識。左邊好像多了一個人，我家當年洗的那張搬家時碎了。我把碎片都掃描過來了，能幫忙拼回去嗎？"},
 {id:'p96',code:'A-0241',year:1996,title:"一家三口",sheet:'A',x:100,y:0,cat:"人像",stage:0,desc:"紅星照相館家庭攝影檔案。拍攝記錄：三人。女孩的目光並未看向鏡頭。",comment:"站長：登記簿確實只有三個人。"},
 {id:'village',code:'B-0314',year:1999,title:"石橋村 · 村口",sheet:'A',x:0,y:50,cat:"街巷",stage:0,desc:"1999年7月16日上午，搬遷前的石橋村。石橋村位於縣城上游河谷，不是縣城的一部分。"},
 {id:'cinema',code:'B-0316',year:1999,title:"石橋村 · 老電影院",sheet:'A',x:50,y:50,cat:"街巷",stage:0,desc:"活動當天上午拍攝。該建築後來因暴雨發生區域性坍塌。"},
 {id:'oldman',code:'A-0054',year:1992,title:"村口的腳踏車",sheet:'A',x:0,y:100,cat:"街巷",stage:0,desc:"九十年代初的青溪鄉間生活。已認領。"},
 {id:'street',code:'A-0120',year:1993,title:"縣城老街",sheet:'A',x:50,y:100,cat:"街巷",stage:0,desc:"縣城商業街舊貌。路邊有許多當年常見的腳踏車。"},
 {id:'backdrop',code:'C-0402',year:1999,title:"紅星照相館 · 山水佈景",sheet:'A',x:100,y:100,cat:"人像",stage:4,desc:"照相館樣片歸檔。木質長椅和繪製的山水背景，曾用於拍攝全家福。"},
 {id:'original',code:'B-0317',year:1999,title:"石橋村原始底片 · 第07格",sheet:'B',x:0,y:0,cat:"學校",stage:3,desc:"1999-07-16 上午。石橋村拍攝的人像。女孩手持紀念冊，裙襬向右飄起。"},
 {id:'gate',code:'B-0323',year:1999,title:"紅星小學校門 · 第23格",sheet:'B',x:100,y:0,cat:"學校",stage:3,desc:"1999-07-16 下午。空校門底片。畫面中沒有學生。"},
 {id:'outing',code:'B-0218',year:1998,title:"秋遊留影 · 小滿與許願",sheet:'B',x:0,y:100,cat:"學校",stage:1,desc:"1998年紅星小學秋遊。左：林小滿；右：許願。顧長林攝。許願提供的家庭相簿掃描件。"},
 {id:'mother',code:'C-0388',year:1999,title:"林美琴 · 個人留影",sheet:'B',x:100,y:100,cat:"人像",stage:4,desc:"1999年林美琴於紅星照相館拍攝的個人照片。由許願從遺物中找到。"},
 {id:'tin',code:'C-0501',year:2014,title:"暗房裡的鐵皮盒",sheet:'D',x:0,y:100,cat:"街巷",stage:3,desc:"周啟明清理照相館時拍攝。盒蓋手寫“請勿沖印”。盒內膠片已分卷編號。"},
 {id:'darkroom',code:'C-0502',year:2014,title:"紅星照相館 · 暗房遺址",sheet:'D',x:100,y:100,cat:"街巷",stage:3,desc:"停業十三年後，暗房裡的裝置已落滿灰塵。"},
 {id:'fake',code:'X-0001',year:1999,title:"林美琴儲存的返校照片",cat:"學校",stage:3,desc:"林美琴從顧長林處取得的照片。長期作為失蹤案的關鍵線索儲存。畫面顯示小滿站在校門梧桐樹旁。"}
];
const order=['p87','oldman','street','p94','cinema','village','p96'];
photos.sort((a,b)=>(order.indexOf(a.id)+1||99)-(order.indexOf(b.id)+1||99));
const attachments={m1:['missing','searchyears'],m2:['roster'],reply2:['statement'],m3:['case','boxlog'],m4:['reopen']};
const publicDoc=d=>!Object.values(attachments).flat().includes(d.id);
const docList=[
 {id:'notice',stage:0,date:'2014-09-12',category:"站務公告",title:"關於紅星照相館舊底片的數字化整理",keys:["紅星照相館","底片","周啟明",'2014'],body:["紅星照相館於2001年停止營業。因老城區即將拆遷，本站近日獲顧氏家屬同意，將其留存的部分老照片與底片進行數字化整理。","本站僅為地方公益影像檔案。歡迎青溪居民通過留言板認領照片、補充時間及人物資訊。對無法確認的影像，我們將暫標記為待認領。","舊底片受潮、褪色等問題較多。如果發現掃描錯誤，請將照片編號告知站長。"],sign:"站長 周啟明"},
 {id:'closure',stage:0,date:'2001-11-08',category:"地方舊聞",title:"紅星照相館停止營業",keys:["照相館","顧長林",'2001'],body:["位於縣城老街的紅星照相館於近日停止營業。該店已經營三十餘年，曾為本縣多所學校以及機關單位提供攝影服務。","店主因個人原因，不再接受攝影和沖印業務。尚未領取的照片請與顧家聯絡。"]},
 {id:'reservoir',stage:0,date:'2014-06-21',category:"地方舊聞",title:"青溪水庫秋冬季設施檢修公告",keys:["水庫","石橋村","檢修",'2014'],body:["因大壩及洩洪設施檢修需要，青溪水庫擬於當年秋冬季分階段降低水位。檢修期間禁止無關人員進入舊庫區。","石橋村等曾位於上游河谷的村落部分舊址可能重新露出水面。有關部門將對相關區域進行安全排查。"],sign:"青溪縣水庫管理部門"},
 {id:'migration',stage:0,date:'1996-09-03',category:"地方舊聞",title:"青溪水庫建設工程正式啟動",keys:["水庫","石橋村","搬遷",'1996'],body:["我縣啟動水庫建設工程。位於上游河谷的石橋村等村莊納入搬遷規劃。預計大壩於2000年前後完成建設。","有關部門將分批落實村民搬遷。"]},
 {id:'missing',stage:1,date:'1999-07-18',category:"尋人檔案",title:"尋人啟事：林小滿",keys:["林小滿","小滿","失蹤","尋人","林美琴",'1999'],body:["林小滿，女，9歲，紅星小學學生。1999年7月16日參加學校暑期社會實踐活動後失去聯絡。失蹤時身穿淺黃色連衣裙、白色涼鞋，隨身攜帶一個小布包。","請知曉情況的群眾及時聯絡當地公安機關。其母林美琴盼女早日回家。"],sign:"林美琴 · 尋人啟事留存件"},
 {id:'searchyears',stage:1,date:'2013-11-08',category:"尋人檔案",title:"十四年尋找記錄 · 林美琴遺物",keys:["林美琴","尋人啟事","失蹤","尋找",'2013'],body:["林美琴在女兒失蹤後離開需要輪班的工作，以修改衣物和零工維持生活。自1999年以來，她曾多次前往周邊縣市與外省尋找疑似失蹤女童。","家裡的相框中一直儲存著顧長林提供的所謂返校照片。林美琴把它視為女兒尚在人世的最後希望。2013年，林美琴因病去世，直至最後也未能知道女兒的下落。"],sign:"許願整理的家庭遺物"},
 {id:'roster',stage:2,date:'1999-07-17',category:"活動記錄",title:"林美琴手記 · 其他學生目擊及活動情況整理",keys:["石橋村"],body:["學校點名冊上共十八個孩子，坐原車回來的只有十七個。陳老師留在村裡找人。", "七月十七日，學校問了孩子們昨天下午在哪裡玩。下面是我記下來的幾段，去電影院的孩子另記。", 
 "徐勇｜我跟趙強、馬平在曬穀場比誰跳得遠。趙強拿竹竿量，說我踩線了。後來張峰也跑來了。",
 "黃婷｜我跟周蕾、李佳在河邊撿石子。張峰和陳濤比打水漂，張峰輸了，揣著我撿的兩顆白石子就跑了。",
 "羅潔｜我和高敏在老祠堂拓門上的花紋，方琴也來幫著按紙。王寧蹲在臺階上，拿葉濤的鉛筆畫烏龜。",
 "孫旭｜我跟吳曉明去雜貨鋪買汽水，門上掛著鎖。我倆就坐在門檻上等。第一聲哨響了，老闆也沒回來。",
 "張峰｜我到曬穀場時，趙強扛著竹竿說要去找孫旭。馬平追出去討竹竿了。我就跟徐勇畫了個棋盤，白石子正好當棋子。",
 "高敏｜河邊一陣叫好，方琴丟下紙就跑了。幸好葉濤來替她按住。哨子一響，我和羅潔、葉濤才把紙揭下來。",
 "李佳｜方琴跑到河邊，非說陳濤剛才只打了三個漂。第一聲哨響的時候，陳濤又扔了一塊，我和黃婷、周蕾、方琴都看見了，就一下！",
 "葉濤｜王寧還我鉛筆的時候，問我張峰上哪兒去了。我說曬穀場那頭有人喊他下棋。王寧連烏龜的尾巴都沒畫就走了。",
 "吳曉明｜孫旭靠著趙強睡著了。第一聲哨把他嚇得一抖，腦袋磕在雜貨鋪的門板上。馬平正從趙強手裡抽竹竿呢，笑得一屁股坐在門檻上。",
 "王寧｜張峰還欠我兩顆白棋子呢。我蹲在曬穀場幫他想了半天，剛要落子，第一聲哨就響了。徐勇一抹，把棋盤全擦了。"
 ],sign:"林美琴手記 · 許願謄錄"},
 {id:'statement',stage:2,date:'1999-07-17',category:"調查記錄",title:"電影院裡的三個孩子 · 許願整理的詢問摘要",keys:["顧曉芸","許願","電影院","地下室","小滿","詢問","證詞"],body:["帶隊的陳秀蘭老師是顧曉芸的母親。那天隨行拍照的顧長林是陳老師的丈夫，也是曉芸的父親。下午五點十分，顧長林給坐車返校的十七名學生拍了合影。","許願回憶：以前我怕沒人理我，曉芸叫我做什麼我都答應。後來我和小滿走得近了，有時不肯聽她的，她就藏小滿的文具。上回我送給小滿的生日禮物也被她弄壞了。","那天下午是曉芸提議去老電影院的。我們在舞臺後面吵了起來。曉芸說我現在什麼都聽小滿的。小滿回了一句：“她自己想跟誰玩就跟誰玩。”曉芸一把搶過她的小布包，扔到了樓梯下面。","佈景板後有扇木門，門裡是一段很陡的樓梯，下面是以前堆膠片和雜物的地下儲藏室。布包裡有我們的秋遊合照。小滿下去撿，曉芸把木門一關，插上了外面的鐵栓。","我去拉門栓，她把我推開，說要告訴陳老師我偷了她的髮卡。陳老師是她媽媽。集合哨響了，她說：“你先去，我走之前會開。”我回頭的時候，還聽得見小滿在拍門。","我在村口告訴陳老師，小滿還在舞臺後面。我沒說出地下室三個字。我以為她馬上就能出來。","顧曉芸當年向大人說：我開了門，親眼看見她走出電影院。她說還要找布包。","陳秀蘭當年稱：我後來在電影院附近找到小滿。丈夫開車把我們接回縣城。","記錄中沒有獨立目擊者能夠確認林小滿曾在當晚回到縣城。"],sign:"許願據本人回憶與當年資料整理，非公開警方原件"},
 {id:'storm',stage:2,date:'1999-07-19',category:"青溪日報",title:"我縣山區遭遇持續暴雨",keys:["石橋村","暴雨","滑坡","電影院","坍塌",'1999'],body:["本報訊　受近日持續強降雨影響，我縣多個山區村落髮生山體滑坡及房屋受損情況。石橋村原電影院後部發生區域性坍塌，相關部門已對危險建築設定警示標誌。","目前，受災區域的道路搶修及安全排查工作正在進行中。"],photo:'rain',sign:"《青溪日報》1999年7月19日"},
 {id:'boxlog',stage:3,date:'2014-09-24',category:"整理日誌",title:"暗房發現的鐵皮餅乾盒",keys:["請勿沖印","鐵皮盒","顧長林","底片","暗房"],photo:'tin',body:["整理暗房時在堆積的物品中發現一隻鐵皮餅乾盒，蓋上寫著“請勿沖印”。盒內有幾十卷已經顯影的舊底片，其中包含居民所報告的異常照片。紙套只標了三位流水號。","顧長林家屬曾提及，他後期害怕獨自進暗房，並在2001年徹底停止營業。他本人現在因腦卒中難以表達。","奇怪的是，直接觀察底片時看不到女孩；重新呈現影像時，女孩卻出現。嘗試掃描其他相館的底片，沒有這種現象。"],sign:"周啟明 · 工作日誌"},
 {id:'case',stage:3,date:'1999-07-28',category:"調查記錄",title:"失蹤案補充線索 · 返校照片",keys:["底片","顧長林","返校","照片","失蹤","翻拍"],body:["顧長林提供一張小滿站在紅星小學校門口的照片，稱原始底片已經損毀，現有底片系照片翻拍。","學校方面證實校門上的歡迎橫幅於7月16日下午懸掛。照片真實性當時未能確認。該證物成為小滿可能已經返回縣城的重要線索。"],photo:'fake',sign:"失蹤資料留存摘要"},
 {id:'reopen',stage:4,date:'2014-10-09',category:"調查進展",title:"林小滿失蹤案 · 重新調查進展",keys:["林小滿","陳秀蘭","顧曉芸","顧長林","真相","重新調查"],body:["原始底片經專業鑑定，確認當年所謂返校照片為人工合成。公安機關非常重視這個案件, 經過反覆調查, 顧曉芸承認並未開啟地下室木門。作為班主任的母親陳秀蘭隨後交代，當天暴雨來臨後，小滿被困在廢棄電影院的地下儲藏室，可能因意外跌落受傷，最終在積水中死亡。發現孩子後，她沒有如實報警，而是與丈夫共同隱瞞了這個訊息。他們為了保護自己的女兒，也為了逃避失職責任，謊稱小滿已被送回縣城。","案件已經重新調查。1999年暴雨導致電影院區域性坍塌，當年部分地下區域未能徹底勘查。警方將結合水庫檢修與舊址情況，在安全條件具備後搜尋。"],sign:"許願與周啟明整理 · 2014年10月"},
 {id:'recovery',stage:6,date:'2014-12-22',category:"地方舊聞",title:"石橋村舊址調查取得進展",keys:["石橋村","林小滿","遺骸","水庫"],body:["水庫檢修期間，石橋村部分舊址重新露出水面。經專業搜尋和綜合法醫檢驗，調查人員確認遺址發現的兒童遺骸身份為林小滿。","林小滿的遺骸隨後安葬於母親林美琴墓旁。"],sign:"青溪縣地方檔案"}
];
const mails=[
 {id:'m0',stage:0,from:"周啟明（站長）",subject:"請幫忙看看編號 A-0087",date:'2014-09-17 21:08',body:"您好，我是周啟明，在青溪縣城開攝影工作室。《青溪舊影》是我這個月剛搭起來的，謝謝您來幫忙。\n老街要拆了。紅星照相館關門十三年，老闆顧長林中風後一直住在康復院。他女兒回來收拾店面，問我願不願意接手那批老器材。店裡還有幾十年攢下來的底片，連街對面早就拆掉的茶樓都拍進去了。我捨不得扔，徵得她同意，掃了一批放到網上，請老街坊來認。\n這兩天好幾戶人家說，合照裡多了個不認識的孩子。我對著燈看過底片，沒找著人。\n能麻煩您先看看 A-0087 嗎？認照片的幾位街坊都在留言板上說了自家照片裡有哪些人。請點進去核對一下，有些細節我怕自己記岔了。我去換臺機器試試。要是在別處也看到她，請把編號和年份記下來。"},
 {id:'lead',stage:1,from:"許願",subject:"十五年前的暑假",date:'2014-09-18 23:40',body:"你好。我叫許願，是剛才在留言板聯絡周師傅的人。\n我認識那個女孩。十五年前的夏天，我們還在紅星小學一起唸書。那年暑假，學校帶我們去看快要搬走的村子。後來，有人把一張尋人啟事貼遍了車站。\n我記得《青溪日報》也登過那份啟事，上面寫著她那天穿的衣服。十五年了，我怕自己記岔了。\n能不能請你去縣裡的報刊檔案館查一查？先別聽我說名字。你看看啟事上的穿著，跟照片裡那個女孩對得上嗎？要是對得上，把啟事上的名字私信發給我，好嗎？"},
 {id:'m1',stage:1,from:"許願",subject:"那個女孩，我認識",date:'2014-09-19 20:12',body:"你好，我是昨天在留言板上找站長的許願。周師傅說，是你幫他把幾張照片對上的。\n穿黃裙子的女孩叫林小滿。我們在紅星小學同班。1999年夏天她失蹤的時候才九歲。可你們那張夫妻照拍於1987年，那時我們倆都還沒出生。\n我小時候住在福利院。小滿常拉我去她家吃飯。她媽媽叫林美琴，後來小滿不見了，她還是每星期都來看我。幾年後她辦了收養手續，我也跟著小滿叫她媽媽。\n媽媽去年走了。我翻出她當年貼到車站的尋人啟事，上面有小滿那天的穿著。\n我還從家裡的相簿裡抽出一張合照。1998年秋遊，學校請顧師傅給我們拍的，洗了兩份，我和小滿一人留一張。今天我把我這張帶去周師傅的工作室，請他掃進影像檔案，方便你對照。他給的編號是 B-0218。右邊扎辮子的是我。你幫我看看，我有沒有認錯？\n媽媽一直留著小滿的房間，連她床頭的布娃娃都不讓挪，說她回來一推門就該知道這是自己的家。\n除了尋人啟事，我還附上了整理遺物時抄下來的尋找記錄。你看過就知道，媽媽這些年去過多少地方。裡面有些家裡的事，請留在信裡，別貼到留言板上。"},
 {id:'m2',stage:2,from:"許願",subject:"那天我們去了電影院",date:'2014-09-20 18:33',body:"那年石橋村要搬遷，學校帶我們去看老房子。帶隊的是陳秀蘭老師。\n那天我們班一早就匆匆出發了。大家平時都有幾個經常一起玩的小夥伴，所以到了村子裡，也都是三五成群地待在一起。\n那天下午，我們幾個離開了其他同學，去了村裡的老電影院。我走的時候，小滿還在舞臺後面那扇門裡。那個人答應過我會開門。\n後來陳老師說她找到了小滿。我就一直盼著，有人能告訴我，回來的路上跟小滿說過哪怕一句話。\n媽媽後來去學校核對過返程人數，還記下了事發第二天同學們口述的活動情況。我把那份記錄整理了一下，附在信裡了。\n那天下了很大的雨。縣報後來登過石橋村的訊息，你可以到地方舊聞裡找找。"},
 {id:'reply2',stage:2,from:"許願",subject:"那扇門",date:'2014-09-21 08:16',body:"是她。\n顧曉芸。\n十五年了，我還是記得她當時站在那扇門前的樣子。\n這次，我照著媽媽留下的筆記，把我親眼看到的、曉芸說過的，還有陳老師後來告訴大家的事情，整理了一遍。你看看吧。"},
 {id:'m3',stage:3,from:"周啟明（站長）",subject:"鐵皮盒中的底片",date:'2014-09-24 20:45',body:"看完許願寄來的詢問摘要，我才知道顧師傅那天也去了石橋村。許願送來一張照片，林美琴生前一直把它擺在客廳。\n請先開啟返校照片 X-0001，把它收入資料夾。仔細看看小滿的裙襬，還有她身後的校門和樹枝。再讀讀隨信的留存摘要，你就明白她母親為什麼一直相信小滿回過縣城了。\n我把接手紅星照相館那天拍的照片又翻了一遍。\n店堂後面有間沒窗的小屋，是顧師傅以前洗照片的暗房。搬放大機時，我在架子底下摸到一隻鐵皮餅乾盒，蓋上寫著“請勿沖印”。裡面的底片已經顯過影了。我當時想，掃一份存檔總沒關係吧，就把它們和別的底片一起編了號。\n今天按登記本倒查，街坊說多了孩子的那幾張，全出自這個盒子。我把開盒時的照片和這幾天換機器複查的結果放進了隨信的整理日誌。\n我把當初清理時隨手拍的現場影像整理成了索引。紙套上的日期早看不清了，只剩卷號。顧師傅一向記賬，或許你能從工作臺上找到線索。\n我已開放比對工具。找到有用的底片格後，把它們儲存下來。用返校照片作底圖，換上不同的疊片，分別核對人物和背景，看看它們究竟出自哪裡。"},
 {id:'m4',stage:4,from:"許願",subject:"我想起一個約定",date:'2014-10-10 00:16',body:"那天你做完比對，周師傅就陪我把底片和媽媽留下的照片送去了公安局。昨天辦案的人給我回了電話。我怕自己聽漏，掛了電話就記了下來，又請周師傅核對過。隨信附上這份調查進展，你也該知道結果。\n原來那天小滿根本沒回過縣城..\n媽媽找了十四年。每次出遠門前，她都要看一眼客廳裡那張照片。\n今晚我又打開了網站。小滿還在。我把那幾張合影翻來覆去地看，想弄明白她在看誰。你再看看那張《一家三口》好嗎？\n我忽然想起那年夏天，媽媽說等廠裡發了獎金，就帶我們去紅星照相館拍全家福。小滿連坐哪兒都分好了。她說讓我坐靠邊，挨著她，她坐中間。\n那本來會是我人生中的第一張全家福。"},
 {id:'m5',stage:5,from:"周啟明（站長）",subject:"未完成的照片",date:'2014-10-11 22:20',body:"許願今天帶來一張林美琴在紅星照相館拍的個人照。她說，能不能請我把十五年前沒拍成的全家福補上？\n我把這張個人照編為 C-0388。許願想用秋遊合影裡小時候的自己。至於背景，我從顧師傅的樣片裡找到了當年店裡那張長椅，後面畫著山水。\n我問她，小滿用哪一張？她說：“中間給她留著就好。”\n工作臺已經備好了。請你幫忙選好這三份素材，預覽後傳到站裡。"}
];
const guest=[
 ["青溪老陳",'2014-09-14 10:23',"謝謝站長，我找到父母年輕時候的照片了。儲存得還挺好。",'p87'],
 ["小城阿琴",'2014-09-15 16:02',"這個結婚照是我姨媽家的！就是左邊的孩子，我問過家裡人，都不認識。",'p94'],
 ["遊客_0917",'2014-09-17 21:46',"0087右邊那塊是不是洗壞了？我把螢幕調亮才看見一點輪廓。",'p87'],
 ["周啟明",'2014-09-17 22:10',"感謝反饋，登記為一家三口的那張也很奇怪，我留了燈箱下的底片和掃描件。",'p96'],
 ["青溪往事",'2014-09-17 23:48',"石橋村小時候去過。現在已經沉在水庫底下了。",'village'],
 ["許願",'2014-09-18 23:12',"站長您好，請問可以聯絡您嗎？有一張照片對我非常重要。",'']
];
const titles={guest:"照片認領留言板",compare:"底片疊加比對記錄",...Object.fromEntries(photos.map(p=>[p.id,p.code+' '+p.title])),...Object.fromEntries(docList.map(d=>[d.id,d.title])),...Object.fromEntries(mails.map(m=>[m.id,m.subject]))};
const navs=[['home',"網站首頁"],['gallery',"影像檔案"],['archives',"地方舊聞"],['guest',"留言板"],['mail',"站內信"],['investigate',"調查筆記"]];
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
 if(!p)return "<div class=\"shot no-photo\">影像未讀取</div>";
 if(p.id==='fake')return composite(extra);
 if(!S.ending&&['p87','p94','p96'].includes(p.id)){
 let base=p.id==='p87'?'sheetC':'sheetD',pos=p.id==='p87'?'0% 100%':p.id==='p94'?'0% 0%':'100% 0%';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot spirit '+base+' '+p.id+' '+extra+'" style="background-position:'+pos+'"><i class="apparition sheetA" style="background-position:'+p.x+'% 0%"></i></div>'
 }
 if(S.ending&&p.id==='p87')return "<div role=\"img\" aria-label=\"已恢復的夫妻合影\" class=\"shot sheetC "+extra+'" style="background-position:0% 100%"></div>';
 if(S.ending&&(p.id==='p94'||p.id==='p96'))return "<div role=\"img\" aria-label=\"恢復後的舊照片\" class=\"shot sheetD "+extra+'" style="background-position:'+(p.id==='p94'?'0%':'100%')+' 0%"></div>';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot sheet'+p.sheet+' '+extra+'" style="background-position:'+p.x+'% '+p.y+'%"></div>';
}
function composite(extra=''){return '<div class="composite '+extra+"\"><div class=\"shot sheetB\" style=\"background-position:100% 0%\"></div><span class=\"bannerText\">歡迎紅星小學暑期社會實踐隊返校</span><div class=\"shot sheetB personLayer\" style=\"background-position:0% 0%\"></div></div>"}
function panel(title,body,right=''){return '<section class="panel"><div class="bar">'+title+(right?'<span class="meta">'+right+'</span>':'')+'</div><div class="pad">'+body+'</div></section>'}
function btn(action,id,label,cls=''){return '<button class="'+cls+'" data-action="'+action+'" data-id="'+id+'">'+label+'</button>'}
function tile(p){return '<div class="tile"><button data-action="photo" data-id="'+p.id+'">'+shot(p)+'<span class="name">'+esc(p.year+"年 · "+p.title)+'</span></button><span class="meta">'+p.code+' '+(S.seen.includes(p.id)?"<span class=\"noted\">已閱</span>":'')+'</span></div>'}
function docRow(d){return '<li><span class="date">'+d.date+'</span>'+dLink(d.id,d.title)+' <span class="meta">['+d.category+']</span></li>'}
function renderStart(){
 const resume=S.started;
 $('#app').innerHTML='<main class="start"><div class="startFrame"><div class="startPhoto">'+shot(byId('p94'),'coverPic')+"<div class=\"startSeal\">紅星照相館 · 檔案影像 / 1994</div></div><div class=\"startText\"><div class=\"kicker\">網頁微靈異推理遊戲</div><h1>請勿沖印</h1><p>2014年，浙江青溪。一家已經關閉十三年的照相館即將被拆除。年輕攝影師將遺留下來的舊底片掃描上傳到地方公益網站《青溪舊影》。</p><p>然而，有居民發現，幾張相隔多年的老照片裡，似乎站著同一個陌生女孩。</p><p class=\"tagline\">你是一名協助站長整理檔案的匿名訪客。請瀏覽照片與留言，搜尋舊聞，核對線索，並在調查筆記中提交推理。你的進度將儲存在本機瀏覽器。</p>"+btn('start','',resume?"繼續調查":"進入青溪舊影")+(resume?btn('restart','',"重新開始",'alt'):'')+"<div class=\"fine\">原創虛構故事 · 含兒童失蹤、死亡及輕微靈異主題 · 無突然驚嚇（Jump Scare）<br>建議使用電腦瀏覽器體驗。<div style=\"margin-top:22px;border-top:1px solid #4b4d41;padding-top:12px;font-size:13px;line-height:1.8;color:#8f8c78\"><b>AI 使用聲明</b><br>本作的製作過程中使用了 AI 工具輔助：程式碼、介面文案潤飾、繁體與日語翻譯等。最終內容由作者審定。</div></div></div></div></main>";
}
function sideBar(){
 const unread=mails.filter(m=>isOpen(m)&&!S.seen.includes(m.id)).length;
 let st=stages[S.stage],count=S.noted.length, percent=Math.round(S.stage/6*100),need=[];
 return panel("調查進度",'<div class="step">'+esc(st.name)+'</div><div class="meter"><div style="width:'+percent+'%"></div></div><div class="statusline">'+S.stage+" / 6 項調查已完成</div><p>"+esc(st.desc)+'</p>'+(need.length?'<p class="meta '+(need.every(x=>S.seen.includes(x))?'readOK':'')+"\">所需資料已閱："+need.filter(x=>S.seen.includes(x)).length+' / '+need.length+'</p>':'')+btn('nav','investigate',S.stage===6?"檢視調查結論":"開啟調查筆記",'sideBtn')+(S.stage<6?btn('hint','',"檢視提示",'sideBtn'):'')+(hintOpen&&st.hint?'<div class="hint">'+esc(st.hint)+'</div>':''),"本地存檔")
 +panel("本站檢索",'<form id="searchForm" class="searchrow"><input name="q" value="'+esc(searchTerm)+"\" placeholder=\"姓名 / 年份 / 地點\" aria-label=\"檢索關鍵詞\"><button type=\"submit\">檢索</button></form><div class=\"meta\" style=\"margin-top:7px\">查詢開放檔案中的關鍵詞。</div>")
 +panel("我的資料夾","<p>已收藏 <b>"+count+"</b> 份資料</p>"+btn('nav','notes',"檢視收藏證據",'sideBtn')+"<p class=\"meta\">在照片或檔案詳情中點選“收入資料夾”。</p>")
 +panel("站內動態",'<ul class="list"><li>'+navLink('mail',"站內信")+' <span class="newtag'+(unread?' unread':'')+'">'+unread+" 封未讀</span></li><li>"+dLink('reservoir',"水庫秋冬季檢修公告")+'</li><li>'+navLink('guest',"照片認領留言")+'</li></ul>');
}
function render(){
 if(page==='door'){$('#app').innerHTML=doorView();return}
 if(page==='story'){$('#app').innerHTML=storyView();return}
 if(page==='start'){renderStart();return}
 const label=navs.find(n=>n[0]===page)?.[1]||({lab:"調查工作臺",photo:"影像詳情",doc:"檔案詳情",message:"信件詳情",notes:"資料夾",search:"檢索結果",compare:"影像比對",family:"全家福工作臺",ending:"檔案歸檔"}[page]||"網站首頁");
 let main=({lab:labView,home:homeView,gallery:galleryView,archives:archivesView,guest:guestView,mail:mailView,message:messageView,photo:photoView,doc:docView,investigate:investigateView,search:searchView,notes:notesView,compare:compareView,family:familyView,ending:endingView}[page]||homeView)();
 $('#app').innerHTML='<main class="browser"><div class="toolbar"><span class="browser-icon">◀</span>'+btn('back','',"後退")+btn('refresh','',"重新整理")+"<span>地址</span><div class=\"address\">http://qingxi-oldphoto.example/"+esc(page)+'.html</div>'+btn('nav','home',"首頁")+"</div><header class=\"mast\"><div><h1>青溪舊影</h1><div class=\"sub\">留住青溪的過去，尋找照片中的你。</div></div><div class=\"right\"><span class=\"mark\">地方影像檔案</span><p class=\"compact\">網站創建於 2014年9月<br>紅星照相館歷史照片整理計劃</p></div></header><nav class=\"nav\">"+navs.map(([id,n])=>'<button class="'+(page===id?'active':'')+'" data-action="nav" data-id="'+id+'">'+n+(id==='mail'&&mails.some(m=>isOpen(m)&&!S.seen.includes(m.id))?" <span class=\"mailDot\" aria-label=\"有未讀站內信\">●</span>":'')+'</button>').join('')+"</nav><div class=\"ticker\"><span>當前位置："+esc(label)+"</span><span>檔案日期：2014年"+(["9月17日","9月19日","9月20日","9月24日","10月10日","10月11日","12月22日"][S.stage])+'</span></div><div class="layout"><div class="main">'+main+'</div><aside class="side">'+sideBar()+'</aside></div><footer class="foot"><div class="footerlinks">'+btn('startscreen','',"返回遊戲開始畫面",'link')+'　|　'+btn('restart','',"清除本機存檔",'link')+"</div>青溪舊影 © 2014　本站為虛構公益影像檔案網站。<br>訪問計數：<span class=\"num\">"+String(2847+S.visits).padStart(6,'0')+"</span>　　《請勿沖印》</footer></main>";
}
function homeView(){
 const archive=photos.filter(isOpen);let features=S.stage===6?[byId('p87'),byId('village'),byId('street')]:archive.slice(0,7);
 let notice="<div class=\"notice\"><strong>本站公告</strong>　2014-09-12<p style=\"margin-top:7px\">紅星照相館首批舊照片已完成數字化整理。歡迎青溪市民前來認領。如您認識照片中的人物，請在留言板與我們聯絡。"+dLink('notice',"閱讀全文")+'</p></div>';
 if(S.ending)notice="<div class=\"notice\"><strong>影像檔案已歸檔</strong><p>感謝各位訪客過去幾個月的幫助。"+navLink('ending',"檢視最後一張全家福")+'</p></div>';
 return notice+panel("最新上傳的照片",'<div class="gallery">'+features.map(tile).join('')+"</div><div class=\"stageFooter\"><span class=\"meta\">按檔案序號瀏覽</span>"+navLink('gallery',"檢視全部影像")+'</div>',"紅星照相館")+panel("最新認領留言",guest.slice(0,4).map(g=>'<div class="comment"><span class="author">'+g[0]+'</span> <span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],"照片 "+byId(g[3]).code):'')+'</div>').join('')+'<p class="compact" style="margin-top:10px">'+navLink('guest',"進入留言板")+'</p>')+panel("地方舊聞",'<ul class="list">'+docList.filter(isOpen).filter(publicDoc).filter(d=>d.id!=='notice').slice(-5).reverse().map(docRow).join('')+'</ul>');
}
function galleryView(){
 let list=photos.filter(isOpen).filter(p=>filter==='all'||p.cat===filter);
 return panel("影像檔案",'<div class="actions" style="margin-bottom:13px">'+[['all',"全部"],["人像","人物 / 全家福"],["街巷","街巷 / 村莊"],["學校","學校活動"]].map(([id,label])=>btn('filter',id,label,filter===id?'step':'')).join('')+'</div><div class="gallery">'+list.map(tile).join('')+"</div><div class=\"meta\" style=\"margin-top:13px\">共 "+list.length+" 張。點選照片檢視大圖及認領記錄。</div>"+(S.stage>=3&&S.stage<6?'<hr class="line">'+btn('nav','compare',"進入影像比對工具"):'')+(S.stage>=5?'<hr class="line">'+btn('nav',S.ending?'ending':'family',S.ending?"檢視最後的全家福":"開啟全家福工作臺"):''));
}
let sortDir=0;
function archivesView(){let docs=docList.filter(isOpen).filter(publicDoc);if(sortDir)docs.sort((a,b)=>sortDir*a.date.localeCompare(b.date));return (S.stage>=1?paperLink():'')+panel("地方舊聞與公告",btn('sort','',sortDir===0?"按時間排序":sortDir===1?"時間 ↑ 由早到晚":"時間 ↓ 由晚到早")+'<ul class="list">'+docs.map(docRow).join('')+'</ul>',"共 "+docList.filter(isOpen).filter(publicDoc).length+" 份")}
function guestView(){seen('guest');return panel("照片認領留言板",guest.map(g=>'<div class="comment"><span class="author">'+esc(g[0])+'</span>　<span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],"關聯照片 "+byId(g[3]).code):'')+'</div>').join('')+(S.stage>=1?"<div class=\"comment\"><span class=\"author\">許願</span><div class=\"body\">我剛給你發了站內信，麻煩你了。</div>"+navLink('mail',"站內信")+'</div>':'')+'<div class="stageFooter">'+btn('note','guest',S.noted.includes('guest')?"已收入資料夾":"收入資料夾")+"<span class=\"meta\">留言內容為劇情檔案，訪客不可傳送真實留言。</span></div>","2014年9月")}
function mailView(){return panel("站內信","<table class=\"table\"><thead><tr><th>狀態</th><th>主題</th><th>發件人</th></tr></thead><tbody>"+mails.filter(isOpen).map(m=>'<tr><td>'+(!S.seen.includes(m.id)?"<b class=\"newtag\">新郵件</b>":"已讀")+'</td><td><button class="link" data-action="mail" data-id="'+m.id+'">'+esc(m.subject)+'</button><br><span class="meta">'+m.date+'</span></td><td>'+esc(m.from)+'</td></tr>').join('')+'</tbody></table>')}
function messageView(){let m=mailById(activeDoc);if(!isOpen(m))return panel("站內信","<div class=\"locked\">此封信尚未送達。</div>");seen(m.id);return panel("站內信詳情",'<div class="msghead">'+esc(m.subject)+"<div class=\"meta\">發件人："+esc(m.from)+'　'+m.date+'</div></div><div class="message">'+esc(m.body).replace("留言板",navLink('guest',"留言板")).replace('B-0218',pLink('outing',"B-0218《秋遊留影》")).replace("返校照片 X-0001",pLink('fake',"返校照片 X-0001")).replace("比對工具","<a href=\"#compare\" data-action=\"nav\" data-id=\"compare\">比對工具</a>")+'</div>'+letterLinks(m.id)+'<ul class="list">'+(attachments[m.id]||[]).map(id=>docRow(docById(id))).join('')+'</ul><div class="stageFooter">'+btn('note',m.id,S.noted.includes(m.id)?"已收入資料夾":"收入資料夾")+navLink('mail',"返回信箱")+'</div>')}
function photoView(){
 let p=byId(activeDoc);if(!isOpen(p))return panel("影像詳情","<div class=\"locked\">該影像尚未公開。</div>");seen(p.id);
 return panel("影像詳情 · "+p.code,photoIntro(p.id)+"<div class=\"photoDetail\"><div class=\"photobox\" id=\"photoZoom\" title=\"滾輪或雙指縮放，放大後按住拖動\">"+shot(p)+'</div><div class="tools">'+btn('zoom','out',"縮小")+'<output class="meta">100%</output>'+btn('zoom','in',"放大")+btn('zoom','reset',"還原")+btn('full',p.id,"大圖檢視")+((['original','fake','outing'].includes(p.id)||(!S.ending&&['p87','p94','p96'].includes(p.id)))?"<label class=\"meta taskLabel\">亮度 <input id=\"brightness\" type=\"range\" min=\"70\" max=\"175\" value=\"100\" aria-label=\"照片亮度\" style=\"width:110px\"></label>":'')+"<small>滾輪縮放，按住拖動檢視</small></div><h2 class=\"compact\">"+esc(p.title)+"</h2><div class=\"infoLine\"><span>拍攝年份</span><span>"+p.year+"</span></div><div class=\"infoLine\"><span>檔案編號</span><span>"+p.code+'</span></div><div class="captiontext">'+esc(p.desc)+'</div>'+(p.comment?"<div class=\"notice\" style=\"margin-top:10px\"><strong>認領記錄</strong><div>"+esc(p.comment)+'</div></div>':'')+'<div class="stageFooter">'+btn('note',p.id,S.noted.includes(p.id)?"已收入資料夾":"收入資料夾")+navLink('gallery',"返回影像檔案")+'</div></div>')
}
function docView(){let d=docById(activeDoc);if(!isOpen(d))return panel(publicDoc(d)?"檔案詳情":"站內信 · 私人附件","<div class=\"locked\">該檔案尚未公開。</div>");seen(d.id);let ph=byId(d.photo);
 return panel(publicDoc(d)?"檔案詳情":"站內信 · 私人附件",'<article class="doc"><div class="case-title">'+esc(d.category)+'</div><h2>'+esc(d.title)+'</h2><div class="meta">'+d.date+"　摘錄 / 數字檔案</div>"+(d.photo==='rain'?"<figure class=\"rain\"><img src=\"assets/rain.webp\" alt=\"暴雨中，石橋村電影院入口豎起禁止入內的牌子\"><figcaption>7月17日，石橋村老電影院門前。　本報記者攝</figcaption></figure>":ph?'<div class="docimg">'+shot(ph)+'<div class="meta">'+(isOpen(ph)?pLink(ph.id,"檢視原影像"):"留存資料照片")+'</div></div>':'')+d.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'<p class="signature">'+esc(d.sign||"青溪舊影檔案組")+'</p>'+docExtra(d.id)+"<p class=\"source\">本資料為遊戲內虛構檔案。</p></article><div class=\"stageFooter\">"+btn('note',d.id,S.noted.includes(d.id)?"已收入資料夾":"收入資料夾")+(publicDoc(d)?navLink('archives',"返回檔案目錄"):navLink('mail',"返回信箱"))+'</div>')
}
function searchView(){
 let q=searchTerm.trim().toLowerCase(); let ds=docList.filter(isOpen).filter(publicDoc).filter(d=>q&&[d.title,d.category,d.date,...d.keys].some(x=>x.toLowerCase().includes(q))),ps=photos.filter(isOpen).filter(p=>q&&[p.title,p.code,String(p.year),p.desc].some(x=>x.toLowerCase().includes(q)));
 return panel("檔案檢索結果","<p>關鍵詞：<b>"+esc(searchTerm||"（空）")+"</b>　找到 "+(ds.length+ps.length)+" 條記錄。</p>"+(ds.length?'<ul class="list">'+ds.map(docRow).join('')+'</ul>':'')+(ps.length?'<ul class="list">'+ps.map(p=>'<li>'+pLink(p.id,p.code+' · '+p.year+"年 · "+p.title)+'</li>').join('')+'</ul>':'')+(!ds.length&&!ps.length?"<div class=\"notice\">沒有找到相關的開放檔案。可以嘗試照片中出現的姓名、年份或地點。</div>":''));
}
function notesView(){return freeNotes()+panel("我的資料夾",S.noted.length?'<ul class="list">'+S.noted.map(id=>"<li><span class=\"tag\">已收藏</span> "+(byId(id)?pLink(id,titles[id]):docById(id)?dLink(id,titles[id]):mailById(id)?btn('mail',id,esc(titles[id]),'link'):navLink(id, titles[id]||id))+'</li>').join('')+'</ul>':"<p>還沒有收藏資料。在照片或檔案頁點選“收入資料夾”。已閱資料同樣可用於提交推理。</p>")}
function investigateView(){
 if(S.stage<4)return notebook();
 let st=stages[S.stage];
 if(S.stage===6)return panel("調查筆記","<div class=\"success\">所有調查已完成。</div><ul class=\"list\">"+stages.slice(0,6).map(s=>'<li>✓ '+esc(s.name)+'</li>').join('')+'</ul><p>'+navLink('ending',"檢視最終檔案")+'</p>');
 let complete=st.need.every(id=>S.seen.includes(id));
 let options=st.options?.map((o,i)=>'<label class="choice"><input type="radio" name="answer" value="'+i+'" '+(lastOptions.answer===String(i)?'checked':'')+'> '+esc(o)+'</label>').join('');
 let ev=Array.from(new Set([...S.seen,...S.noted])).filter(id=>titles[id]&&id!=='compare'&&(!stages.slice(0,S.stage).some(x=>x.evidence?.includes(id))||stages.slice(S.stage).some(x=>x.evidence?.includes(id))));
 const select=(name)=>'<select name="'+name+"\" required><option value=\"\">請選擇已閱證物</option>"+ev.map(id=>'<option value="'+id+'" '+(lastOptions[name]===id?'selected':'')+'>'+esc(titles[id])+'</option>').join('')+'</select>';
 return panel("調查筆記 · "+st.name,'<p class="taskNote">'+esc(st.desc)+'</p>'+(S.stage<5?'<hr class="line"><form id="deduce"><h3>'+esc(st.question)+'</h3>'+options+"<div class=\"formgrid\"><div class=\"formline\"><label>支援結論的證據（一）</label>"+select('ev1')+"</div><div class=\"formline\"><label>支援結論的證據（二）</label>"+select('ev2')+'</div>'+(st.evidence.length===3?"<div class=\"formline\"><label>支援結論的證據（三）</label>"+select('ev3')+'</div>':'')+'</div>'+(error?'<div class="error">'+esc(error)+'</div>':'')+"<div class=\"stageFooter\"><button type=\"submit\">提交推理</button><span class=\"meta\">"+(complete?"<span class=\"readOK\">資料已閱齊，可提交。</span>":"仍有線索未核實。")+'</span></div></form>':"<hr class=\"line\"><p>將母親和許願的舊照片還原到同一張影像中。</p>"+btn('nav','family',"進入照片合成工作臺")))+panel("調查記錄",'<div class="stageList">'+stages.slice(0,6).map((t,i)=>'<div class="'+(i<S.stage?'done':i===S.stage?'current':'pending')+'">'+(i<S.stage?'✓ ':i===S.stage?'■ ':'□ ')+esc(i<=S.stage?t.name:"尚未開放")+'</div>').join('')+'</div>');
}
function compareView(){return S.stage>=3?bench():panel("影像比對","尚未開放。")}
let familySelections={mother:'',girl:'',backdrop:''}, familyDraft=false;
function familyView(){
 if(S.ending)return endingView();
 if(S.stage<5)return panel("工作臺","<div class=\"locked\">尚未開放。</div>");
 const st=stages[5];
 if(familyDraft)return panel("照片合成工作臺","<p>合成預覽。中間的位置尚未填寫。</p><div class=\"endingPhoto\"><div class=\"shot sheetC\" style=\"background-position:0% 0%\"></div></div><div class=\"endingText\"><p>許願：就這樣吧。那個位置，不用再放別的照片了。</p></div><div class=\"stageFooter\">"+btn('familyedit','',"重新調整")+btn('uploadfamily','',"上傳照片《全家福》")+'</div>');
 const pick=(name,caption,opts)=>'<div class="formline"><label>'+caption+'</label><select name="'+name+"\" required><option value=\"\">請選擇</option>"+opts.filter(([id])=>S.seen.includes(id)).map(([id,label])=>'<option value="'+id+'" '+(familySelections[name]===id?'selected':'')+'>'+label+'</option>').join('')+'</select></div>';
 return panel("照片合成工作臺","<div class=\"notice taskNote\">許願希望照片中的她們還是十五年前的模樣。請選擇來自紅星照相館的影畫素材，將中間的位置留空。</div><div class=\"gallery\">"+[byId('mother'),byId('outing'),byId('backdrop')].map(tile).join('')+'</div><form id="familyform">'+pick('mother',"左側人物",[['mother',"C-0388 林美琴（1999年）"],['p87',"A-0087 夫妻合影"]])+pick('girl',"右側人物",[['outing',"B-0218 秋遊：許願（1998年）"],['p96',"A-0241 一家三口"]])+pick('backdrop',"照相館佈景",[['backdrop',"C-0402 山水佈景"],['gate',"B-0323 紅星小學校門"]])+"<div class=\"formline\"><label>中央位置</label><select disabled><option>留空</option></select></div>"+(error?'<div class="error">'+esc(error)+'</div>':'')+"<button type=\"submit\">生成合成預覽</button></form>");
}
function endingView(){
 if(!S.ending)return panel("檔案歸檔","<div class=\"locked\">最後一張照片尚未上傳。</div>");
 return panel("影像檔案 · 全家福","<div class=\"endingPhoto\"><div class=\"shot reunion\" role=\"img\" aria-label=\"林美琴、小滿與許願的全家福\"></div></div><div class=\"endingText\"><h2>全家福</h2><div class=\"meta\">拍攝日期：未填寫　編號：未分配</div><hr class=\"line\"><p>第二天清晨，周啟明開啟網站。<br>留空的位置上，多了一個穿淺黃色連衣裙的小女孩。</p><p>她坐在母親和許願之間。<br>這一次，她終於看向了鏡頭。</p><p>從此，舊照片裡的異常再也沒有出現。</p><hr class=\"line\"><p>2014年冬，石橋村部分舊址露出水面。調查人員在電影院遺址找到遺骸，並確認了林小滿的身份。許願將她安葬在母親的墓旁，留下一張照片。</p><p><strong>那是一張遲到了十五年的全家福。</strong></p><div class=\"endcredit\">《請勿沖印》　完<br>原創虛構靈異推理遊戲</div><section class=\"aftergame\"><div class=\"epilogue\">主線完結　·　現已開放</div><p>感謝你參與本次調查。建議閱讀原作小說，瞭解完整的故事背景。</p>"+btn('nav','story',"<b>閱讀原作小說《請勿沖印》</b><small>全九章　·　回到一九九九年的夏天　›</small>",'novelGate')+"<button type=\"button\" class=\"doorGate\" disabled><small>後 續 篇　 /　 另 一 份 檔 案</small><strong>門　外</strong><span>開發中，敬請期待</span></button></section><div style=\"margin:18px auto 4px;max-width:420px;border:1px solid #c9c4a8;background:#faf6e9;padding:14px 18px;line-height:2;font-size:16.8px\">Bilibili帳號搜尋 <b>Petrichor-05</b><br>QQ官方群組：<b>528308708</b><br>小紅書號：<b>1099784082</b></div><div class=\"actions\" style=\"justify-content:center;margin-top:15px\">"+dLink('recovery',"檢視後續調查檔案")+navLink('gallery',"重訪影像檔案")+'</div></div>');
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
 $('#modal-body').innerHTML='<div class="modalHead"><b>'+esc(p.code+' '+p.title)+"</b><button data-action=\"close\">關閉</button></div><div class=\"photobox\" id=\"fullZoom\">"+shot(p)+'</div><div class="tools">'+$('.photoDetail .tools').innerHTML.replace('id="brightness"','id="fullBright"')+'</div>';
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
 if(a==='restart'){if(confirm("確定清除本機的調查進度，重新開始嗎？")){clearTimeout(endTimer);S=fresh();save();run=Date.now();depth=0;sortDir=0;familyDraft=false;familySelections={mother:'',girl:'',backdrop:''};lastOptions={};overlay=0;go('start','',false)}}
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
  if(!st.need.every(x=>S.seen.includes(x))){error="仍有線索未核實。請繼續調查，卡住時可點右側提示。";render();return}
  if(Number(fd.get('answer'))!==st.correct||fd.get('answer')===null){error="這個結論尚不能成立。重新檢查相關檔案。";render();return}
  const picked=st.evidence.map((_,i)=>fd.get('ev'+(i+1)));if(!st.evidence.every(x=>picked.includes(x))){error="結論可能正確，但提交的證據不足以直接支援它。請選出"+st.evidence.length+"份不同的相關資料。";render();return}
  S.completed.push(S.stage);S.stage++;S.visits++;save();lastOptions={};go('mail');
 }
 if(e.target.id==='familyform'){
  familySelections=Object.fromEntries(fd);
  if(!stages[5].need.every(x=>S.seen.includes(x))||fd.get('mother')!=='mother'||fd.get('girl')!=='outing'||fd.get('backdrop')!=='backdrop'){error="請再核對許願的來信，選擇正確的三份影像。";render();return}
  familyDraft=true;error='';render()
 }
});
try{var __r=JSON.parse(sessionStorage.getItem('qingxi_route')||'null');sessionStorage.removeItem('qingxi_route');if(__r&&__r.page&&__r.page!=='start'&&S.started){page=__r.page;activeDoc=__r.activeDoc||''}}catch(e){}
if(new URLSearchParams(location.search).get('archive')==='1'){archivePreview=true;S={...S,started:true,stage:6,completed:[0,1,2,3,4,5],ending:true};page='ending'}
const __film=Number(new URLSearchParams(location.search).get('film'));if(__film>=28&&__film<=51){archivePreview=true;S={...S,started:true,stage:Math.max(S.stage,3),lab:{...(S.lab||{}),roll:__film,frame:1,pos:false}};page='lab';activeDoc='film'}
render();


const novel=[["一、石橋村", [[2, "1999年夏天，石橋村裡只剩下幾位還沒搬走的老人。\n三年前，浙江西南的青溪縣動工修建水庫。等大壩建成，水一蓄起來，上游河谷裡好幾個村子都得淹在水下。石橋村也在搬遷的名單上。\n如今，大壩的主體工程眼看就要完工了。"], [4, "縣城的紅星照相館開了三十多年。小到一寸證件照，大到學校、工廠和機關單位的集體照，老闆顧長林都接。縣裡許多人結婚時請他照相，過上幾年，又帶著孩子回來拍全家福。\n顧長林的妻子陳秀蘭在紅星小學教書。夫妻倆結婚多年，有個即將滿九歲的女兒，叫顧曉芸。\n曉芸班上有兩個同她年紀相仿的女孩，一個叫林小滿，一個叫許願。"], [6, "小滿三歲那年，父親因工傷去世。母親林美琴靠紡織廠裡的一份工資，獨自把她拉扯大。林美琴常上夜班，小滿很早就學會了照顧自己，也懂得照顧別人。\n許願在縣福利院長大。她話少，不大知道怎麼跟人打交道。班上有孩子因為她沒爹沒媽而排擠她，肯主動來找她玩的沒幾個，小滿是其中一個。\n沒過多久，兩個人便形影不離了。\n林美琴得知許願的身世，常常徵得福利院同意，接她到家裡吃飯。到了年節，許願偶爾也留下來過夜。林家日子過得緊，兩個孩子在林美琴這裡，待遇卻從來都是一樣的。\n那年夏天，林美琴答應她們，等這個月的獎金髮下來，就帶她們一起去紅星照相館拍張全家福。"], [10, "這個約定最終沒有實現。"]]], ["二、失蹤", [[12, "7月16日，紅星小學的十八個孩子跟著陳秀蘭老師到了石橋村。\n這是學校安排的暑期社會實踐。趁村裡的老房子還在，帶孩子們去看一看，也給搬遷前的石橋村留個記錄。跟來拍照的是顧長林。\n一上午都很順利。下午三點左右，顧長林還要給幾戶沒搬走的人家拍最後的全家福。陳秀蘭讓孩子們在村口附近自己玩一會兒，等照片拍完，就一道回縣城。"], [14, "是顧曉芸提議去老電影院看看的。\n小滿和許願相互看了一眼，答應了。\n這座電影院建於六十年代，曾是附近幾個村子唯一的娛樂場所。如今放映機搬走了，座椅拆了，連電線也抽得乾乾淨淨。三個女孩走進去，只見一座空蕩蕩的大廳。\n舞臺後面，幾塊廢棄的佈景板擋著一道木門。門後是一段又窄又陡的水泥樓梯，幾級臺階已經破損。順著樓梯下去，就是從前存放電影膠片的地下儲藏室，裡面還堆著許多沒人要的雜物。"], [17, "顧曉芸是班主任的女兒，向來習慣了別的孩子圍著她轉。以前許願怕受排擠，曉芸說什麼，她多半都肯聽。跟小滿要好以後，許願也敢說“不”了。\n大人眼裡不值一提的小事，還不滿九歲的曉芸一件件記在了小滿頭上。她原本就不怎麼喜歡小滿，漸漸地，連許願送給小滿的生日禮物她看著也來氣，故意給弄壞了。她還藏過小滿的文具，偷偷把她的作業本扔進過垃圾桶。"], [19, "那天下午，兩個女孩在電影院裡拌了幾句嘴。曉芸一把搶過小滿隨身帶著的小布包，轉身就扔下了樓梯。\n包裡有媽媽給的零花錢，還有去年學校秋遊時，顧長林給小滿和許願拍的那張合照。\n小滿沿著樓梯下去找。曉芸和許願留在門口。等小滿進了儲藏室，曉芸便把木門合上，從外面插上了鐵栓。她想讓小滿在黑屋子裡待一會兒，嚇唬嚇唬她。\n許願上前阻止，曉芸一把推開了她。"], [22, "「不許開門！你要是敢說是我關的門，我就告訴我媽你偷了我的髮卡，讓你以後再也不能來學校！」"], [23, "許願不敢再出聲了。\n過了一會兒，村口響起集合哨。曉芸叫許願先回去，說自己走之前一定會放小滿出來。許願只好信了她。\n許願走後，曉芸獨自在門外站了一陣。隔著門，她聽得見小滿在哭，聽得見她一下一下地拍門。\n第二遍哨聲響起，曉芸才離開電影院。\n沒人知道她臨走時是怎麼想的。那道鐵栓，她始終沒有拉開。"], [27, "下午四點二十分，學生們陸續返回集合地點。陳秀蘭正在幫助丈夫收拾攝影器材，便讓班長按照名單清點人數。班長髮現林小滿沒有回來。"], [28, "許願主動告訴陳秀蘭，小滿還在電影院裡，顧曉芸正在等她一起回來。她沒敢直接說小滿被關在地下室，一是因為顧曉芸剛才的威脅，二是她以為顧曉芸只是嚇唬小滿，很快就會把人放出來。"], [29, "「在電影院哪裡？」陳秀蘭追問。\n許願低下頭。「在舞臺後面……顧曉芸讓她等她。」\n“地下室”三個字，她沒敢說出口。"], [34, "陳秀蘭讓她留在集合點，自己先去電影院找。剛要動身，恰好碰見回來的顧曉芸。"], [35, "面對母親，顧曉芸謊稱："], [36, "「我把她關在後臺雜物間，已經開門讓她出來了。她說布包丟了，正在電影院附近找。」"], [37, "陳秀蘭知道電影院舞臺後面有一間堆放雜物的後臺，卻並不知道那裡還有一間地下儲藏室。她趕去後臺和電影院周圍找了一圈，沒有發現小滿。"], [38, "此時顧長林也加入尋找。夫妻二人找了大約二十分鐘，始終沒有找到小滿。"], [39, "隨著天色逐漸陰暗，山區突然下起大雨，司機催促眾人儘快離開，以免山路因暴雨發生塌方。陳秀蘭決定先讓司機和丈夫將其他學生送回學校，自己留在村裡繼續尋找小滿。"], [40, "那天下午，坐車離開石橋村的學生一共十七人。\n五點十分，顧長林按學校原先的安排，給回到學校的孩子們拍了一張紀念合影。\n照片上有十七個孩子。帶隊的陳老師也不在。"]]], ["三、謊言", [[43, "陳秀蘭還在村裡找人。幾位沒搬走的村民也來幫忙。\n縣城裡，雨點不停地拍打著顧家的窗玻璃。曉芸不知道媽媽找到小滿沒有，越想越怕，卻又不敢跟爸爸說自己做過的事。\n傍晚六點多，家裡的電話響了。陳秀蘭借了村民家的電話打回來。顧長林接電話時，曉芸就在身旁。\n聽父親轉述說小滿還沒找到，曉芸終於承認，她把小滿關在了電影院的地下室裡。\n臨走時，她沒開門。\n顧長林立刻把這件事告訴了電話那頭的妻子。"], [48, "陳秀蘭趕回電影院，照女兒說的位置找到了木門。門一開啟，她才發現底下已經積了很深的水。\n雨水順著影院後面的山坡往屋裡灌。電影院廢棄多年，排水設施早已失靈，水全匯到了地勢最低的儲藏室裡。\n陳秀蘭把手電筒的光束緩緩移向樓梯下方。\n渾濁的積水中，露出了一角淺黃色的裙襬。\n她認出了那條裙子。\n是林小滿。\n女孩倒在水裡，連衣裙已經溼透了。她一動不動，一隻手裡仍然緊緊攥著那隻小布包。\n小滿的額頭上有一道明顯的傷口。就在她身旁，幾級水泥臺階已經殘缺不全。\n或許，她曾試著在黑暗中沿樓梯爬回門口，卻不慎踩空，跌了下去。她很可能在撞傷頭部後失去了意識，最終溺死在不斷上漲的積水裡。"], [53, "沒有人知道她究竟是在什麼時候停止哭泣的。"], [54, "陳秀蘭把小滿從水裡救出來，試著給她做急救。小滿始終沒有反應。\n這時，幫忙找人的幾位村民早已各自回家避雨。電影院裡只剩下她和小滿。\n她頭一個念頭是找人來幫忙。可一想到人來了要問些什麼，她就怕了。\n把小滿反鎖在地下室裡的是她的親生女兒。曉芸再過十一天才滿九歲，往後那麼長的日子，走到哪裡都要揹著害死同學的名聲嗎？她自己是帶隊的老師，出了這麼大的事，怎麼向學校、向另外十七個孩子的家長交代？\n還有林美琴。她們認識這麼多年，她該怎麼去見林美琴？\n到頭來，陳秀蘭只聯絡了丈夫。\n那天夜裡，顧長林獨自開車，冒雨趕回石橋村。夫妻倆在電影院裡待了很久。\n他們決定隱瞞林小滿的死。"], [62, "村裡大半的房子已經空了，電影院也在拆除名單上。再過幾個月，這裡就要蓄水。夫妻倆存了一絲僥倖，盼著這件事也能隨村子一道沉下去。\n他們把小滿的遺體藏在地下儲藏室一處隱蔽的角落，冒雨回了縣城。\n雨還在下。\n深夜，電影院後面的山坡發生滑坡。泥土裹著碎石衝進影院，後半座樓區域性坍塌，連底下的儲藏室也遭到了嚴重破壞。"], [66, "第二天清晨，尚未搬離的村民發現了電影院的坍塌情況，並向村幹部報告。"], [67, "顧長林夫婦直到後來才得知此事。"], [68, "回到縣城，夫妻倆先得想好一件事。放學時車上少了一個人，十七個孩子都在場，班長還點過名。這件事瞞不過去。\n於是他們承認，小滿沒坐那趟車。\n照陳秀蘭後來的說法，她在村裡找到了小滿。顧長林把其他孩子送到學校以後，又開車回來接了她們。小滿家離學校只有幾條街，她在學校附近下了車，自己走回家了。\n為了讓人相信這番話，顧長林後來還拿出了一張照片。\n那張照片成了整樁失蹤案裡最重要的證據之一。"], [74, "當晚，林美琴發現女兒遲遲沒有回家，在聯絡學校、詢問鄰居並沿途尋找無果後，立即向公安機關報案。"], [75, "第二天，警方開始調查。"], [76, "十七名學生都證實林小滿沒有乘坐原來的車輛返回學校，這與陳秀蘭夫婦的說法並不矛盾。"], [77, "然而，許願在單獨接受警方詢問時透露，小滿最後一次出現的地方是石橋村的電影院，而且顧曉芸曾經將她關在地下室裡。"], [78, "警方因此對顧曉芸進行了詢問。"], [79, "顧曉芸承認自己曾將小滿關起來，但在父母事先要求下，堅稱自己後來已經將門開啟，並且親眼看見小滿走出了電影院。陳秀蘭則表示，自己後來確實在電影院附近找到了小滿。"], [80, "警方隨後趕往石橋村，重點勘驗那間地下儲藏室。"], [81, "然而，前一晚的滑坡已經嚴重破壞了電影院後部的建築結構。地下儲藏室內不僅存在大量積水，還堆積著坍塌形成的建築殘骸。"], [82, "警方與當地救援人員對能夠安全進入的區域進行了多次搜尋，但始終沒有發現林小滿的蹤跡。由於建築結構存在進一步坍塌的危險，部分地下區域未能完成勘查。"], [83, "警方沒有因此排除林小滿仍然留在電影院內的可能性。"], [84, "幾天之後，顧長林向警方提供了一張照片。"], [85, "梧桐樹下，小滿穿著那天的淺黃色連衣裙，手裡拿著學校發的紀念冊。她身後就是紅星小學的大門。門上方拉著一條橫幅。\n“歡迎紅星小學暑期社會實踐隊返校”。\n這條橫幅，學校是當天下午才掛上去的。"], [89, "顧長林聲稱，拍攝校門場景的原始底片已經意外損毀，只能向警方提供照片及其翻拍底片。"], [90, "辦案民警對這份證據抱有疑慮，但當時青溪縣的技術條件有限，照片的真實性未能得到有效確認。"], [91, "其實，照片裡的小滿還站在石橋村。\n那是顧長林當天上午替她拍的。他把小滿從那張照片裡移到了校門口。紅星照相館平日就替人修復遺像、翻拍老照片，也接合成合影的活兒。這些暗房裡的手藝，顧長林用了許多年。"], [94, "警方仍然懷疑顧家夫婦，卻找不到能直接證明他們撒謊的證據。小滿究竟在電影院裡出了意外，還是回到縣城以後才失蹤？兩種可能都還在。\n後來，調查人員也沿著小滿回家的路，追查過她被人拐走或遭遇其他意外的可能。始終沒有結果。"], [98, "林小滿最終被登記為失蹤人員。"], [99, "2000年，石橋村完成整體搬遷。電影院殘存的地上建築被拆除，已經受損的部分地下結構仍然保留在原址。"], [100, "同年，水庫大壩建成，開始蓄水。"], [101, "隨著水位不斷上漲，這座曾經熱鬧的山村，最終沉入了水底。"]]], ["四、請勿沖印", [[103, "在此後的十多年裡，林美琴從未停止尋找女兒。"], [104, "她辭去了需要輪班的工作，靠替別人修改衣服、做零工維持生活。她印刷了大量尋人啟事，走遍周邊縣市，甚至多次前往外省尋找疑似被拐賣的孩子。"], [105, "她也曾懷疑過陳秀蘭夫婦。尤其是許願始終堅持，小滿最後一次出現時確實被關在電影院的地下室裡。"], [106, "可每回疑心一起，她就會想起那張照片。\n林美琴把照片放大，裝進相框，擺在家中的客廳裡。\n照片裡的小滿站在學校門口的梧桐樹下，穿著那條淺黃色的連衣裙，手裡拿著學校發給她的紀念冊。\n每天出門尋找女兒之前，林美琴都會看她一眼。\n只要照片是真的，小滿就一定離開過石橋村。\n也就還有回家的可能。\n十四年來，林美琴始終抱著這樣的希望。\n而親手製作這張照片的人，直到她去世，也沒有告訴她真相。"], [110, "警方和學校一次次問許願，那天下午究竟發生了什麼。她是最後見過小滿的幾個孩子之一。\n往後的許多年裡，許願也一遍遍地想，要是那時沒聽曉芸的話，自己伸手把鐵栓拉開了呢？"], [113, "林美琴卻從未責怪過她。"], [114, "相反，在女兒失蹤之後，林美琴依然經常去福利院看望許願。她會給許願買衣服，替她繳納一些生活費用，在學校舉辦家長會時，也會在福利院工作人員同意下陪同出席。"], [115, "幾年之後，林美琴正式辦理了收養手續。許願依然保留著自己原來的名字。"], [116, "她住進了小滿曾經生活過的家，卻始終沒有真正走進小滿的房間。"], [117, "那個房間一直保持著1999年夏天的樣子：書桌上的暑假作業只完成了前幾頁，床頭放著一個已經褪色的布娃娃，衣櫃裡掛著幾件早已不合身的兒童服裝。"], [118, "林美琴始終相信，女兒有一天會回來。"], [119, "許願也一直陪著她尋找。"], [120, "顧家也沒能過上安穩日子。\n小滿死後的第七天，顧長林在暗房裡洗出一張老兩口的合照。相紙右邊，隱隱約約多出一個人影。\n起初他以為是底片重複曝光，沒怎麼在意。可接下來幾天，那人影出現在越來越多的照片裡，輪廓也一天天清楚起來。\n是個小女孩。"], [124, "有時站在客人身後，有時躲在照相館的佈景旁邊，有時只露出一雙白色涼鞋。"], [125, "無論顧長林如何檢查相機、更換膠捲、清洗裝置，都無法找到問題所在。"], [126, "他不敢對家人提起有關此事的任何一個字。"], [127, "後來，他連多年前拍的老底片都翻了出來。重新洗出的照片上，竟也有她。\n其中幾張拍下時，小滿還在襁褓裡。再往前翻，她甚至還沒出生。\n可照片裡的她，永遠九歲。"], [129, "顧長林漸漸發現，小滿從來沒有看向鏡頭。"], [130, "她總是側著身體，望向照片的邊緣。有時候，她的手會伸向畫面之外，彷彿想要牽住一個並不存在於照片中的人。"], [131, "奇怪的是，這種現象只發生在紅星照相館拍攝的影像中。顧長林從其他照相館取得的底片，即使經過相同的沖印過程，也沒有出現任何異常。"], [132, "顧長林確信，這是死去的小滿在向自己索命。"], [133, "他開始酗酒，天一黑就不敢獨自進暗房。他燒過那些相片。可燒掉一批，女孩又會從另一批照片裡冒出來。\n剩下的底片，他卻不敢燒。他怕一把火下去，反倒把小滿“放出來”。\n他找來一隻鐵皮餅乾盒，把所有出過問題的底片，連同1999年7月16日那天拍的原始底片，一起裝進盒裡，藏在暗房深處。\n盒蓋上，四個字寫得有些猙獰。\n請勿沖印！"], [138, "此後，顧長林逐漸停止了攝影工作。"], [139, "2001年，紅星照相館正式關閉。顧長林此後再也沒有從事攝影工作。"], [140, "顧曉芸成年後離開了青溪縣，在外省生活，極少回家。"]]], ["五、十五年", [[142, "2013年，林美琴因病去世。\n她留下了十四年間攢下的尋人資料、報紙剪報、警方回執，還有許多女孩的照片。\n那些女孩，都曾被人認作小滿。\n直到生命的最後一刻，林美琴也沒能知道自己的女兒究竟去了哪裡。"], [145, "2014年夏天，青溪縣水庫管理部門公佈了水庫大壩及洩洪設施的檢修計劃。按照計劃，水庫將在當年秋冬季逐步降低水位，部分被淹沒多年的村莊舊址可能重新露出水面。"], [146, "當地報紙刊登了相關訊息，其中還提到了石橋村。"], [147, "不過，對於大多數已經搬離故鄉的村民而言，這只是一條普通的地方新聞。"], [148, "2014年9月，青溪縣老城區啟動拆遷工程。已經關閉十三年的紅星照相館也在拆遷名單之中。"], [149, "顧長林在三年前因腦卒中失去大部分語言表達能力，長期接受康復治療。陳秀蘭身體狀況不佳，無力清理照相館內堆積多年的物品。"], [150, "於是，已經在外地定居的顧曉芸回到青溪縣，負責處理父母的房產。"], [151, "她將照相館內的大量攝影器材和舊底片交給了一名經營攝影工作室的年輕人周啟明。"], [152, "周啟明對這些記錄著縣城歷史的底片非常感興趣。在得到顧曉芸同意後，他建立了一個名為《青溪舊影》的公益網站，希望通過數字化方式儲存這些即將消失的影像，並讓曾經在紅星照相館拍攝過照片的人重新找到自己的過去。"], [153, "那隻鐵皮餅乾盒，是周啟明收拾暗房時翻出來的。\n盒子已經生了鏽，蓋上手寫的“請勿沖印”四個字還認得清。開啟一看，裡面整整幾十卷舊底片，都已顯過影。\n周啟明只當是顧師傅從前有什麼私人忌諱。再說，他想，在暗房裡洗照片才叫沖印，放進掃描器裡掃一遍，總不算吧。\n急著搶救這批舊影像，他也就沒有再細想。接下來幾天，盒裡還能讀的底片陸續掃完，傳上了《青溪舊影》。"], [158, "網站上線後不久，周啟明陸續收到一些反饋。"], [159, "一些已經認領照片的老人發現，自己年輕時的結婚照、家庭合影中出現了一個完全不認識的小女孩。"], [160, "其中甚至有一張拍攝於1987年的照片。"], [161, "是底片沒保管好，還是掃描器出了毛病？\n周啟明把底片對著光看，又去看螢幕上同一個位置。\n底片上沒有她。\n只有紅星照相館留下的影像，在重新沖印、掃描，或是顯示在螢幕上時，才會多出這個女孩。"], [164, "與此同時，許願也通過當地的QQ群得知了《青溪舊影》網站的存在。"], [165, "她在網站上看到了那個穿著淺黃色連衣裙、白色涼鞋的女孩。"], [166, "時隔十五年，她依然一眼認出了林小滿。"], [167, "她聯絡了周啟明。"], [168, "兩人開始共同整理紅星照相館留下的舊照片。在這個過程中，他們發現了1999年7月16日當天的原始底片。"], [169, "許願也從林美琴留下的遺物中，取出了那張曾經被用來證明小滿安全返回學校的照片。"], [170, "周啟明越看越覺得，那張返校照像是拼出來的。\n在當天上午拍攝的一卷底片裡，他找到了站在石橋村的小滿。兩張照片疊在一起，女孩的姿勢、頭髮、衣服上的每一道褶子，都嚴絲合縫。\n甚至連她裙襬被風吹起的角度都一模一樣。\n另一卷底片裡，他又找到了那棵梧桐樹，那條橫幅，還有紅星小學的大門。\n樹下空無一人。\n兩卷底片，湊齊了十五年前顧長林交給警方的那張照片。"], [175, "小滿很可能從未離開過石橋村。"]]], ["六、照片之外", [[177, "周啟明與許願將整理出來的原始底片、合成照片以及當年的案件資料提交給警方。"], [178, "由於石橋村早已被水庫淹沒，警方無法立即確認林小滿的下落。但新發現的影像證據，使十五年前的失蹤案重新進入調查程式。"], [179, "經過進一步的影像物證鑑定，警方確認了當年那張返校照片並非真實拍攝所得。"], [180, "警方又找到了顧曉芸。\n看著兩張幾乎完全重合的人像，顧曉芸沉默了很久。\n十五年後，她終於承認，那天離開電影院的時候，她沒開門。至於後來小滿怎麼樣了，她說自己並不知情。\n輪到陳秀蘭接受詢問時，她起初仍堅持當年的說法。\n直到辦案人員告訴她，顧長林留下的原始底片找到了，曉芸也承認自己撒過謊，陳秀蘭才不再辯解。\n她交代了那個暴雨之夜發生的一切。"], [187, "許願聽完，沒有哭。\n她只把同一句話問了好幾遍。"], [189, "「所以，那天小滿根本沒有回到縣城？」"], [190, "十五年來，她無數次想像過小滿被陌生人帶走、在另一個城市長大、結婚生子，甚至想像過兩個人在街頭擦肩而過的場景。"], [191, "她曾經以為，只要自己和林美琴堅持尋找，總有一天能夠再次見到小滿。"], [192, "但原來，在她們尋找小滿的第一個夜晚，一切就已經結束了。"], [193, "循著陳秀蘭的供述，警方調來了搬遷前的建築資料、水庫建設檔案和舊村地圖，逐一核對電影院的位置。\n當年的案卷裡還留著影院坍塌的記錄。那場雨過後，《青溪日報》登過一條地方新聞。"], [196, "青溪日報"], [197, "1999年7月19日　星期一"], [198, "我縣山區遭遇持續暴雨"], [199, "石橋村多處建築受損，部分山路中斷"], [200, "本報訊　受近日持續強降雨影響，我縣多個山區村落髮生山體滑坡及房屋受損情況。石橋村原電影院後部發生區域性坍塌，相關部門已對危險建築設定警示標誌。"], [201, "目前，受災區域的道路搶修及安全排查工作正在進行中。"], [202, "恰逢水庫即將按照原定計劃降低水位，警方與水庫管理部門取得聯絡，準備在具備安全搜尋條件後，對電影院遺址展開進一步調查。"]]], ["七、她在尋找誰", [[204, "周啟明以為，既然當年的事都說清楚了，那些照片也該恢復原樣了。\n可小滿還在。\n許願把網站上有小滿的照片一張一張重新開啟。這一次，她留意的是小滿的眼睛。"], [209, "在結婚照裡，她望著身穿婚紗的新娘。"], [210, "在全家福裡，她望著坐在孩子身旁的母親。"], [211, "在一張年輕母親牽著女兒逛街的照片中，小滿站在畫面最右側，伸出自己的左手，彷彿也想牽住什麼人。"], [212, "她從來沒有看過鏡頭。"], [213, "她始終在看著那些與自己年齡相仿的孩子，以及陪伴在孩子身邊的大人。"], [214, "許願忽然想起了1999年的夏天。\n那年夏天，媽媽答應過她們，等領了獎金，就帶她們去紅星照相館拍一張全家福。\n那會是許願這輩子第一張全家福。小滿也一直盼著。\n後來，她們誰都沒再提過。"], [219, "許願終於明白，小滿或許並不知道自己已經死了。"], [220, "對她而言，那個夏天可能從未結束。"], [221, "她還在等待媽媽帶著自己和許願去拍照。"]]], ["八、最後一張全家福", [[223, "許願回到林美琴留下的老房子，第一次主動走進了小滿的房間。\n書桌還在原處，褪了色的布娃娃還在床頭。衣櫃裡掛著那幾條小裙子。十五年過去，這間屋子裡還是1999年的夏天。\n許願從家裡的舊相簿中挑出了兩張照片。一張是林美琴1999年在紅星照相館拍的個人照。另一張是她和小滿的秋遊合影。\n兩張照片，都是顧長林拍的。"], [228, "她將這些照片帶給了周啟明，請他幫自己完成一件事情。"], [229, "一張全家福。"], [230, "周啟明翻遍紅星照相館留下的影像檔案，找到了當年拍全家福用的佈景照。\n佈景前，林美琴還是1999年的模樣。坐在她身旁的許願，也還是秋遊照片裡那個九歲的孩子。\n兩人中間，許願特意讓周啟明空出一個人的位置。\n周啟明什麼也沒問。"], [235, "照片製作完成後，他按照許願的要求，將其上傳到了《青溪舊影》網站。"], [236, "照片沒有拍攝日期，也沒有編號。"], [237, "標題只有三個字。"], [238, "《全家福》。"], [239, "第二天清晨，周啟明開啟網站。\n長椅中間的位子上，有人了。\n一個穿淺黃色連衣裙、白色涼鞋的小女孩，安安靜靜地坐在林美琴和許願之間。她的雙手自然地放在膝蓋上。"], [242, "與此前所有出現過她的照片不同。"], [243, "這一次，她沒有望向照片的邊緣。"], [244, "她第一次看向了鏡頭。"], [245, "她在笑。"], [246, "此後，《青溪舊影》網站上所有異常照片中的小滿都消失了。"], [247, "唯獨那張全家福，再也沒有發生過變化。"]]], ["九、尾聲", [[249, "2014年冬天，水庫按計劃檢修，水位一天天降了下去。\n沉在水下十四年的石橋村，有幾處舊址重新露了出來。\n警方對照陳秀蘭的供述、當年的建築資料和災害記錄，重新確認了老電影院的位置。在專業人員的協助下，搜尋人員終於得以進入十五年前因坍塌而沒能查完的那片地下區域。"], [253, "在那裡，他們找到了部分人類遺骨。\n法醫檢驗表明，遺骨屬於一個孩子，年齡與小滿失蹤時相符。警方結合遺骨所在的位置、陳秀蘭的供述和十五年前的案卷，最終確認了孩子的身份。\n是林小滿。"], [255, "許願將小滿安葬在林美琴的墓旁。"], [256, "她沒有在墓前停留太久，只是放下了一張照片。"], [257, "那是一張遲到了十五年的全家福。"]]]];
function storyView(){
 if(!S.ending)return panel("原作小說","完成調查後開放。");
 const n=Number(activeDoc)||0,link=(i,t)=>btn('chapter',String(i),t,'link');
 const foot=navLink('ending',"返回遊戲結局");
 const head="<main class=\"reader\"><div class=\"book\"><header>青溪舊影　／　文學專欄　·　原作小說</header>";
 if(!novel[n-1])return head+"<h1>請勿沖印</h1><div class=\"edition\">全九章　·　完結</div><nav class=\"contents\">"+novel.map(([title],i)=>link(i+1,title)).join('')+'</nav><footer>'+link(1,"從頭閱讀")+foot+'</footer></div></main>';
 const [title,parts]=novel[n-1];
 const controls='<footer>'+(n>1?link(n-1,"« 上一章"):'')+link(0,"返回目錄")+(n<9?link(n+1,"下一章 »"):foot)+'</footer>';
 function fig(id,caption){return '<figure>'+shot(byId(id))+'<figcaption>'+caption+'</figcaption></figure>'}
 const illustrations={2:()=>fig('village',"石橋村　·　1999年夏"),19:()=>fig('outing',"秋遊留影　·　1998年"),153:()=>fig('tin',"紅星照相館暗房遺物　·　2014年"),245:()=>"<figure><img src=\"assets/family.webp\" alt=\"全家福\"><figcaption>全家福</figcaption></figure>"};
 const body=parts.map(([i,t])=>{
 if(i===196)return '<aside class="clipping"><strong>'+t+'</strong>';
 if(i===197)return '<small>'+t+'</small>';
 if(i===198)return '<h3>'+t+'</h3>';
 if(i===199)return '<b>'+t+"</b><img src=\"assets/rain.webp\" alt=\"暴雨中的老電影院\">";
 return t.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('')+(i===201?'</aside>':'')+(illustrations[i]?.()||'')
 }).join('');
 return head+'<div class="booknav">'+link(0,"《請勿沖印》目錄")+'　·　'+n+' / 9　·　'+foot+'</div><h2>'+title+'</h2><article>'+body+'</article>'+(n===9?"<div class=\"edition\">—　全 文 完　—</div>":'')+controls+'</div></main>';
}
