'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const key='qingxi_mystery_v2';
const fresh=()=>({started:false,stage:0,seen:[],noted:[],completed:[],compare:false,ending:false,noticeRead:[],visits:0});
let saved;
try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
let S={...fresh(),...(saved&&typeof saved==='object'?saved:{})}, page='start', activeDoc='', searchTerm='', filter='all', hintOpen=false, error='', zoom=1, brightness=100, overlay=0, lastOptions={}, endTimer=null;
const stages=[
 {name:"見知らぬ少女",desc:"掲示板で引き取り情報を照合し、古い写真に誰が増えているのかを突き止める。"},
 {name:"十五年前の失踪事件",desc:"许愿から手紙が届いた。彼女の記憶にあるあの夏の新聞を調べよう。"},
 {name:"最初の集合の笛",desc:"林美琴の手記をもとに、最初の笛が鳴ったときのクラス十八人の位置を整理し、映画館へ行った三人を突き止める。"},
 {name:"ブリキ箱の中のネガ",desc:"まず帰校写真を見て保存し、それから暗室で活動のフィルムを探し、人物と背景をそれぞれ比べる。"},
 {name:"彼女は誰を探しているのか",desc:"再調査の結果を読み、古い写真の中の少女の行動を改めて理解する。",hint:"许愿の新しい手紙と調査の進展の添付資料を読み、三人と登録された家族写真も見てみる。",need:['reopen','m4','p96'],question:"なぜ真相が明らかになった後も、少女はこれらの写真の中に残っているのか？",options:["彼女はすべての閲覧者を追い払わなければならない","彼女は母親と许愿が約束を果たすのを待っている","彼女は写真館を完全に壊したい"],correct:1,evidence:['m4','p96'],mail:'m4'},
 {name:"最後の一枚の家族写真",desc:"映像アーカイブから、約束を果たせる写真を探し出す。",hint:"林美琴、幼い頃の许愿、そして古い写真館の背景セットを見つける。中央に空席を残すこと。",need:['mother','outing','backdrop'],mail:'m5'},
 {name:"アーカイブ",desc:"調査終了。"}
];
const photos=[
 {id:'p87',code:'A-0087',year:1987,title:"夫婦の記念写真",sheet:'A',x:0,y:0,cat:"ポートレート",stage:0,desc:"顾长林撮影。红星照相馆の室内セット。写真の持ち主は引き取ったが、当時三人目がいたとは覚えていない。",comment:"青溪老陈：これは両親の結婚二十周年に撮ったものです。そのときは二人だけだと言っていました。見てもらえますか？"},
 {id:'p94',code:'A-0196',year:1994,title:"新婚記念",sheet:'A',x:50,y:0,cat:"ポートレート",stage:0,desc:"红星照相馆の結婚写真アーカイブ。元の登録は二人の記念写真。",comment:"阿琴：新郎新婦は知り合いです。左側に一人増えているみたいで、うちで当時焼いたものは引っ越しのときに割れてしまいました。破片をすべてスキャンして送ったので、元に戻すのを手伝ってもらえますか？"},
 {id:'p96',code:'A-0241',year:1996,title:"三人家族",sheet:'A',x:100,y:0,cat:"ポートレート",stage:0,desc:"红星照相馆の家族写真アーカイブ。撮影記録：三人。少女の視線はレンズを見ていない。",comment:"管理人：台帳には確かに三人しかいません。"},
 {id:'village',code:'B-0314',year:1999,title:"石桥村 · 村の入口",sheet:'A',x:0,y:50,cat:"街並み",stage:0,desc:"1999年7月16日午前、移転前の石桥村。石桥村は県都の上流の渓谷にあり、県都の一部ではない。"},
 {id:'cinema',code:'B-0316',year:1999,title:"石桥村 · 古い映画館",sheet:'A',x:50,y:50,cat:"街並み",stage:0,desc:"活動当日の午前に撮影。この建物は後に大雨で一部が崩落した。"},
 {id:'oldman',code:'A-0054',year:1992,title:"村の入口の自転車",sheet:'A',x:0,y:100,cat:"街並み",stage:0,desc:"九十年代初めの青溪の田舎の暮らし。引き取り済み。"},
 {id:'street',code:'A-0120',year:1993,title:"県都の古い通り",sheet:'A',x:50,y:100,cat:"街並み",stage:0,desc:"県都の商店街の昔の姿。道端には当時よく見かけた自転車がたくさんある。"},
 {id:'backdrop',code:'C-0402',year:1999,title:"红星照相馆 · 山水の背景セット",sheet:'A',x:100,y:100,cat:"ポートレート",stage:4,desc:"写真館の見本写真のアーカイブ。木製の長椅子と描かれた山水の背景は、家族写真の撮影に使われていた。"},
 {id:'original',code:'B-0317',year:1999,title:"石桥村の元のネガ · 第07コマ",sheet:'B',x:0,y:0,cat:"学校",stage:3,desc:"1999-07-16 午前。石桥村で撮影されたポートレート。少女は記念冊を手に持ち、スカートの裾が右へなびいている。"},
 {id:'gate',code:'B-0323',year:1999,title:"红星小学の校門 · 第23コマ",sheet:'B',x:100,y:0,cat:"学校",stage:3,desc:"1999-07-16 午後。誰もいない校門のネガ。画面に生徒はいない。"},
 {id:'outing',code:'B-0218',year:1998,title:"秋の遠足の記念写真 · 小满と许愿",sheet:'B',x:0,y:100,cat:"学校",stage:1,desc:"1998年、红星小学の秋の遠足。左：林小满；右：许愿。顾长林撮影。许愿が提供した家族アルバムのスキャン。"},
 {id:'mother',code:'C-0388',year:1999,title:"林美琴 · 個人写真",sheet:'B',x:100,y:100,cat:"ポートレート",stage:4,desc:"1999年に林美琴が红星照相馆で撮影した個人写真。许愿が遺品の中から見つけた。"},
 {id:'tin',code:'C-0501',year:2014,title:"暗室のブリキ箱",sheet:'D',x:0,y:100,cat:"街並み",stage:3,desc:"周启明が写真館を片付けたときに撮影。箱の蓋には「現像するな」と手書きされている。箱の中のフィルムは巻ごとに番号が振られている。"},
 {id:'darkroom',code:'C-0502',year:2014,title:"红星照相馆 · 暗室跡",sheet:'D',x:100,y:100,cat:"街並み",stage:3,desc:"閉店から十三年後、暗室の機材はすっかり埃をかぶっている。"},
 {id:'fake',code:'X-0001',year:1999,title:"林美琴が保管していた帰校写真",cat:"学校",stage:3,desc:"林美琴が顾长林から受け取った写真。長年、失踪事件の重要な手がかりとして保管されていた。画面には、小满が校門の梧桐の木のそばに立っている。"}
];
const order=['p87','oldman','street','p94','cinema','village','p96'];
photos.sort((a,b)=>(order.indexOf(a.id)+1||99)-(order.indexOf(b.id)+1||99));
const attachments={m1:['missing','searchyears'],m2:['roster'],reply2:['statement'],m3:['case','boxlog'],m4:['reopen']};
const publicDoc=d=>!Object.values(attachments).flat().includes(d.id);
const docList=[
 {id:'notice',stage:0,date:'2014-09-12',category:"管理人からのお知らせ",title:"红星照相馆の古いネガのデジタル化について",keys:["红星照相馆","ネガ","周启明",'2014'],body:["红星照相馆は2001年に営業を終えた。旧市街の取り壊しが近いため、当サイトはこのほど顾家の親族の同意を得て、残されていた古い写真とネガの一部をデジタル化することになった。","当サイトは地域の公益映像アーカイブにすぎない。青溪の住民の皆さんには、掲示板を通じて写真を引き取り、時期や人物の情報を補ってもらえればと思う。確認できない映像は、ひとまず引き取り待ちとして表示する。","古いネガは湿気や褪色などの問題が多い。スキャンの誤りを見つけたら、写真の番号を管理人に知らせてほしい。"],sign:"管理人 周启明"},
 {id:'closure',stage:0,date:'2001-11-08',category:"地域の古いニュース",title:"红星照相馆が営業を終える",keys:["写真館","顾长林",'2001'],body:["県都の古い通りにある红星照相馆はこのほど営業を終えた。三十年余り続いた店で、本県の多くの学校や機関に写真撮影のサービスを提供してきた。","店主は個人的な理由により、撮影と現像の業務を受け付けなくなる。まだ受け取っていない写真については顾家に連絡してほしい。"]},
 {id:'reservoir',stage:0,date:'2014-06-21',category:"地域の古いニュース",title:"青溪ダム秋冬の設備点検のお知らせ",keys:["ダム","石桥村","点検",'2014'],body:["ダムと放流設備の点検のため、青溪ダムはその年の秋から冬にかけて段階的に水位を下げる予定である。点検期間中、関係者以外の旧貯水池区域への立ち入りを禁止する。","石桥村など、かつて上流の渓谷にあった村落の旧跡の一部が再び水面に現れる可能性がある。関係部門は該当区域の安全確認を行う。"],sign:"青溪县ダム管理部門"},
 {id:'migration',stage:0,date:'1996-09-03',category:"地域の古いニュース",title:"青溪ダム建設工事が正式に始まる",keys:["ダム","石桥村","移転",'1996'],body:["本県はダム建設工事を開始した。上流の渓谷にある石桥村などの村は移転計画に組み込まれた。ダムは2000年前後に完成する見込みである。","関係部門は村民の移転を段階的に進める。"]},
 {id:'missing',stage:1,date:'1999-07-18',category:"尋ね人アーカイブ",title:"尋ね人：林小满",keys:["林小满","小满","失踪","尋ね人","林美琴",'1999'],body:["林小满、女、9歳、红星小学の児童。1999年7月16日、学校の夏期社会実践活動に参加した後、連絡が取れなくなった。失踪時は淡い黄色のワンピース、白いサンダルを身につけ、小さな布バッグを持っていた。","事情を知る方は、速やかに地元の公安機関へ連絡してほしい。母・林美琴は娘が一日も早く帰宅することを願っている。"],sign:"林美琴 · 尋ね人の保存用コピー"},
 {id:'searchyears',stage:1,date:'2013-11-08',category:"尋ね人アーカイブ",title:"十四年の捜索記録 · 林美琴の遺品",keys:["林美琴","尋ね人","失踪","捜索",'2013'],body:["林美琴は娘の失踪後、交代勤務のある仕事を辞め、服の直しや日雇いの仕事で生計を立てた。1999年以来、周辺の県や市、他省へ何度も足を運び、失踪した女児と思われる子を探し続けた。","家の額縁には、顾长林から渡されたいわゆる帰校写真がずっと収められていた。林美琴はそれを、娘がまだ生きている最後の希望とみなしていた。2013年、林美琴は病気で亡くなり、最後まで娘の行方を知ることはできなかった。"],sign:"许愿が整理した家族の遺品"},
 {id:'roster',stage:2,date:'1999-07-17',category:"活動記録",title:"林美琴の手記 · 他の児童の目撃と活動状況の整理",keys:["石桥村"],body:["学校の点呼名簿には子どもが十八人いたのに、元の車で帰ってきたのは十七人だけだった。陈先生は村に残って人を探した。", "七月十七日、学校は子どもたちに昨日の午後どこで遊んでいたかを聞いた。以下は私が書き留めた記録で、映画館へ行った子については別に記す。", 
 "徐勇｜赵强、马平と脱穀場で誰が遠くへ跳べるか競っていた。赵强が竹竿で測って、線を踏んだと言った。その後、张峰も走ってきた。",
 "黄婷｜周蕾、李佳と川辺で小石を拾っていた。张峰と陈涛が水切りを競い、张峰が負けて、私が拾った白い小石を二つ持って逃げた。",
 "罗洁｜高敏と古い祠で扉の模様を写し取っていて、方琴も紙を押さえるのを手伝ってくれた。王宁は石段にしゃがんで、叶涛の鉛筆で亀を描いていた。",
 "孙旭｜吴晓明と雑貨店へソーダを買いに行ったが、扉に鍵がかかっていた。二人で敷居に座って待った。最初の笛が鳴っても、店主は戻ってこなかった。",
 "张峰｜脱穀場に着くと、赵强が竹竿を担いで孙旭を探しに行くと言っていた。马平が竹竿を返してもらおうと追いかけていった。私は徐勇と碁盤を描き、白い小石をちょうど碁石代わりにした。",
 "高敏｜川辺で歓声が上がり、方琴は紙を放って走っていった。幸い叶涛が代わりに押さえてくれた。笛が鳴って、私と罗洁、叶涛はようやく紙をはがした。",
 "李佳｜方琴が川辺へ走ってきて、陈涛はさっき三回しか跳ねなかったと言い張った。最初の笛が鳴ったとき、陈涛がもう一つ投げて、私と黄婷、周蕾、方琴が見た。一回だけだった！",
 "叶涛｜王宁が鉛筆を返してくれたとき、张峰はどこへ行ったのかと聞いた。脱穀場の向こうで誰かが碁に誘っていたと言った。王宁は亀の尻尾も描かないうちに行ってしまった。",
 "吴晓明｜孙旭は赵强にもたれて眠っていた。最初の笛にびくっとして、頭を雑貨店の戸板にぶつけた。马平はちょうど赵强の手から竹竿を抜き取っているところで、笑って敷居に尻もちをついた。",
 "王宁｜张峰はまだ白い碁石を二つ借りたままだった。私は脱穀場にしゃがんで彼の代わりに長く考え、ちょうど石を置こうとしたとき、最初の笛が鳴った。徐勇が手で払って、碁盤を全部消してしまった。"
 ],sign:"林美琴の手記 · 许愿による清書"},
 {id:'statement',stage:2,date:'1999-07-17',category:"調査記録",title:"映画館の中の三人の子ども · 许愿が整理した聞き取りの要約",keys:["顾晓芸","许愿","映画館","地下室","小满","聞き取り","証言"],body:["引率の陈秀兰先生は顾晓芸の母親である。その日、撮影に同行した顾长林は陈先生の夫で、晓芸の父親でもある。午後五時十分、顾长林は車で帰校する十七人の児童の集合写真を撮った。","许愿の回想：以前は誰にも相手にされなくなるのが怖くて、晓芸に言われたことは何でも引き受けていた。後に小满と仲良くなって、ときどき言うことを聞かないと、彼女は小满の文房具を隠した。前回私が小满に贈った誕生日プレゼントも、彼女に壊されてしまった。","あの日の午後、古い映画館へ行こうと言い出したのは晓芸だった。私たちは舞台の裏で喧嘩になった。晓芸は、私が今は何でも小满の言うことばかり聞くと言った。小满が「誰と遊ぶかは本人が決めることでしょう」と言い返した。晓芸は小满の小さな布鞄をひったくって、階段の下へ投げ捨てた。","舞台セットの裏には木の扉があり、その向こうには急な階段があって、下は昔フィルムや雑物をしまっていた地下の物置だった。布鞄の中には私たちの秋の遠足の集合写真が入っていた。小满が拾いに降りると、晓芸は木の扉を閉め、外側の鉄の閂をかけた。","私が閂を引こうとすると、彼女は私を押しのけて、私が彼女の髪留めを盗んだと陈先生に言うと言った。陈先生は彼女の母親だった。集合の笛が鳴ると、彼女は「先に行って。私が帰る前に開けるから」と言った。振り返ったとき、小满が扉を叩く音がまだ聞こえていた。","私は村の入口で陈先生に、小满がまだ舞台の裏にいると伝えた。地下室という言葉は口にしなかった。すぐに外へ出てこられると思っていた。","顾晓芸は当時、大人たちにこう話していた。「扉を開けて、彼女が映画館から出ていくのをこの目で見ました。布鞄を探すと言っていました」","陈秀兰は当時、「その後、映画館の近くで小满を見つけました。夫が車で私たちを県城まで迎えに来ました」と話していた。","記録の中に、林小满がその夜県城に戻ったことを裏づける第三者の目撃者はいない。"],sign:"许愿が本人の記憶と当時の資料をもとに整理したもので、警察の公開資料ではない"},
 {id:'storm',stage:2,date:'1999-07-19',category:"青溪日報",title:"本県の山間部、長引く豪雨に見舞われる",keys:["石桥村","豪雨","土砂崩れ","映画館","倒壊",'1999'],body:["本紙報道　ここ数日の長引く大雨の影響で、本県の山間部の複数の村で土砂崩れや家屋の損傷が発生している。石桥村の旧映画館後部では一部が倒壊し、関係機関が危険な建物に警告標識を設置した。","現在、被災地域では道路の復旧と安全点検が進められている。"],photo:'rain',sign:"《青溪日報》1999年7月19日"},
 {id:'boxlog',stage:3,date:'2014-09-24',category:"整理記録",title:"暗室で見つかったブリキのクッキー缶",keys:["現像するな","ブリキ缶","顾长林","ネガ","暗室"],photo:'tin',body:["暗室を整理していたとき、積み重なった物のなかからブリキのクッキー缶が見つかった。蓋には「現像するな」と書かれていた。缶の中には現像済みの古いネガが数十本入っており、住民から報告のあった異常な写真も含まれていた。紙袋には3桁の通し番号だけが記されていた。","顾长林の家族によれば、彼は晩年、一人で暗室に入るのを怖がるようになり、2001年に完全に店を閉めた。現在、本人は脳卒中のため意思を伝えることが難しい。","不思議なことに、ネガを直接見ても少女の姿は見えないのに、画像を再現すると少女が現れる。他の写真館のネガをスキャンしても、このような現象は起きなかった。"],sign:"周启明 · 作業記録"},
 {id:'case',stage:3,date:'1999-07-28',category:"調査記録",title:"失踪事件の補足手がかり · 帰校写真",keys:["ネガ","顾长林","帰校","写真","失踪","複写"],body:["顾长林は、林小满が红星小学校の校門前に立つ写真を提出し、元のネガはすでに損傷しており、現存するネガは写真を複写したものだと話した。","学校側は、校門の歓迎横断幕が7月16日の午後に掛けられたことを確認した。写真の真偽は当時確認できなかった。この証拠品は、小满がすでに県城に戻っていた可能性を示す重要な手がかりとなった。"],photo:'fake',sign:"失踪資料保存概要"},
 {id:'reopen',stage:4,date:'2014-10-09',category:"調査の進展",title:"林小满失踪事件 · 再調査の進展",keys:["林小满","陈秀兰","顾晓芸","顾长林","真相","再調査"],body:["元のネガを専門機関が鑑定した結果、当時いわゆる帰校写真とされたものは人工的に合成されたものだと確認された。公安機関はこの事件を重視し、繰り返し調査を行った末、顾晓芸は地下室の木の扉を開けていなかったことを認めた。担任だった母親の陈秀兰もその後供述し、その日、豪雨が来た後、小满は廃墟となった映画館の地下物置に閉じ込められ、転落して負傷した可能性があり、最終的にたまった水の中で亡くなったと話した。子どもを発見した後、彼女は正直に通報せず、夫とともにその事実を隠した。娘を守るため、また職務上の責任を逃れるため、小满はすでに県城へ送り返されたと嘘をついた。","事件はすでに再調査されている。1999年の豪雨で映画館の一部が倒壊し、当時、地下の一部区域は十分に調べることができなかった。警察は貯水池の点検や旧跡の状況を踏まえ、安全が確保された後に捜索を行う予定である。"],sign:"许愿と周启明が整理 · 2014年10月"},
 {id:'recovery',stage:6,date:'2014-12-22',category:"地域の古いニュース",title:"石桥村旧跡の調査に進展",keys:["石桥村","林小满","遺骨","ダム"],body:["貯水池の点検期間中、石桥村の旧跡の一部が再び水面に姿を現した。専門的な捜索と総合的な法医学検査の結果、調査員は遺跡で発見された子どもの遺骨が林小满のものだと確認した。","林小满の遺骨はその後、母親の林美琴の墓の傍らに埋葬された。"],sign:"青溪县地方公文書資料"}
];
const mails=[
 {id:'m0',stage:0,from:"周启明（管理人）",subject:"番号 A-0087 を見ていただけますか",date:'2014-09-17 21:08',body:"こんにちは。周启明です。青溪县の県城で写真スタジオを営んでいます。《青渓旧影》は今月立ち上げたばかりのサイトです。手伝いに来てくださってありがとうございます。\n古い街並みが取り壊されることになりました。红星照相馆は閉店して十三年、店主の顾长林は脳卒中の後、ずっとリハビリ施設で暮らしています。娘さんが戻って店を片づけることになり、あの古い機材を引き取らないかと私に声をかけてくれました。店には何十年もたまったネガも残っていて、向かいにあった、とっくに取り壊された茶楼まで写っています。捨てるのが忍びなく、彼女の許可を得て、一部をスキャンしてネットに載せ、昔からのご近所の方々に確認をお願いしています。\nここ二日、何軒ものご家庭から、集合写真に見知らぬ子どもが一人増えていると言われました。ネガを光にかざして見ましたが、姿は見つかりませんでした。\nまず A-0087 を見ていただけますか。写真を確認してくださったご近所の何人かは、掲示板に、それぞれの写真に誰が写っているかを書いてくださっています。開いて照合してみてください。細部を私が覚え間違えているかもしれません。私は別の機材で試してみます。ほかの場所でも彼女を見かけたら、番号と年を記録しておいてください。"},
 {id:'lead',stage:1,from:"许愿",subject:"十五年前の夏休み",date:'2014-09-18 23:40',body:"こんにちは。许愿といいます。先ほど掲示板で周さんに連絡した者です。\nあの少女を知っています。十五年前の夏、私たちはまだ红星小学で一緒に学んでいました。その年の夏休み、学校は私たちを、まもなく移転する村へ連れて行きました。その後、誰かが駅じゅうに人探しの貼り紙を貼りました。\n《青溪日報》にもその貼り紙が載っていたと覚えています。あの日彼女が着ていた服が書かれていました。十五年もたったので、覚え間違えていないか心配です。\n県の新聞資料館で調べてもらえませんか。名前はまだ私から言いません。貼り紙に書かれた服装が、写真の少女と合っているか見てください。もし合っていたら、貼り紙の名前をメッセージで送ってください。お願いできますか。"},
 {id:'m1',stage:1,from:"许愿",subject:"あの少女を、私は知っています",date:'2014-09-19 20:12',body:"こんにちは。昨日掲示板で管理人を探した许愿です。周さんから、あなたが何枚かの写真を照合してくれたと聞きました。\n黄色いワンピースを着た少女は林小满といいます。私たちは红星小学で同じクラスでした。1999年の夏に彼女が行方不明になったとき、まだ九歳でした。ところが、あなたたちのあの夫婦の写真は1987年に撮られたもので、そのとき私たちは二人ともまだ生まれていませんでした。\n私は子どものころ児童養護施設で暮らしていました。小满はよく私を家に連れて行ってご飯を食べさせてくれました。彼女のお母さんは林美琴といい、小满がいなくなった後も、毎週私に会いに来てくれました。数年後、養子縁組の手続きをして、私も小满にならって彼女をお母さんと呼ぶようになりました。\nお母さんは昨年亡くなりました。彼女が当時駅に貼った人探しの貼り紙を見つけ出しました。そこには、あの日の小满の服装が書かれています。\n家のアルバムから集合写真も一枚抜き出しました。1998年の秋の遠足で、学校が顾さんに頼んで撮ってもらったもので、二枚現像して、私と小满が一枚ずつ持っていました。今日、私の分を周さんのスタジオへ持って行き、照合しやすいよう画像資料にスキャンしてもらいました。付けられた番号は B-0218 です。右側で髪を三つ編みにしているのが私です。私が見間違えていないか、見てもらえますか。\nお母さんはずっと小满の部屋をそのまま残し、ベッドのそばの布人形さえ動かさせませんでした。彼女が戻ってきて扉を開けたとき、すぐに自分の家だと分かるように、と言っていました。\n人探しの貼り紙のほかに、遺品を整理したときに書き写した捜索の記録も添えました。読めば、お母さんがこの何年ものあいだ、どれほど多くの場所へ行ったか分かります。中には家庭のことも含まれているので、手紙の中だけにとどめて、掲示板には貼らないでください。"},
 {id:'m2',stage:2,from:"许愿",subject:"あの日、私たちは映画館へ行った",date:'2014-09-20 18:33',body:"その年、石桥村は移転することになり、学校は私たちを古い家々を見に連れて行きました。引率は陈秀兰先生でした。\nあの日、私たちのクラスは朝早く慌ただしく出発しました。みんな普段からよく一緒に遊ぶ友達が何人かいたので、村に着いてからも三人、四人と固まって過ごしていました。\nあの日の午後、私たち数人はほかのクラスメートから離れて、村の古い映画館へ行きました。私が離れたとき、小满はまだ舞台の裏のあの扉の中にいました。あの人は、扉を開けると私に約束していました。\nその後、陈先生は小满を見つけたと言いました。私はずっと、帰り道で小满と一言でも話した人がいたら、教えてほしいと願っていました。\nお母さんは後で学校へ行き、帰りの人数を確認し、事件の翌日にクラスメートたちが話した行動の様子も記録しました。その記録を整理して、手紙に添えました。\nあの日は大雨でした。県の新聞には後で石桥村のことが載りました。地元の過去記事で探してみてください。"},
 {id:'reply2',stage:2,from:"许愿",subject:"あの扉",date:'2014-09-21 08:16',body:"彼女だ。\n顾晓芸。\n十五年たっても、あの扉の前に立っていた彼女の姿を覚えている。\n今回は、お母さんが残したノートをもとに、私がこの目で見たこと、晓芸が言ったこと、そして陈先生が後でみんなに話したことを整理した。読んでみてほしい。"},
 {id:'m3',stage:3,from:"周启明（管理人）",subject:"ブリキ箱の中のネガ",date:'2014-09-24 20:45',body:"许愿が送ってきた問い合わせの概要を読んで初めて、顾さんもあの日石桥村へ行っていたことを知った。许愿が写真を一枚送ってきた。林美琴は生前、ずっとそれを居間に置いていた。\nまず帰校写真 X-0001 を開いて、資料フォルダに収めてください。小满のワンピースの裾と、その背後にある校門や木の枝をよく見てください。それから手紙に添えた保存概要を読めば、彼女の母親がなぜずっと、小满が県城に戻ったと信じていたのか分かります。\n红星照相馆を引き取った日に撮った写真を、もう一度見返しました。\n店の奥には窓のない小さな部屋があり、顾さんが以前写真を現像していた暗室でした。引き伸ばし機を運んだとき、棚の下でブリキのクッキー缶に触れました。蓋には「現像するな」と書かれていました。中のネガはすでに現像されていました。そのときは、保存用にスキャンするくらい構わないだろうと思い、ほかのネガと一緒に番号を付けました。\n今日、台帳をさかのぼって調べたところ、ご近所の方が子どもが増えていると言った写真は、すべてこの缶から出たものでした。缶を開けたときの写真と、ここ数日、機材を替えて再確認した結果を、手紙に添えた整理記録に入れました。\n片づけのときに何気なく撮った現場の画像を索引に整理しました。紙袋の日付はとっくに読めなくなっていて、フィルムの番号だけが残っています。顾さんはいつも帳簿を付けていたので、作業台の上から手がかりが見つかるかもしれません。\n照合ツールを公開しました。役に立つネガのコマを見つけたら保存してください。帰校写真を下絵にして、重ねる画像を替えて、人物と背景をそれぞれ照合し、それらが本当はどこから来たのか確かめてください。"},
 {id:'m4',stage:4,from:"许愿",subject:"約束を思い出した",date:'2014-10-10 00:16',body:"あの日、あなたが照合を終えたあと、周師匠が付き添ってくれて、ネガと母が残した写真を公安局へ届けました。昨日、担当の捜査員から電話がありました。聞き漏らすのが怖くて、電話を切ってすぐに書き留め、周師匠にも確認してもらいました。調査の進展を同封します。あなたにも結果を知ってほしいのです。\nあの日、小満はそもそも県城に戻っていなかったそうです..\n母は十四年間探し続けました。遠出の前にはいつも、居間のあの写真を一度見ていました。\n今夜、またサイトを開きました。小満はまだいます。あの集合写真を何度も見返して、彼女が誰を見ているのか分かろうとしています。あの『三人家族』を、もう一度見てもらえますか？\nふと、あの夏のことを思い出しました。母が、工場からボーナスが出たら紅星照相館へ連れて行って家族写真を撮ろうと言ったことを。小満は座る場所まで決めていました。私が端に座って彼女の隣、彼女が真ん中だと言って。\nあれが、私の人生で最初の家族写真になるはずでした。"},
 {id:'m5',stage:5,from:"周启明（管理人）",subject:"未完成の写真",date:'2014-10-11 22:20',body:"許愿が今日、紅星照相館で撮った林美琴の個人写真を持ってきました。十五年前に撮れなかった家族写真を補ってほしい、と彼女は言いました。\nこの個人写真を C-0388 と編号しました。許愿は、秋の遠足の集合写真に写る幼い頃の自分を使いたいそうです。背景は、顧師匠の見本写真の中から、当時店にあったあの長椅子を見つけました。後ろには山水が描かれています。\n小満はどの写真を使うのかと聞くと、彼女は「真ん中は彼女のために空けておいて」と言いました。\n作業台の準備はできています。この三つの素材を選んで、プレビューしてからサイトにアップロードするのを手伝ってください。"}
];
const guest=[
 ["青渓老陳",'2014-09-14 10:23',"管理人さん、ありがとうございます。両親の若い頃の写真が見つかりました。保存状態もかなり良いです。",'p87'],
 ["小城の阿琴",'2014-09-15 16:02',"この結婚写真は私の叔母の家のです！左側の子どもですが、家族に聞いても誰も知りません。",'p94'],
 ["游客_0917",'2014-09-17 21:46',"0087の右側は現像に失敗したのでしょうか？画面を明るくして、やっと少し輪郭が見えました。",'p87'],
 ["周启明",'2014-09-17 22:10',"ご連絡ありがとうございます。「三人家族」として登録されたあの写真もおかしいので、ライトボックス下のネガとスキャン画像を残しておきました。",'p96'],
 ["青渓の昔話",'2014-09-17 23:48',"石桥村は子どもの頃に行ったことがあります。今はもうダム湖の底に沈んでいます。",'village'],
 ["许愿",'2014-09-18 23:12',"管理人様、こんにちは。ご連絡できますか？私にとってとても大切な写真があります。",'']
];
const titles={guest:"写真の心当たり掲示板",compare:"ネガ重ね合わせ照合記録",...Object.fromEntries(photos.map(p=>[p.id,p.code+' '+p.title])),...Object.fromEntries(docList.map(d=>[d.id,d.title])),...Object.fromEntries(mails.map(m=>[m.id,m.subject]))};
const navs=[['home',"サイトトップ"],['gallery',"映像アーカイブ"],['archives',"地域の古いニュース"],['guest',"掲示板"],['mail',"サイト内メール"],['investigate',"調査ノート"]];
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
 if(!p)return "<div class=\"shot no-photo\">映像を読み込めませんでした</div>";
 if(p.id==='fake')return composite(extra);
 if(!S.ending&&['p87','p94','p96'].includes(p.id)){
 let base=p.id==='p87'?'sheetC':'sheetD',pos=p.id==='p87'?'0% 100%':p.id==='p94'?'0% 0%':'100% 0%';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot spirit '+base+' '+p.id+' '+extra+'" style="background-position:'+pos+'"><i class="apparition sheetA" style="background-position:'+p.x+'% 0%"></i></div>'
 }
 if(S.ending&&p.id==='p87')return "<div role=\"img\" aria-label=\"復元された夫婦の集合写真\" class=\"shot sheetC "+extra+'" style="background-position:0% 100%"></div>';
 if(S.ending&&(p.id==='p94'||p.id==='p96'))return "<div role=\"img\" aria-label=\"復元後の古い写真\" class=\"shot sheetD "+extra+'" style="background-position:'+(p.id==='p94'?'0%':'100%')+' 0%"></div>';
 return '<div role="img" aria-label="'+esc(p.title)+'" class="shot sheet'+p.sheet+' '+extra+'" style="background-position:'+p.x+'% '+p.y+'%"></div>';
}
function composite(extra=''){return '<div class="composite '+extra+"\"><div class=\"shot sheetB\" style=\"background-position:100% 0%\"></div><span class=\"bannerText\">紅星小学夏休み社会実践隊の帰校を歓迎します</span><div class=\"shot sheetB personLayer\" style=\"background-position:0% 0%\"></div></div>"}
function panel(title,body,right=''){return '<section class="panel"><div class="bar">'+title+(right?'<span class="meta">'+right+'</span>':'')+'</div><div class="pad">'+body+'</div></section>'}
function btn(action,id,label,cls=''){return '<button class="'+cls+'" data-action="'+action+'" data-id="'+id+'">'+label+'</button>'}
function tile(p){return '<div class="tile"><button data-action="photo" data-id="'+p.id+'">'+shot(p)+'<span class="name">'+esc(p.year+"年 · "+p.title)+'</span></button><span class="meta">'+p.code+' '+(S.seen.includes(p.id)?"<span class=\"noted\">既読</span>":'')+'</span></div>'}
function docRow(d){return '<li><span class="date">'+d.date+'</span>'+dLink(d.id,d.title)+' <span class="meta">['+d.category+']</span></li>'}
function renderStart(){
 const resume=S.started;
 $('#app').innerHTML='<main class="start"><div class="startFrame"><div class="startPhoto">'+shot(byId('p94'),'coverPic')+"<div class=\"startSeal\">紅星照相館 · アーカイブ映像 / 1994</div></div><div class=\"startText\"><div class=\"kicker\">ウェブ怪異推理ゲーム</div><h1>現像するな</h1><p>2014年、浙江・青渓。十三年前に閉店した写真館が取り壊されようとしている。若いカメラマンが、残された古いネガをスキャンし、地方公益サイト《青渓旧影》にアップロードした。</p><p>しかし住民たちは、数年離れた古い写真の中に、同じ見知らぬ少女が立っていることに気づいた。</p><p class=\"tagline\">あなたは、管理人のアーカイブ整理を手伝う匿名の訪問者です。写真と掲示板を閲覧し、古いニュースを検索し、手がかりを確認して、調査ノートに推理を提出してください。進行状況はこのブラウザに保存されます。</p>"+btn('start','',resume?"調査を続ける":"青渓旧影に入る")+(resume?btn('restart','',"最初からやり直す",'alt'):'')+"<div class=\"fine\">オリジナルのフィクションです · 子どもの失踪、死、軽い怪異要素を含みます · 突然の驚かし（Jump Scare）はありません<br>パソコンのブラウザでの体験をおすすめします。<div style=\"margin-top:22px;border-top:1px solid #4b4d41;padding-top:12px;font-size:13px;line-height:1.8;color:#8f8c78\"><b>AI利用について</b><br>本作の制作過程ではAIツールを補助的に使用しました（プログラム、文案の推敲、繁体字・日本語翻訳など）。最終的な内容は作者が確認しています。</div></div></div></div></main>";
}
function sideBar(){
 const unread=mails.filter(m=>isOpen(m)&&!S.seen.includes(m.id)).length;
 let st=stages[S.stage],count=S.noted.length, percent=Math.round(S.stage/6*100),need=[];
 return panel("調査の進捗",'<div class="step">'+esc(st.name)+'</div><div class="meter"><div style="width:'+percent+'%"></div></div><div class="statusline">'+S.stage+" / 6 件の調査が完了</div><p>"+esc(st.desc)+'</p>'+(need.length?'<p class="meta '+(need.every(x=>S.seen.includes(x))?'readOK':'')+"\">必要な資料は既読："+need.filter(x=>S.seen.includes(x)).length+' / '+need.length+'</p>':'')+btn('nav','investigate',S.stage===6?"調査結果を見る":"調査ノートを開く",'sideBtn')+(S.stage<6?btn('hint','',"ヒントを見る",'sideBtn'):'')+(hintOpen&&st.hint?'<div class="hint">'+esc(st.hint)+'</div>':''),"ローカルセーブ")
 +panel("サイト内検索",'<form id="searchForm" class="searchrow"><input name="q" value="'+esc(searchTerm)+"\" placeholder=\"名前 / 年 / 場所\" aria-label=\"検索キーワード\"><button type=\"submit\">検索</button></form><div class=\"meta\" style=\"margin-top:7px\">公開アーカイブ内のキーワードを検索します。</div>")
 +panel("マイ資料フォルダ","<p>保存済み <b>"+count+"</b> 件の資料</p>"+btn('nav','notes',"保存した証拠を見る",'sideBtn')+"<p class=\"meta\">写真やアーカイブの詳細で「資料フォルダに入れる」をクリックしてください。</p>")
 +panel("サイト内のお知らせ",'<ul class="list"><li>'+navLink('mail',"サイト内メール")+' <span class="newtag'+(unread?' unread':'')+'">'+unread+" 通の未読</span></li><li>"+dLink('reservoir',"ダム秋冬点検のお知らせ")+'</li><li>'+navLink('guest',"写真の心当たりメッセージ")+'</li></ul>');
}
function render(){
 if(page==='door'){$('#app').innerHTML=doorView();return}
 if(page==='story'){$('#app').innerHTML=storyView();return}
 if(page==='start'){renderStart();return}
 const label=navs.find(n=>n[0]===page)?.[1]||({lab:"調査作業台",photo:"映像詳細",doc:"アーカイブ詳細",message:"手紙詳細",notes:"資料フォルダ",search:"検索結果",compare:"映像照合",family:"家族写真作業台",ending:"アーカイブへの保存"}[page]||"サイトトップ");
 let main=({lab:labView,home:homeView,gallery:galleryView,archives:archivesView,guest:guestView,mail:mailView,message:messageView,photo:photoView,doc:docView,investigate:investigateView,search:searchView,notes:notesView,compare:compareView,family:familyView,ending:endingView}[page]||homeView)();
 $('#app').innerHTML='<main class="browser"><div class="toolbar"><span class="browser-icon">◀</span>'+btn('back','',"戻る")+btn('refresh','',"更新")+"<span>アドレス</span><div class=\"address\">http://qingxi-oldphoto.example/"+esc(page)+'.html</div>'+btn('nav','home',"トップ")+"</div><header class=\"mast\"><div><h1>青渓旧影</h1><div class=\"sub\">青渓の過去を残し、写真の中のあなたを探す。</div></div><div class=\"right\"><span class=\"mark\">地方映像アーカイブ</span><p class=\"compact\">サイト開設：2014年9月<br>紅星照相館歴史写真整理プロジェクト</p></div></header><nav class=\"nav\">"+navs.map(([id,n])=>'<button class="'+(page===id?'active':'')+'" data-action="nav" data-id="'+id+'">'+n+(id==='mail'&&mails.some(m=>isOpen(m)&&!S.seen.includes(m.id))?" <span class=\"mailDot\" aria-label=\"未読のサイト内メールがあります\">●</span>":'')+'</button>').join('')+"</nav><div class=\"ticker\"><span>現在地："+esc(label)+"</span><span>アーカイブ日付：2014年"+(["9月17日","9月19日","9月20日","9月24日","10月10日","10月11日","12月22日"][S.stage])+'</span></div><div class="layout"><div class="main">'+main+'</div><aside class="side">'+sideBar()+'</aside></div><footer class="foot"><div class="footerlinks">'+btn('startscreen','',"ゲーム開始画面に戻る",'link')+'　|　'+btn('restart','',"この端末のセーブを削除",'link')+"</div>青渓旧影 © 2014　本サイトはフィクションの公益映像アーカイブサイトです。<br>アクセス数：<span class=\"num\">"+String(2847+S.visits).padStart(6,'0')+"</span>　　《現像するな》</footer></main>";
}
function homeView(){
 const archive=photos.filter(isOpen);let features=S.stage===6?[byId('p87'),byId('village'),byId('street')]:archive.slice(0,7);
 let notice="<div class=\"notice\"><strong>本サイトのお知らせ</strong>　2014-09-12<p style=\"margin-top:7px\">紅星照相館の第一期の古い写真のデジタル整理が完了しました。青渓市民の皆様の引き取りを歓迎します。写真の人物をご存じの方は、掲示板でご連絡ください。"+dLink('notice',"全文を読む")+'</p></div>';
 if(S.ending)notice="<div class=\"notice\"><strong>映像アーカイブは保存されました</strong><p>この数か月間、ご協力いただいた訪問者の皆様に感謝いたします。"+navLink('ending',"最後の家族写真を見る")+'</p></div>';
 return notice+panel("最新アップロード写真",'<div class="gallery">'+features.map(tile).join('')+"</div><div class=\"stageFooter\"><span class=\"meta\">資料番号順に閲覧</span>"+navLink('gallery',"すべての映像を見る")+'</div>',"红星照相馆")+panel("最新の名乗りコメント",guest.slice(0,4).map(g=>'<div class="comment"><span class="author">'+g[0]+'</span> <span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],"写真 "+byId(g[3]).code):'')+'</div>').join('')+'<p class="compact" style="margin-top:10px">'+navLink('guest',"掲示板へ入る")+'</p>')+panel("地域の古いニュース",'<ul class="list">'+docList.filter(isOpen).filter(publicDoc).filter(d=>d.id!=='notice').slice(-5).reverse().map(docRow).join('')+'</ul>');
}
function galleryView(){
 let list=photos.filter(isOpen).filter(p=>filter==='all'||p.cat===filter);
 return panel("映像アーカイブ",'<div class="actions" style="margin-bottom:13px">'+[['all',"すべて"],["ポートレート","人物 / 家族写真"],["街並み","路地 / 村"],["学校","学校行事"]].map(([id,label])=>btn('filter',id,label,filter===id?'step':'')).join('')+'</div><div class="gallery">'+list.map(tile).join('')+"</div><div class=\"meta\" style=\"margin-top:13px\">全 "+list.length+" 枚。写真をクリックすると拡大画像と名乗り記録が見られます。</div>"+(S.stage>=3&&S.stage<6?'<hr class="line">'+btn('nav','compare',"映像照合ツールへ入る"):'')+(S.stage>=5?'<hr class="line">'+btn('nav',S.ending?'ending':'family',S.ending?"最後の家族写真を見る":"家族写真ワークベンチを開く"):''));
}
let sortDir=0;
function archivesView(){let docs=docList.filter(isOpen).filter(publicDoc);if(sortDir)docs.sort((a,b)=>sortDir*a.date.localeCompare(b.date));return (S.stage>=1?paperLink():'')+panel("地元の旧聞とお知らせ",btn('sort','',sortDir===0?"時系列順":sortDir===1?"時間 ↑ 古い順":"時間 ↓ 新しい順")+'<ul class="list">'+docs.map(docRow).join('')+'</ul>',"全 "+docList.filter(isOpen).filter(publicDoc).length+" 件")}
function guestView(){seen('guest');return panel("写真の心当たり掲示板",guest.map(g=>'<div class="comment"><span class="author">'+esc(g[0])+'</span>　<span class="meta">'+g[1]+'</span><div class="body">'+esc(g[2])+'</div>'+(g[3]?pLink(g[3],"関連写真 "+byId(g[3]).code):'')+'</div>').join('')+(S.stage>=1?"<div class=\"comment\"><span class=\"author\">许愿</span><div class=\"body\">たった今、サイト内メールを送りました。よろしくお願いします。</div>"+navLink('mail',"サイト内メール")+'</div>':'')+'<div class="stageFooter">'+btn('note','guest',S.noted.includes('guest')?"資料フォルダに収録済み":"資料フォルダに収める")+"<span class=\"meta\">コメント内容は物語上の資料です。訪問者は実際にコメントを送信できません。</span></div>","2014年9月")}
function mailView(){return panel("サイト内メール","<table class=\"table\"><thead><tr><th>状態</th><th>件名</th><th>差出人</th></tr></thead><tbody>"+mails.filter(isOpen).map(m=>'<tr><td>'+(!S.seen.includes(m.id)?"<b class=\"newtag\">新着メール</b>":"既読")+'</td><td><button class="link" data-action="mail" data-id="'+m.id+'">'+esc(m.subject)+'</button><br><span class="meta">'+m.date+'</span></td><td>'+esc(m.from)+'</td></tr>').join('')+'</tbody></table>')}
function messageView(){let m=mailById(activeDoc);if(!isOpen(m))return panel("サイト内メール","<div class=\"locked\">この手紙はまだ届いていません。</div>");seen(m.id);return panel("サイト内メール詳細",'<div class="msghead">'+esc(m.subject)+"<div class=\"meta\">差出人："+esc(m.from)+'　'+m.date+'</div></div><div class="message">'+esc(m.body).replace("掲示板",navLink('guest',"掲示板")).replace('B-0218',pLink('outing',"B-0218《秋の遠足の記念写真》")).replace("母校訪問写真 X-0001",pLink('fake',"母校訪問写真 X-0001")).replace("照合ツール","<a href=\"#compare\" data-action=\"nav\" data-id=\"compare\">照合ツール</a>")+'</div>'+letterLinks(m.id)+'<ul class="list">'+(attachments[m.id]||[]).map(id=>docRow(docById(id))).join('')+'</ul><div class="stageFooter">'+btn('note',m.id,S.noted.includes(m.id)?"資料フォルダに収録済み":"資料フォルダに収める")+navLink('mail',"受信箱に戻る")+'</div>')}
function photoView(){
 let p=byId(activeDoc);if(!isOpen(p))return panel("映像詳細","<div class=\"locked\">この映像はまだ公開されていません。</div>");seen(p.id);
 return panel("映像詳細 · "+p.code,photoIntro(p.id)+"<div class=\"photoDetail\"><div class=\"photobox\" id=\"photoZoom\" title=\"ホイールまたは2本指でズーム、拡大後は押したままドラッグ\">"+shot(p)+'</div><div class="tools">'+btn('zoom','out',"縮小")+'<output class="meta">100%</output>'+btn('zoom','in',"拡大")+btn('zoom','reset',"リセット")+btn('full',p.id,"拡大表示")+((['original','fake','outing'].includes(p.id)||(!S.ending&&['p87','p94','p96'].includes(p.id)))?"<label class=\"meta taskLabel\">明るさ <input id=\"brightness\" type=\"range\" min=\"70\" max=\"175\" value=\"100\" aria-label=\"写真の明るさ\" style=\"width:110px\"></label>":'')+"<small>ホイールでズーム、押したままドラッグして表示</small></div><h2 class=\"compact\">"+esc(p.title)+"</h2><div class=\"infoLine\"><span>撮影年</span><span>"+p.year+"</span></div><div class=\"infoLine\"><span>資料番号</span><span>"+p.code+'</span></div><div class="captiontext">'+esc(p.desc)+'</div>'+(p.comment?"<div class=\"notice\" style=\"margin-top:10px\"><strong>名乗り記録</strong><div>"+esc(p.comment)+'</div></div>':'')+'<div class="stageFooter">'+btn('note',p.id,S.noted.includes(p.id)?"資料フォルダに収録済み":"資料フォルダに収める")+navLink('gallery',"映像資料に戻る")+'</div></div>')
}
function docView(){let d=docById(activeDoc);if(!isOpen(d))return panel(publicDoc(d)?"アーカイブ詳細":"サイト内メール · 非公開添付","<div class=\"locked\">この資料はまだ公開されていません。</div>");seen(d.id);let ph=byId(d.photo);
 return panel(publicDoc(d)?"アーカイブ詳細":"サイト内メール · 非公開添付",'<article class="doc"><div class="case-title">'+esc(d.category)+'</div><h2>'+esc(d.title)+'</h2><div class="meta">'+d.date+"　抜粋 / デジタル資料</div>"+(d.photo==='rain'?"<figure class=\"rain\"><img src=\"assets/rain.webp\" alt=\"暴雨の中、石桥村の映画館入口に立入禁止の札が立てられている\"><figcaption>7月17日、石桥村の旧映画館前。　本紙記者撮影</figcaption></figure>":ph?'<div class="docimg">'+shot(ph)+'<div class="meta">'+(isOpen(ph)?pLink(ph.id,"元の映像を見る"):"保存資料写真")+'</div></div>':'')+d.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'<p class="signature">'+esc(d.sign||"青渓旧影資料班")+'</p>'+docExtra(d.id)+"<p class=\"source\">本資料はゲーム内の架空の資料です。</p></article><div class=\"stageFooter\">"+btn('note',d.id,S.noted.includes(d.id)?"資料フォルダに収録済み":"資料フォルダに収める")+(publicDoc(d)?navLink('archives',"資料目録に戻る"):navLink('mail',"受信箱に戻る"))+'</div>')
}
function searchView(){
 let q=searchTerm.trim().toLowerCase(); let ds=docList.filter(isOpen).filter(publicDoc).filter(d=>q&&[d.title,d.category,d.date,...d.keys].some(x=>x.toLowerCase().includes(q))),ps=photos.filter(isOpen).filter(p=>q&&[p.title,p.code,String(p.year),p.desc].some(x=>x.toLowerCase().includes(q)));
 return panel("資料検索結果","<p>キーワード：<b>"+esc(searchTerm||"（空）")+"</b>　"+(ds.length+ps.length)+" 件の記録が見つかりました。</p>"+(ds.length?'<ul class="list">'+ds.map(docRow).join('')+'</ul>':'')+(ps.length?'<ul class="list">'+ps.map(p=>'<li>'+pLink(p.id,p.code+' · '+p.year+"年 · "+p.title)+'</li>').join('')+'</ul>':'')+(!ds.length&&!ps.length?"<div class=\"notice\">関連する公開資料は見つかりませんでした。写真に写っている氏名、年、または場所で試してみてください。</div>":''));
}
function notesView(){return freeNotes()+panel("マイ資料フォルダ",S.noted.length?'<ul class="list">'+S.noted.map(id=>"<li><span class=\"tag\">収蔵済み</span> "+(byId(id)?pLink(id,titles[id]):docById(id)?dLink(id,titles[id]):mailById(id)?btn('mail',id,esc(titles[id]),'link'):navLink(id, titles[id]||id))+'</li>').join('')+'</ul>':"<p>まだ資料を収蔵していません。写真または資料ページで「資料フォルダに収める」をクリックしてください。閲覧済み資料も推理の提出に使えます。</p>")}
function investigateView(){
 if(S.stage<4)return notebook();
 let st=stages[S.stage];
 if(S.stage===6)return panel("調査ノート","<div class=\"success\">すべての調査が完了しました。</div><ul class=\"list\">"+stages.slice(0,6).map(s=>'<li>✓ '+esc(s.name)+'</li>').join('')+'</ul><p>'+navLink('ending',"最終資料を見る")+'</p>');
 let complete=st.need.every(id=>S.seen.includes(id));
 let options=st.options?.map((o,i)=>'<label class="choice"><input type="radio" name="answer" value="'+i+'" '+(lastOptions.answer===String(i)?'checked':'')+'> '+esc(o)+'</label>').join('');
 let ev=Array.from(new Set([...S.seen,...S.noted])).filter(id=>titles[id]&&id!=='compare'&&(!stages.slice(0,S.stage).some(x=>x.evidence?.includes(id))||stages.slice(S.stage).some(x=>x.evidence?.includes(id))));
 const select=(name)=>'<select name="'+name+"\" required><option value=\"\">閲覧済みの証拠品を選択してください</option>"+ev.map(id=>'<option value="'+id+'" '+(lastOptions[name]===id?'selected':'')+'>'+esc(titles[id])+'</option>').join('')+'</select>';
 return panel("調査ノート · "+st.name,'<p class="taskNote">'+esc(st.desc)+'</p>'+(S.stage<5?'<hr class="line"><form id="deduce"><h3>'+esc(st.question)+'</h3>'+options+"<div class=\"formgrid\"><div class=\"formline\"><label>結論を支持する証拠（一）</label>"+select('ev1')+"</div><div class=\"formline\"><label>結論を支持する証拠（二）</label>"+select('ev2')+'</div>'+(st.evidence.length===3?"<div class=\"formline\"><label>結論を支持する証拠（三）</label>"+select('ev3')+'</div>':'')+'</div>'+(error?'<div class="error">'+esc(error)+'</div>':'')+"<div class=\"stageFooter\"><button type=\"submit\">推理を提出する</button><span class=\"meta\">"+(complete?"<span class=\"readOK\">資料はすべて閲覧済みです。提出できます。</span>":"まだ確認されていない手がかりがあります。")+'</span></div></form>':"<hr class=\"line\"><p>母と许愿の古い写真を、同じ一枚の映像に戻す。</p>"+btn('nav','family',"写真合成ワークベンチへ入る")))+panel("調査記録",'<div class="stageList">'+stages.slice(0,6).map((t,i)=>'<div class="'+(i<S.stage?'done':i===S.stage?'current':'pending')+'">'+(i<S.stage?'✓ ':i===S.stage?'■ ':'□ ')+esc(i<=S.stage?t.name:"まだ開放されていません")+'</div>').join('')+'</div>');
}
function compareView(){return S.stage>=3?bench():panel("映像照合","まだ開放されていません。")}
let familySelections={mother:'',girl:'',backdrop:''}, familyDraft=false;
function familyView(){
 if(S.ending)return endingView();
 if(S.stage<5)return panel("ワークベンチ","<div class=\"locked\">まだ開放されていません。</div>");
 const st=stages[5];
 if(familyDraft)return panel("写真合成ワークベンチ","<p>合成プレビュー。真ん中の位置はまだ埋められていません。</p><div class=\"endingPhoto\"><div class=\"shot sheetC\" style=\"background-position:0% 0%\"></div></div><div class=\"endingText\"><p>许愿：これでいい。その場所には、もう別の写真を入れなくていい。</p></div><div class=\"stageFooter\">"+btn('familyedit','',"調整し直す")+btn('uploadfamily','',"写真《家族写真》をアップロードする")+'</div>');
 const pick=(name,caption,opts)=>'<div class="formline"><label>'+caption+'</label><select name="'+name+"\" required><option value=\"\">選択してください</option>"+opts.filter(([id])=>S.seen.includes(id)).map(([id,label])=>'<option value="'+id+'" '+(familySelections[name]===id?'selected':'')+'>'+label+'</option>').join('')+'</select></div>';
 return panel("写真合成ワークベンチ","<div class=\"notice taskNote\">许愿は、写真の中の彼女たちが十五年前の姿のままであることを望んでいます。红星照相馆由来の映像素材を選び、真ん中の位置は空けておいてください。</div><div class=\"gallery\">"+[byId('mother'),byId('outing'),byId('backdrop')].map(tile).join('')+'</div><form id="familyform">'+pick('mother',"左側の人物",[['mother',"C-0388 林美琴（1999年）"],['p87',"A-0087 夫婦の記念写真"]])+pick('girl',"右側の人物",[['outing',"B-0218 秋の遠足：许愿（1998年）"],['p96',"A-0241 一家三人"]])+pick('backdrop',"写真館の背景セット",[['backdrop',"C-0402 山水の背景"],['gate',"B-0323 红星小学の校門"]])+"<div class=\"formline\"><label>中央の位置</label><select disabled><option>空欄</option></select></div>"+(error?'<div class="error">'+esc(error)+'</div>':'')+"<button type=\"submit\">合成プレビューを生成</button></form>");
}
function endingView(){
 if(!S.ending)return panel("アーカイブへの保存","<div class=\"locked\">最後の写真はまだアップロードされていない。</div>");
 return panel("映像アーカイブ · 家族写真","<div class=\"endingPhoto\"><div class=\"shot reunion\" role=\"img\" aria-label=\"林美琴、小满と许愿の家族写真\"></div></div><div class=\"endingText\"><h2>家族写真</h2><div class=\"meta\">撮影日：未記入　番号：未割り当て</div><hr class=\"line\"><p>翌朝、周启明はウェブサイトを開いた。<br>空欄だった場所に、薄黄色のワンピースを着た小さな女の子が現れていた。</p><p>彼女は母親と许愿の間に座っていた。<br>今度こそ、彼女はようやくカメラを見つめていた。</p><p>それ以来、古い写真の中の異常は二度と現れなかった。</p><hr class=\"line\"><p>2014年の冬、石桥村の旧跡の一部が水面に姿を現した。調査員たちは映画館跡で遺骨を発見し、それが林小满であることを確認した。许愿は彼女を母親の墓のそばに埋葬し、一枚の写真を残した。</p><p><strong>それは十五年遅れで撮られた家族写真だった。</strong></p><div class=\"endcredit\">『現像するな』　完<br>オリジナル・フィクションの心霊推理ゲーム</div><section class=\"aftergame\"><div class=\"epilogue\">本編完結　·　現在公開中</div><p>今回の調査への参加に感謝する。物語の背景をすべて知るために、原作小説を読むことをおすすめする。</p>"+btn('nav','story',"<b>原作小説『現像するな』を読む</b><small>全九章　·　一九九九年の夏へ戻る　›</small>",'novelGate')+"<button type=\"button\" class=\"doorGate\" disabled><small>続 編　 /　 も う 一 つ の ア ー カ イ ブ</small><strong>門　の外</strong><span>開発中、お楽しみに</span></button></section><div style=\"margin:18px auto 4px;max-width:420px;border:1px solid #c9c4a8;background:#faf6e9;padding:14px 18px;line-height:2;font-size:16.8px\">Bilibiliアカウント検索 <b>Petrichor-05</b><br>QQ公式グループ：<b>528308708</b><br>小紅書ID：<b>1099784082</b></div><div class=\"actions\" style=\"justify-content:center;margin-top:15px\">"+dLink('recovery',"続く調査アーカイブを見る")+navLink('gallery',"映像アーカイブを再訪する")+'</div></div>');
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
 $('#modal-body').innerHTML='<div class="modalHead"><b>'+esc(p.code+' '+p.title)+"</b><button data-action=\"close\">閉じる</button></div><div class=\"photobox\" id=\"fullZoom\">"+shot(p)+'</div><div class="tools">'+$('.photoDetail .tools').innerHTML.replace('id="brightness"','id="fullBright"')+'</div>';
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
 if(a==='restart'){if(confirm("この端末の調査の進行状況を消去して、最初からやり直しますか？")){clearTimeout(endTimer);S=fresh();save();run=Date.now();depth=0;sortDir=0;familyDraft=false;familySelections={mother:'',girl:'',backdrop:''};lastOptions={};overlay=0;go('start','',false)}}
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
  if(!st.need.every(x=>S.seen.includes(x))){error="まだ確認できていない手がかりがある。調査を続けてほしい。行き詰まったら右側のヒントをクリックできる。";render();return}
  if(Number(fd.get('answer'))!==st.correct||fd.get('answer')===null){error="この結論はまだ成立しない。関連するアーカイブを見直してほしい。";render();return}
  const picked=st.evidence.map((_,i)=>fd.get('ev'+(i+1)));if(!st.evidence.every(x=>picked.includes(x))){error="結論は正しいかもしれないが、提出された証拠では直接裏付けられない。異なる関連資料を"+st.evidence.length+"点選んでほしい。";render();return}
  S.completed.push(S.stage);S.stage++;S.visits++;save();lastOptions={};go('mail');
 }
 if(e.target.id==='familyform'){
  familySelections=Object.fromEntries(fd);
  if(!stages[5].need.every(x=>S.seen.includes(x))||fd.get('mother')!=='mother'||fd.get('girl')!=='outing'||fd.get('backdrop')!=='backdrop'){error="许愿からの手紙をもう一度確認し、正しい映像を三つ選んでほしい。";render();return}
  familyDraft=true;error='';render()
 }
});
try{var __r=JSON.parse(sessionStorage.getItem('qingxi_route')||'null');sessionStorage.removeItem('qingxi_route');if(__r&&__r.page&&__r.page!=='start'&&S.started){page=__r.page;activeDoc=__r.activeDoc||''}}catch(e){}
if(new URLSearchParams(location.search).get('archive')==='1'){archivePreview=true;S={...S,started:true,stage:6,completed:[0,1,2,3,4,5],ending:true};page='ending'}
const __film=Number(new URLSearchParams(location.search).get('film'));if(__film>=28&&__film<=51){archivePreview=true;S={...S,started:true,stage:Math.max(S.stage,3),lab:{...(S.lab||{}),roll:__film,frame:1,pos:false}};page='lab';activeDoc='film'}
render();


const novel=[["一、石桥村", [[2, "1999年の夏、石桥村にはまだ引っ越していない老人たちが数人残っているだけだった。\n三年前、浙江省南西部の青溪县でダムの建設が始まった。ダムが完成して水が貯まれば、上流の渓谷にあるいくつかの村は水没することになる。石桥村も移転対象のリストに入っていた。\n今や、ダムの主要工事は完成間近だった。"], [4, "県城の红星照相馆は三十年以上続いていた。一寸の証明写真から、学校や工場、役所の集合写真まで、店主の顾长林は何でも引き受けた。県内の多くの人が結婚のときに彼に写真を撮ってもらい、数年後には子どもを連れて家族写真を撮りに戻ってきた。\n顾长林の妻、陈秀兰は红星小学で教鞭を執っていた。結婚して長くなる夫婦には、もうすぐ九歳になる顾晓芸という娘がいた。\n晓芸のクラスには同い年くらいの女の子が二人いた。一人は林小满、もう一人は许愿といった。"], [6, "小满が三歳の年、父親は労災で亡くなった。母親の林美琴は紡績工場の給料一つで、一人で彼女を育て上げた。林美琴は夜勤が多く、小满は早くから自分の世話を覚え、人を気遣うことも知っていた。\n许愿は県の児童養護施設で育った。口数が少なく、人との付き合い方がよく分からなかった。クラスには、両親がいないことを理由に彼女を仲間外れにする子もいた。自分から誘って遊ぼうとする子はほとんどおらず、小满はその数少ない一人だった。\nほどなく、二人は影のように離れなくなった。\n林美琴は许愿の身の上を知り、施設の許可を得て、よく彼女を家に招いて食事をさせた。祝日や年越しの時期には、许愿が泊まっていくこともあった。林家の暮らしは決して楽ではなかったが、林美琴のもとでは、二人の子はいつも同じように扱われた。\nその年の夏、林美琴は二人に約束した。今月のボーナスが入ったら、一緒に红星照相馆へ行って家族写真を撮ろう、と。"], [10, "その約束は、結局果たされることはなかった。"]]], ["二、失踪", [[12, "7月16日、红星小学の十八人の子どもたちが陈秀兰先生に連れられて石桥村へやって来た。\nこれは学校が企画した夏休みの社会体験学習だった。村の古い家々が残っているうちに子どもたちに見せ、移転前の石桥村の記録を残すためである。写真撮影のために同行したのは顾长林だった。\n午前中は何事もなく過ぎた。午後三時ごろ、顾长林はまだ引っ越していない数軒の家で、最後の家族写真を撮ることになっていた。陈秀兰は子どもたちに村の入り口付近でしばらく自由に遊ぶよう言い、撮影が終わったら一緒に県城へ帰ることにした。"], [14, "古い映画館を見に行こうと言い出したのは顾晓芸だった。\n小满と许愿は顔を見合わせ、うなずいた。\nその映画館は六〇年代に建てられ、かつては近隣のいくつかの村にとって唯一の娯楽施設だった。今では映写機は運び出され、座席は取り外され、配線まで跡形なく引き抜かれていた。三人の少女が中に入ると、そこにはがらんとした大ホールがあるだけだった。\n舞台の後ろでは、廃棄された書き割りが何枚か木の扉を塞いでいた。扉の向こうには狭くて急なコンクリートの階段があり、何段かは壊れていた。階段を下りると、かつて映画フィルムを保管していた地下の倉庫があり、中には誰も引き取り手のないがらくたがまだ山積みになっていた。"], [17, "顾晓芸は担任の娘で、他の子たちが自分の周りに集まることに慣れきっていた。以前、许愿は仲間外れにされるのを恐れて、晓芸の言うことにはたいてい従っていた。だが小满と仲良くなってからは、许愿も「いや」と言えるようになった。\n大人から見れば取るに足りない小さな出来事を、まだ九歳にもならない晓芸は一つひとつ小满のせいにして覚えていた。もともと小满のことがあまり好きではなかった彼女は、やがて许愿が小满に贈った誕生日プレゼントを見るだけでも腹が立つようになり、わざと壊してしまった。小满の文房具を隠したこともあれば、宿題のノートをこっそりゴミ箱に捨てたこともあった。"], [19, "その日の午後、二人の少女は映画館の中で口論になった。晓芸は小满がいつも持ち歩いていた小さな布袋をひったくると、振り返って階段の下へ投げ捨てた。\n袋の中には、母親からもらった小遣いと、去年の学校の秋の遠足のときに顾长林が小满と许愿を撮った写真が入っていた。\n小满は階段を下りて探しに行った。晓芸と许愿は入り口に残った。小满が倉庫に入ると、晓芸は木の扉を閉め、外から鉄の閂をかけた。暗い部屋にしばらく閉じ込めて、小满を怖がらせてやろうと思ったのだ。\n许愿が止めに入ると、晓芸は彼女を突き飛ばした。"], [22, "「扉を開けちゃだめ！　私が閉めたって言ったら、あんたが私の髪留めを盗んだってママに言って、もう二度と学校に来られなくしてやる！」"], [23, "许愿はそれ以上声を出せなくなった。\nしばらくして、村の入口で集合の笛が鳴った。晓芸は许愿に先に帰るよう言い、自分も帰る前に必ず小满を出してやると言った。许愿は信じるしかなかった。\n许愿が去ったあと、晓芸は一人で扉の外にしばらく立っていた。扉越しに、小满が泣いているのが聞こえた。何度も何度も扉を叩く音も。\n二度目の笛が鳴って、ようやく晓芸は映画館を離れた。\n去り際に何を考えていたのか、誰も知らない。あの鉄の閂を、彼女はついに外さなかった。"], [27, "午後四時二十分、生徒たちは次々に集合場所へ戻ってきた。陈秀兰は夫が撮影機材を片付けるのを手伝っていたため、班長に名簿で人数を数えさせた。班長は、林小满が戻っていないことに気づいた。"], [28, "许愿は自分から陈秀兰に、小满はまだ映画館にいて、顾晓芸が一緒に帰るのを待っていると告げた。小满が地下室に閉じ込められているとは、直接言い出せなかった。一つは先ほどの顾晓芸の脅しが怖かったから、もう一つは、顾晓芸は小满を脅かしているだけで、すぐに外に出してやるはずだと思っていたからである。"], [29, "「映画館のどこ？」陈秀兰が問い詰めた。\n许愿はうつむいた。「舞台の裏……顾晓芸が、そこで待っててって」\n「地下室」という言葉は、どうしても口に出せなかった。"], [34, "陈秀兰は许愿を集合場所に残し、自分は先に映画館へ探しに行こうとした。出かけようとしたちょうどそのとき、戻ってきた顾晓芸と出くわした。"], [35, "母親を前にして、顾晓芸は嘘をついた。"], [36, "「舞台裏の物置に閉じ込めたけど、もう扉を開けて出してあげた。布の鞄をなくしたって、映画館の近くで探してる」"], [37, "陈秀兰は、映画館の舞台裏に物を積み置く場所があることは知っていたが、その下に地下の貯蔵室があることは知らなかった。彼女は舞台裏と映画館の周囲を探して回ったが、小满は見つからなかった。"], [38, "その頃には顾长林も捜索に加わっていた。夫婦は二十分ほど探したが、小满はついに見つからなかった。"], [39, "空が次第に暗くなると、山間部では突然の大雨が降り出した。運転手は、暴雨で山道が崩れる前に急いで出発するよう急かした。陈秀兰は、まず運転手と夫に他の生徒たちを学校へ送らせ、自分は村に残って小满を探し続けることにした。"], [40, "その日の午後、車に乗って石桥村を離れた生徒は全部で十七人だった。\n五時十分、顾长林は学校の当初の予定どおり、学校に戻った子どもたちを集めて記念写真を撮った。\n写真には十七人の子どもが写っている。引率の陈先生も写っていない。"]]], ["三、嘘", [[43, "陈秀兰はまだ村で人を探していた。引っ越していない何人かの村人も手伝いに来てくれた。\n県の町では、雨粒が絶え間なく顾家の窓ガラスを叩いていた。晓芸は、ママが小满を見つけたかどうか分からず、考えれば考えるほど怖くなったが、自分がしたことをパパに言う勇気はなかった。\n夕方六時過ぎ、家の電話が鳴った。陈秀兰が村人の家の電話を借りてかけてきたのだ。顾长林が電話に出たとき、晓芸はすぐそばにいた。\n小满はまだ見つかっていないと父親が伝えるのを聞いて、晓芸はようやく、自分が小满を映画館の地下室に閉じ込めたことを認めた。\n帰るとき、扉を開けなかったことも。\n顾长林はすぐにそのことを、電話の向こうの妻に伝えた。"], [48, "陈秀兰は映画館へ駆け戻り、娘が言った場所で木の扉を見つけた。扉を開けた途端、下にはすでに深く水が溜まっているのが分かった。\n雨水は映画館の裏の斜面を伝って建物の中へ流れ込んでいた。映画館は長年使われておらず、排水設備はとっくに機能を失っていたため、水はすべて一番低い場所にある貯蔵室へ集まっていた。\n陈秀兰は懐中電灯の光をゆっくりと階段の下へ向けた。\n濁った水の中に、薄黄色のスカートの裾が一角だけ見えていた。\n彼女はそのスカートに見覚えがあった。\n林小满だった。\n少女は水の中に倒れ、ワンピースはすっかり濡れていた。微動だにせず、片手にはあの小さな布の鞄をなお固く握りしめていた。\n小满の額には、はっきりとした傷があった。そのすぐそばでは、コンクリートの階段が何段か欠けて崩れていた。\nおそらく彼女は、暗闇の中で階段を這い上がって入口へ戻ろうとしたものの、足を踏み外して落ちてしまったのだろう。頭を打って意識を失い、そのまま増え続ける水の中で溺れてしまった可能性が高い。"], [53, "彼女がいつ泣き止んだのか、誰も知らない。"], [54, "陈秀兰は小满を水から引き上げ、応急処置を試みた。小满は最後まで反応しなかった。\nそのとき、捜索を手伝ってくれた村人たちはすでにそれぞれ雨を避けて家に帰っており、映画館には彼女と小满だけが残っていた。\nまず頭に浮かんだのは、誰か助けを呼ぶことだった。だが、人が来たら何を聞かれるかを思うと、怖くなった。\n小满を地下室に閉じ込めて鍵をかけたのは、自分の実の娘だった。晓芸はあと十一日でようやく九歳になる。これからの長い年月、どこへ行っても同級生を死なせたという名を背負って生きていかなければならないのか。自分は引率の教師である。これほどの事が起きて、学校に、そして他の十七人の子どもの保護者たちに、どう説明すればいいのか。\nそれに林美琴もいる。何年も知り合いだった彼女に、どう顔を合わせればいいのか。\n結局、陈秀兰が連絡したのは夫だけだった。\nその夜、顾长林は一人で車を運転し、雨の中を石桥村へ駆け戻った。夫婦は映画館で長い時間を過ごした。\n二人は、林小满の死を隠すことに決めた。"], [62, "村の家は大半が空き家になり、映画館も取り壊し対象の名簿に入っていた。あと数か月で、ここは水没することになっていた。夫婦は一縷の望みにすがった。この出来事も、村と一緒に沈んでくれるのではないかと。\n二人は小满の遺体を地下貯蔵室の目立たない隅に隠し、雨の中を県の町へ戻った。\n雨はまだ降り続いていた。\n深夜、映画館の裏の斜面で土砂崩れが起きた。土が砕けた石を巻き込んで映画館へ押し寄せ、建物の後半部分は部分的に崩落し、下の貯蔵室もひどく破壊された。"], [66, "翌朝、まだ引っ越していない村人が映画館の崩落に気づき、村の幹部に報告した。"], [67, "顾长林夫婦がそのことを知ったのは、ずっと後になってからだった。"], [68, "県の町に戻った夫婦は、まず一つのことを考えなければならなかった。下校時の車には一人が足りず、十七人の子ども全員がその場にいて、班長も点呼を取っていた。このことは隠し通せなかった。\nそこで二人は、小满があの車に乗らなかったことを認めた。\n陈秀兰が後に語ったところによれば、彼女は村で小满を見つけた。顾长林が他の子どもたちを学校へ送ったあと、車で戻って二人を迎えに来た。小满の家は学校から数本の通りしか離れていないため、彼女は学校の近くで車を降り、一人で歩いて家に帰ったという。\nこの話を信じさせるため、顾长林は後に一枚の写真まで持ち出した。\nその写真は、失踪事件全体の中で最も重要な証拠の一つとなった。"], [74, "その夜、林美琴は娘がなかなか帰ってこないことに気づいた。学校に連絡し、近所の人に尋ね、帰り道を探しても見つからなかったため、すぐに公安機関へ通報した。"], [75, "翌日、警察が捜査を開始した。"], [76, "十七人の生徒は全員、林小满がもとの車に乗って学校へ戻らなかったことを証言した。これは陈秀兰夫婦の話と矛盾しなかった。"], [77, "しかし许愿は、警察に単独で事情を聞かれた際、小满が最後にいた場所は石桥村の映画館であり、顾晓芸が彼女を地下室に閉じ込めていたことを明かした。"], [78, "警察はそのため、顾晓芸から事情を聞いた。"], [79, "顾晓芸は小满を閉じ込めたことは認めたが、両親にあらかじめ言われていたとおり、後で扉を開け、小满が映画館を出ていくのをこの目で見たと頑なに主張した。陈秀兰も、自分は後に確かに映画館の近くで小满を見つけたと述べた。"], [80, "警察はその後石桥村へ向かい、その地下貯蔵室を重点的に調べた。"], [81, "しかし前夜の土砂崩れにより、映画館後部の構造はすでにひどく破壊されていた。地下貯蔵室には大量の水が溜まっていただけでなく、崩落した建物の残骸も積み重なっていた。"], [82, "警察と地元の救助隊員は、安全に入れる区域を何度も捜索したが、林小满の行方はついに見つからなかった。建物がさらに崩落する危険があったため、地下の一部区域は調べ切れなかった。"], [83, "警察はそれでも、林小满がまだ映画館の中に残っている可能性を排除しなかった。"], [84, "数日後、顾长林は警察に一枚の写真を提供した。"], [85, "梧桐の木の下で、小满はその日着ていた薄黄色のワンピースを着て、学校からもらった記念帳を手に持っていた。彼女の後ろには红星小学の校門があった。門の上には横断幕が掛かっていた。\n「红星小学夏期社会実践隊の帰校を歓迎します」\nこの横断幕は、学校がその日の午後に掛けたばかりのものだった。"], [89, "顾长林は、校門の場面を撮影した元のネガは不慮の事故で損傷してしまい、警察には写真とその複写ネガしか提供できないと主張した。"], [90, "担当の警察官はこの証拠に疑いを抱いていたが、当時の青溪县の技術水準では限界があり、写真の真偽を有効に確認することはできなかった。"], [91, "実は、写真の中の小满はまだ石桥村に立っていた。\nあれは顾长林がその日の午前中に撮ったものだった。彼は小满をその写真から校門前へ移したのだ。红星照相馆では普段から遺影の修復や古い写真の複写を引き受け、合成の集合写真も請け負っていた。こうした暗室の技術を、顾长林は何年も使い続けてきた。"], [94, "警察はなお顾家夫婦を疑っていたが、二人が嘘をついていると直接証明できる証拠は見つからなかった。小满は映画館で事故に遭ったのか、それとも県の町に戻ってから失踪したのか。どちらの可能性も残されていた。\nその後、捜査員は小满の帰り道をたどり、誰かに連れ去られた可能性や、他の事故に遭った可能性も調べた。だが、結果は出なかった。"], [98, "林小满は最終的に行方不明者として登録された。"], [99, "2000年、石桥村の全面移転が完了した。映画館の残っていた地上建築は取り壊されたが、すでに損傷していた地下構造の一部は元の場所に残された。"], [100, "同年、貯水池のダムが完成し、貯水が始まった。"], [101, "水位が上がり続けるにつれ、かつてにぎわっていたこの山村は、ついに水底へ沈んだ。"]]], ["四、現像するな", [[103, "その後の十数年、林美琴は娘を探すことを一度もやめなかった。"], [104, "彼女はシフト制の仕事を辞め、他人の服の直しや日雇いの仕事で生計を立てた。大量の捜索チラシを印刷し、周辺の県や市を歩き回り、誘拐された疑いのある子どもを探しに何度も他省へも出向いた。"], [105, "彼女は陈秀兰夫妇を疑ったこともあった。特に许愿が、小满が最後に見られたとき、確かに映画館の地下室に閉じ込められていたと言い続けていたからである。"], [106, "しかし、疑念が湧くたび、彼女はあの写真を思い出した。\n林美琴は写真を引き伸ばし、額に入れて家の居間に飾っていた。\n写真の中の小满は、学校の門のそばの梧桐の下に立ち、淡い黄色のワンピースを着て、学校からもらった記念アルバムを手にしていた。\n毎日、娘を探しに出かける前に、林美琴は必ずその写真を一目見た。\n写真が本物である限り、小满は必ず石桥村を出ていたはずだ。\nならば、家に帰ってくる可能性もまだある。\n十四年間、林美琴はずっとその希望を抱き続けた。\nそして、その写真を自らの手で作った人物は、彼女が亡くなるまで、真実を告げることはなかった。"], [110, "警察と学校は、あの日の午後いったい何があったのかと、何度も许愿に尋ねた。彼女は、小满を最後に見た数人の子どもの一人だった。\nその後の長い年月、许愿も何度も考えた。あのとき晓芸の言うことを聞かず、自分で手を伸ばして鉄の閂を開けていたら、どうなっていただろうか、と。"], [113, "しかし林美琴は、一度も彼女を責めなかった。"], [114, "むしろ、娘が行方不明になった後も、林美琴はよく児童養護施設へ许愿に会いに行った。服を買ってやったり、生活費の一部を払ってやったり、学校で保護者会があるときには、施設の職員の許可を得て付き添って出席したりもした。"], [115, "数年後、林美琴は正式に養子縁組の手続きを行った。许愿はもとの名前のままだった。"], [116, "彼女は小满が暮らしていた家に住むようになったが、小满の部屋に本当の意味で足を踏み入れることは、最後までなかった。"], [117, "その部屋は1999年の夏のままの姿を保っていた。机の上には最初の数ページだけ終わった夏休みの宿題、枕元には色あせた布人形、クローゼットにはとうにサイズの合わなくなった子ども服が何着か掛かっていた。"], [118, "林美琴は、娘はいつか帰ってくると信じ続けていた。"], [119, "许愿もずっと、彼女と一緒に探し続けた。"], [120, "顾家も穏やかな日々を送ることはできなかった。\n小满が死んで七日目、顾长林は暗室で老夫婦の記念写真を現像した。印画紙の右側に、ぼんやりと人影が一つ増えていた。\n最初はネガの二重露光だろうと思い、あまり気にしなかった。しかしその後数日、その人影はますます多くの写真に現れるようになり、輪郭も日ごとに鮮明になっていった。\n小さな女の子だった。"], [124, "ときには客の背後に立ち、ときには写真館の背景幕のそばに隠れ、ときには白いサンダルだけが見えていた。"], [125, "顾长林がカメラをどれほど点検し、フィルムを取り替え、機材を洗浄しても、原因を見つけることはできなかった。"], [126, "彼はこのことについて、家族に一言も口にすることができなかった。"], [127, "やがて彼は、何年も前に撮った古いネガまで引っ張り出した。焼き直した写真にも、なんと彼女が写っていた。\nそのうちの何枚かが撮影されたとき、小满はまだおくるみの中にいた。さらに遡れば、彼女はまだ生まれてさえいなかった。\nそれでも写真の中の彼女は、永遠に九歳だった。"], [129, "顾长林は次第に気づいた。小满は一度もレンズの方を見ていないのだ。"], [130, "彼女はいつも体を横に向け、写真の端の方を見ていた。ときには手を画面の外へ伸ばし、まるで写真の中にはいない誰かの手を取ろうとしているかのようだった。"], [131, "不思議なことに、この現象は红星照相馆で撮影された映像にだけ起こった。顾长林が他の写真館から入手したネガは、同じ現像過程を経ても、何の異常も現れなかった。"], [132, "顾长林は確信した。これは死んだ小满が、自分の命を取りに来ているのだと。"], [133, "彼は酒に溺れるようになり、暗くなると一人で暗室に入ることができなくなった。写真を焼いたこともあった。しかし一束焼けば、少女はまた別の写真の束から現れた。\n残りのネガは、焼く勇気がなかった。火をつけたら、かえって小满を「解き放って」しまうのではないかと恐れたのだ。\n彼はブリキのクッキー缶を探してきて、問題の起きたすべてのネガを、1999年7月16日に撮影された元のネガと一緒に缶に入れ、暗室の奥深くに隠した。\n缶の蓋には、四つの文字がどこか凄まじい筆致で書かれていた。\n現像するな！"], [138, "その後、顾长林は徐々に撮影の仕事をやめていった。"], [139, "2001年、红星照相馆は正式に閉店した。顾长林はその後、二度と撮影の仕事に携わることはなかった。"], [140, "顾晓芸は成人すると青溪县を離れ、他省で暮らすようになり、ほとんど実家に帰らなくなった。"]]], ["五、十五年", [[142, "2013年、林美琴は病気で亡くなった。\n彼女は十四年間に集めた捜索資料、新聞の切り抜き、警察からの通知書、そして多くの少女の写真を残した。\nその少女たちは皆、かつて小满ではないかと言われた子たちだった。\n命の最後の瞬間まで、林美琴は自分の娘がどこへ行ったのかを知ることはできなかった。"], [145, "2014年の夏、青溪县の貯水池管理部門は、ダムと放水施設の点検修理計画を公表した。計画によれば、貯水池はその年の秋から冬にかけて段階的に水位を下げ、長年水没していた村の旧跡の一部が再び水面に姿を現す可能性があった。"], [146, "地元の新聞は関連のニュースを掲載し、その中で石桥村にも触れていた。"], [147, "しかし、すでに故郷を離れた村民の大多数にとって、それはありふれた地方ニュースにすぎなかった。"], [148, "2014年9月、青溪县の旧市街で取り壊し工事が始まった。十三年前に閉店した红星照相馆も取り壊し対象のリストに入っていた。"], [149, "顾长林は三年前に脳卒中で言語表現能力の大部分を失い、長期にわたりリハビリを受けていた。陈秀兰も体調が優れず、写真館内に長年積み重なった品々を片付ける力はなかった。"], [150, "そこで、すでに他所に定住していた顾晓芸が青溪县に戻り、両親の不動産の処分を引き受けることになった。"], [151, "彼女は写真館内にあった大量の撮影機材と古いネガを、写真スタジオを営む若者、周启明に渡した。"], [152, "周启明は、県の町の歴史を記録したこれらのネガに強い関心を持った。顾晓芸の同意を得た後、彼は「青渓旧影」という公益サイトを立ち上げ、消えゆくこれらの映像をデジタル化によって保存し、かつて红星照相馆で写真を撮った人々が再び自分の過去を見つけられるようにしたいと考えた。"], [153, "あのブリキのクッキー缶は、周启明が暗室を片付けているときに見つけたものだった。\n缶はすでに錆びていたが、蓋に手書きされた「現像するな」の四文字はまだ読み取れた。開けてみると、中には数十本もの古いネガがぎっしり入っており、どれもすでに現像済みだった。\n周启明は、顾師匠に昔何か個人的な禁忌があったのだろうくらいに思った。それに、暗室で写真を焼くのが現像であって、スキャナーに入れて読み取るだけなら、さすがにそれには当たらないだろう、とも考えた。\nこの古い映像群を救うことに急いでいた彼は、それ以上深く考えなかった。続く数日で、缶の中でまだ読み取れるネガは次々とスキャンされ、「青渓旧影」にアップロードされた。"], [158, "サイトが公開されて間もなく、周启明のもとに次々と反響が届くようになった。"], [159, "写真を引き取った老人たちの中には、若い頃の結婚写真や家族写真の中に、まったく見覚えのない小さな女の子が写っていることに気づいた者もいた。"], [160, "その中には、1987年に撮影された写真さえあった。"], [161, "ネガの保管が悪かったのか、それともスキャナーの故障なのか。\n周启明はネガを光にかざして見て、次に画面上の同じ場所を見た。\nネガの上に彼女はいなかった。\n红星照相馆が残した映像だけが、焼き直したり、スキャンしたり、画面に表示したりしたときに、この少女が増えて現れるのだった。"], [164, "ちょうどその頃、许愿も地元のQQグループを通じて「青渓旧影」というサイトの存在を知った。"], [165, "彼女はサイトで、淡い黄色のワンピースに白いサンダルを履いたあの少女を見た。"], [166, "十五年ぶりでも、彼女は一目で林小满だと分かった。"], [167, "彼女は周启明に連絡を取った。"], [168, "二人は一緒に、红星照相馆に残された古い写真の整理を始めた。その過程で、彼らは1999年7月16日当日の元のネガを発見した。"], [169, "许愿も林美琴の遺品の中から、かつて小满が無事に学校へ戻った証拠とされたあの写真を取り出した。"], [170, "周启明は見れば見るほど、あの登校写真は合成されたもののように思えた。\nその日の午前に撮影された一本のネガの中に、彼は石桥村に立つ小满を見つけた。二枚の写真を重ねると、少女の姿勢も、髪も、服のしわの一つひとつまで、ぴたりと一致した。\n風に吹き上げられたスカートの裾の角度まで、まったく同じだった。\n別のネガの中には、あの梧桐の木と、あの横断幕と、红星小学の門があった。\n木の下には誰もいなかった。\n二本のネガが、十五年前に顾长林が警察に渡したあの写真を形作っていた。"], [175, "小满は、おそらく石桥村を一度も離れていなかった。"]]], ["六、写真の外で", [[177, "周启明と许愿は、整理した元のネガ、合成写真、そして当時の事件資料を警察に提出した。"], [178, "石桥村はすでにダム湖に沈んでいたため、警察はすぐに林小满の行方を確認できなかった。しかし、新たに見つかった映像証拠により、十五年前の失踪事件は再び捜査の対象となった。"], [179, "さらに画像の物証鑑定を行った結果、警察は、当時の登校写真が実際に撮影されたものではないことを確認した。"], [180, "警察は顾晓芸のもとを訪ねた。\nほぼ完全に重なり合う二枚の人物像を見て、顾晓芸は長い間黙っていた。\n十五年後、彼女はようやく、あの日映画館を出るときにドアを開けなかったことを認めた。その後小满がどうなったかについては、知らないと言った。\n陈秀兰が事情聴取を受ける番になると、彼女は最初、当時の主張を貫こうとした。\nしかし、担当者が、顾长林が残した元のネガが見つかり、晓芸も嘘をついていたことを認めたと告げると、陈秀兰はそれ以上弁解しなくなった。\n彼女は、あの豪雨の夜に起きたすべてを話した。"], [187, "许愿は聞き終えても、泣かなかった。\nただ、同じ言葉を何度も尋ねた。"], [189, "「つまり、あの日、小满はそもそも県の町に戻っていなかったの？」"], [190, "十五年の間、彼女は数え切れないほど想像してきた。小满が見知らぬ人に連れ去られ、別の町で育ち、結婚して子どもを産む姿を。街角で二人がすれ違う場面さえ想像した。"], [191, "彼女はかつて、自分と林美琴が探し続ければ、いつか必ず小满に再会できると信じていた。"], [192, "しかし実際には、彼女たちが小满を探し始めた最初の夜に、すべては終わっていた。"], [193, "陈秀兰の供述をもとに、警察は移転前の建築資料、ダム建設の記録、旧村の地図を取り寄せ、映画館の位置を一つずつ照合した。\n当時の事件記録には、映画館が崩落した記録も残っていた。あの雨の後、《青溪日報》には地方ニュースが掲載されていた。"], [196, "青溪日報"], [197, "1999年7月19日　月曜日"], [198, "本県の山間部、長引く豪雨に見舞われる"], [199, "石桥村の複数の建物が損壊、一部の山道が通行止めに"], [200, "本紙報道　ここ数日の長引く大雨の影響で、本県の山間部の複数の村で土砂崩れや家屋の損傷が発生している。石桥村の旧映画館後部では一部が倒壊し、関係機関が危険な建物に警告標識を設置した。"], [201, "現在、被災地域では道路の復旧と安全点検が進められている。"], [202, "ちょうどダムが当初の計画どおり水位を下げる時期だったため、警察はダム管理部門と連絡を取り、安全に捜索できる条件が整い次第、映画館跡の調査をさらに進める準備を始めた。"]]], ["七、彼女は誰を探しているのか", [[204, "周启明は、当時のことがすべて明らかになったのだから、あの写真も元に戻るはずだと思っていた。\nしかし、小满はまだいた。\n许愿は、サイトにある小满の写った写真を一枚ずつ開き直した。今度、彼女が注目したのは小满の目だった。"], [209, "結婚写真では、花嫁衣装の新婦を見つめていた。"], [210, "家族写真では、子どものそばに座る母親を見つめていた。"], [211, "若い母親が娘の手を引いて買い物をしている写真では、小满は画面の右端に立ち、自分の左手を伸ばして、まるで誰かの手を握ろうとしているようだった。"], [212, "彼女は一度もカメラを見ていなかった。"], [213, "彼女はずっと、自分と同年代の子どもたちと、そのそばにいる大人たちを見ていた。"], [214, "许愿はふと1999年の夏を思い出した。\nあの夏、母は、ボーナスが入ったら红星照相馆へ連れて行って家族写真を撮ろうと約束してくれた。\nそれは许愿にとって人生で初めての家族写真になるはずだった。小满もずっと楽しみにしていた。\nその後、二人は二度とその話をしなかった。"], [219, "许愿はようやく理解した。小满は、自分がもう死んでいることを知らないのかもしれない。"], [220, "彼女にとって、あの夏は終わっていないのかもしれない。"], [221, "彼女はまだ、母が自分と许愿を連れて写真を撮りに行くのを待っているのだ。"]]], ["八、最後の家族写真", [[223, "许愿は林美琴が残した古い家に戻り、初めて自分から小满の部屋に入った。\n机は元の場所にあり、色あせた布の人形もベッドの枕元にあった。クローゼットには、あの小さなワンピースが何着か掛かっていた。十五年が過ぎても、この部屋の中は1999年の夏のままだった。\n许愿は家の古いアルバムから写真を二枚選んだ。一枚は、林美琴が1999年に红星照相馆で撮った個人写真。もう一枚は、彼女と小满の秋の遠足でのツーショットだった。\nどちらの写真も、顾长林が撮ったものだった。"], [228, "彼女はその写真を周启明のもとへ持っていき、あることを頼んだ。"], [229, "家族写真を一枚。"], [230, "周启明は红星照相馆に残された映像資料をくまなく探し、当時家族写真の撮影に使われていた背景写真を見つけた。\n背景の前で、林美琴は1999年の姿のままだった。その隣に座る许愿も、秋の遠足の写真に写っていた九歳の子どものままだった。\n二人の間には、许愿の希望で、周启明が一人分の場所を空けておいた。\n周启明は何も尋ねなかった。"], [235, "写真が完成すると、彼は许愿の希望どおり、それを《青渓旧影》サイトにアップロードした。"], [236, "写真には撮影日も番号もなかった。"], [237, "タイトルは一言だけだった。"], [238, "《家族写真》。"], [239, "翌朝、周启明がサイトを開いた。\nベンチの真ん中の席に、誰かがいた。\n薄黄色のワンピースに白いサンダルを履いた小さな女の子が、林美琴と许愿の間に静かに座っていた。両手は自然に膝の上に置かれていた。"], [242, "それまで彼女が現れたどの写真とも違っていた。"], [243, "今回、彼女は写真の端を見ていなかった。"], [244, "初めてカメラを見ていた。"], [245, "笑っていた。"], [246, "その後、《青渓旧影》サイトの異常な写真すべてから小满は消えた。"], [247, "ただ、あの家族写真だけは、二度と変わることがなかった。"]]], ["九、終章", [[249, "2014年の冬、ダムは計画どおり点検に入り、水位は日ごとに下がっていった。\n十四年間水の下に沈んでいた石桥村の旧跡が、いくつか再び姿を現した。\n警察は陈秀兰の供述、当時の建築資料、災害記録を照らし合わせ、古い映画館の位置を改めて確認した。専門家の協力を得て、捜索隊はようやく、十五年前に崩落のため調べ切れなかった地下区域に入ることができた。"], [253, "そこで、彼らは人骨の一部を発見した。\n法医学検査の結果、その骨は子どものもので、年齢は小满が失踪した時と一致した。警察は骨が見つかった場所、陈秀兰の供述、十五年前の事件記録を総合し、子どもの身元を最終的に確認した。\n林小满だった。"], [255, "许愿は小满を林美琴の墓の隣に埋葬した。"], [256, "彼女は墓の前に長く留まらず、ただ写真を一枚置いた。"], [257, "十五年遅れの家族写真だった。"]]]];
function storyView(){
 if(!S.ending)return panel("原作小説","調査を終えると公開される。");
 const n=Number(activeDoc)||0,link=(i,t)=>btn('chapter',String(i),t,'link');
 const foot=navLink('ending',"ゲームの結末に戻る");
 const head="<main class=\"reader\"><div class=\"book\"><header>青渓旧影　／　文学コラム　·　原作小説</header>";
 if(!novel[n-1])return head+"<h1>現像するな</h1><div class=\"edition\">全九章　·　完結</div><nav class=\"contents\">"+novel.map(([title],i)=>link(i+1,title)).join('')+'</nav><footer>'+link(1,"最初から読む")+foot+'</footer></div></main>';
 const [title,parts]=novel[n-1];
 const controls='<footer>'+(n>1?link(n-1,"« 前の章"):'')+link(0,"目次に戻る")+(n<9?link(n+1,"次の章 »"):foot)+'</footer>';
 function fig(id,caption){return '<figure>'+shot(byId(id))+'<figcaption>'+caption+'</figcaption></figure>'}
 const illustrations={2:()=>fig('village',"石桥村　·　1999年夏"),19:()=>fig('outing',"秋の遠足の記念写真　·　1998年"),153:()=>fig('tin',"红星照相馆暗室の遺品　·　2014年"),245:()=>"<figure><img src=\"assets/family.webp\" alt=\"家族写真\"><figcaption>家族写真</figcaption></figure>"};
 const body=parts.map(([i,t])=>{
 if(i===196)return '<aside class="clipping"><strong>'+t+'</strong>';
 if(i===197)return '<small>'+t+'</small>';
 if(i===198)return '<h3>'+t+'</h3>';
 if(i===199)return '<b>'+t+"</b><img src=\"assets/rain.webp\" alt=\"暴雨の中の古い映画館\">";
 return t.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('')+(i===201?'</aside>':'')+(illustrations[i]?.()||'')
 }).join('');
 return head+'<div class="booknav">'+link(0,"《現像するな》目次")+'　·　'+n+' / 9　·　'+foot+'</div><h2>'+title+'</h2><article>'+body+'</article>'+(n===9?"<div class=\"edition\">—　完　—</div>":'')+controls+'</div></main>';
}
