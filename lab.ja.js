'use strict';
const lab=()=>S.lab||(S.lab={}), act=(id,t,c='')=>btn('lab',id,t,c), linkLab=(id,t)=>act('go:'+id,t,'link'), journal=()=>navLink('investigate',"調査ノートに戻る"), remember=id=>{seen(id);if(!S.noted.includes(id))S.noted.push(id);save()};
const showMsg=(t,pass=false)=>{let n=$('#response');if(n){n.className=pass?'success':'error';n.textContent=t;n.scrollIntoView?.({block:'nearest'})}};
const feedback='<div id="response" role="status"></div>';
const hints=[
["まず掲示板を見よう。写真の持ち主だと名乗り出た人たちが、写真に本来誰が写っていたかを一番よく知っている。","三世帯の写真の詳細を開こう。夫婦の写真を明るくし、結婚写真を修復し、スキャンラインを動かそう。","A-0087 の右側に子どもがいる。A-0196 を組み立てたらバージョンを切り替えよう。A-0241 はスキャンラインを一番右までドラッグしてから左へ戻そう。"],
["许愿の言う十五年前とは、サイトが開設された年から遡って数えたものだ。","新聞資料館で1999年の人探しの広告を調べよう。認証コードは、ある行に新しく入力されたマスだけを読み取る。","印刷された数字が一つだけある行を見つけて、それを飛ばそう。行、列、ブロックから数字を絞り込もう。必要なときは「一マスだけ埋める」を使おう。"],
["まず誰がどこへ行ったかを整理し、その後で場所を移った人を見つけよう。","竹竿、鉛筆、盤面に注目しよう。最後に彼らを見た人はどこにいる？","雑貨店に四人、川辺に五人、祠堂と穀物干し場にそれぞれ三人。残りの三人は映画館へ行った。"],
["作業台の登録簿をめくり、それから収納棚でブリキの箱を探そう。","巻番号は連続している。039 と 042 の間には二巻ある。村の人物写真と、人のいない校門を探そう。","040 の第07コマと 041 の第23コマを保存し、登校写真がお気に入りに追加されていることを確認しよう。二枚のネガをそれぞれ登校写真に重ね、差分で暗く重なる部分を確認しよう。"]
];
function nextHint(el){let tips=hints[S.stage]||[stages[S.stage].hint],v=el.nextElementSibling;
 if(!v||!v.classList.contains('hint')){el.insertAdjacentHTML('afterend','<div class="hint" data-step="0"></div>');v=el.nextElementSibling}
 let j=+v.dataset.step;if(j>=tips.length){v.remove();el.textContent="ヒントを見る";return}v.textContent=tips[j];v.dataset.step=j+1;el.textContent=j+1===tips.length?"ヒントを閉じる":"もう少しヒント"}
function freeNotes(){return "<details class=\"scratch\"><summary>個人メモ　·　この端末に自動保存</summary><textarea id=\"scratch\" maxlength=\"4000\" placeholder=\"番号、日付、推測を書く……\">"+esc(lab().notes)+'</textarea></details>'}
function paperLink(){return panel("青溪县地方新聞デジタル資料館",linkLab('paper',"旧新聞を調べる　»"))}
function letterLinks(id){const link=({lead:linkLab('paper',"新聞資料館へ行く"),m3:linkLab('room0',"暗室点検の映像を見る"),m0:navLink('guest',"引き取りの伝言を見る")}[id]||'');return link?'<p>'+link+'</p>':''}
function docExtra(id){return ({roster:linkLab('match',"名前カードを整理する »"),statement:journal(),missing:lab().named?journal():linkLab('name',"许愿に返信する"),boxlog:linkLab('room2',"収納棚に戻る"),case:pLink('fake',"返校写真を収めるには、映像の詳細を開いてください")})[id]||''}
function photoIntro(id){
 if(S.ending)return '';
 const text={p87:"まず写真の下の「明るさ」スライダーを右へドラッグし、次に写真の中で増えた人物をクリックしてください。拡大後は長押しで写真をドラッグでき、スマホでは二本指で拡大縮小できます。",p94:linkLab('repair',"阿琴が断片を六枚アップロードした · 古い結婚写真を復元する"),p96:linkLab('scan',"ライトボックスのフィルムとスキャン画像を見る")};
 if(!text[id])return id==='fake'?"<p class=\"taskNote\">この写真を資料フォルダに収めてから、"+navLink('compare',"照合ツール")+'</p>':'';
 return '<div class="notice taskNote">'+text[id]+(id==='p87'?"<label class=\"labRange\">コントラスト <input id=\"levelContrast\" type=\"range\" min=\"60\" max=\"160\" value=\"92\"></label>"+feedback:'')+(lab()[id]?" ✓ 記録済み　"+journal():'')+'</div>'
}
function advance(){S.completed.push(S.stage++);S.visits++;save();go('mail')}
function notebook(){
 const f=lab(),line=(key,t)=>'<li>'+(f[key]?'✓　':'')+t+'</li>',list=[
 ()=>"<p class=\"taskNote\">伝言の内容と写真そのものを照らし合わせてみてください。異常を見つけたら、写真の詳細で操作してください。</p>"+navLink('guest',"引き取りの伝言")+'　'+navLink('gallery',"映像アーカイブ")+'<ul>'+['p87','p94','p96'].filter(id=>f[id]).map((id,i)=>line(id,pLink(id)+'　'+({p87:"暗がりにもう一人、子どもがいる。",p94:"当時の印画紙には彼女はいなかった。",p96:"フィルムでは見えないのに、スキャンすると現れる。"})[id])).join('')+'</ul>'+act('submit0',"調査結果を管理人に渡す"),
 ()=>btn('mail','lead',"许愿の手紙を読み返す",'link')+'　'+linkLab('paper',"新聞資料館")+'<p>'+(f.named?btn('mail','m1',"许愿からの返信",'link')+'　'+(isOpen(byId('outing'))?pLink('outing'):'')+'<p>'+act('submit1',"身元を確認し、最後に会ったときのことを尋ねる")+'</p>':f.unlocked?dLink('missing')+'　'+linkLab('name',"女の子の名前を入力する"):"当時の尋ね人の告知を見つけ、许愿に返信する。")+'</p>',
 ()=>f.cinema?boardDone():btn('mail','m2',"许愿の手紙",'link')+'　'+navLink('archives',"地域の古いニュース")+"<p class=\"taskNote\">许愿の手紙にある手記をもとに名前カードを整理し、映画館へ行った三人を突き止めてください。</p>"+linkLab('match',"名前カードを開く"),
 ()=>btn('mail','m3',"管理人の手紙を読み返す",'link')+'　'+linkLab('room0',"暗室現場の映像に入る")+'<ul>'+line('original',f.original?pLink('original'):"石桥村の人物像")+line('gate',f.gate?pLink('gate'):"学校の門前のフィルム")+'<li>'+pLink('fake')+'</li></ul>'+navLink('compare',"映像比較ツールを開く")
 ];
 return panel("調査ノート · "+stages[S.stage].name,list[S.stage]()+feedback+freeNotes())
}
function labView(){
 const k=activeDoc,f=lab();let h;
 if(k==='repair')h=repair();
 if(k==='scan')h=scan();
 if(S.stage>=1){
 if(k==='paper')h=paper();
 if(k==='sudoku'&&f.found)h=f.unlocked?panel("閲覧が承認されました",dLink('missing')):sudoku();
 if(k==='name'&&f.unlocked)h=panel("许愿に返信 · あの女の子","<form id=\"who\">告知に載った名前　<input name=\"who\" required maxlength=\"10\"> <button>返信を送る</button></form>"+feedback)
 }
 if(k==='match'&&S.stage>=2)h=matchView();
 if(S.stage>=3&&k.startsWith('room'))h=roomView(+k.slice(-1));
 if(S.stage>=3&&k==='film'&&f.roll)h=filmView();
 return (h||panel("資料","まず調査メモを確認してください。"))+'<div class="stageFooter">'+journal()+'</div>'
}
const edges=[
'0 0,34 0,31 16,37 33,32 48,17 55,0 50',
'34 0,68 0,72 21,64 35,70 53,53 47,32 48,37 33,31 16',
'68 0,100 0,100 47,85 43,70 53,64 35,72 21',
'0 50,17 55,32 48,38 67,31 78,35 100,0 100',
'32 48,53 47,70 53,65 74,71 100,35 100,31 78,38 67',
'70 53,85 43,100 47,100 100,71 100,65 74'
];
function repair(){
 let f=lab();if(f.joined)return panel("元の印画紙とサイトのスキャン画像","<p class=\"taskNote\">二つの映像は同じ撮影によるものです。サイトのスキャン画像に切り替え、古い印画紙と異なる場所をクリックしてください。</p><div id=\"bridal\" class=\"inspect\">"+(f.digital?shot(byId('p94')):'<div class="shot sheetD" style="background-position:0 0"></div>')+'</div><p>'+act('toggleBride',f.digital?"古い印画紙を見る":"サイトのスキャン画像に切り替える")+'　'+(f.p94?"✓ 記録済み":"スキャン画像で異なる箇所をクリックしてください")+'</p>'+feedback);
 f.bits=f.bits??[4,0,5,2,1,3].map((id,i)=>({id,r:[1,3,0,2,1,3][i],x:i%3*33-34*(id%3),y:Math.floor(i/3)*50-50*Math.floor(id/3)}));
 return panel("印画紙の修復　/　1994 · 新婚記念","<p class=\"taskNote\">断片をドラッグし、軽くタップして回転させてください。まっすぐな辺を外側に向け、正しい向きで元の位置に近づけると吸着します。方向キーで移動、Enterキーで回転もできます。</p><div class=\"pieces\">"+f.bits.map(b=>{
 const clip=edges[b.id].split(',').map(t=>t.split(' ').join('% ')+'%').join(',');
 return '<div data-piece="'+b.id+'" tabindex="0" class="piece sheetD '+(b.lock?'fixed':'')+'" style="clip-path:polygon('+clip+');transform-origin:'+(b.id%3*33.33+16.67)+'% '+(b.id<3?25:75)+'%;transform:'+piecePose(b)+'"></div>'}).join('')+'</div><p>'+act('resetBits',"断片を並べ直す")+'　'+f.bits.filter(b=>b.lock).length+" / 6 枚組み立て済み</p>")
}
function piecePose(b){return 'translate('+b.x+'%,'+b.y+'%) rotate('+b.r*90+'deg) scale('+(b.lock?1:.69)+')'}
function lockBit(b){
 if(!b.r&&Math.abs(b.x)<9&&Math.abs(b.y)<11)Object.assign(b,{x:0,y:0,lock:true});
 if(lab().bits.every(x=>x.lock))lab().joined=true;save();render()
}
function scan(){
 let f=lab(),v=f.scan||0;
 return panel("家族資料　/　ライトボックスとスキャンプレビュー","<p class=\"taskNote\">左側がスキャン結果、右側がライトボックス上のフィルムです。スキャンラインを怪しい部分の上で往復させてください。</p><div class=\"scanFrame\"><div class=\"shot sheetD neg\" style=\"background-position:100% 0\"></div><div id=\"positive\" style=\"clip-path:inset(0 "+(100-v)+'% 0 0)">'+shot(byId('p96'))+'</div><i id="beam" style="left:'+v+"%\"></i></div><input aria-label=\"スキャンラインを移動\" id=\"sweep\" type=\"range\" min=\"0\" max=\"100\" value=\""+v+'"><div class="taskNote" id="scanMsg">'+(f.p96?"✓ 記録済み　"+journal():f.cross?"戻って、子どものそばにいる人物に注目してください。":"ライトボックスプレビュー　／　スライダーをドラッグ")+'</div>')
}
const papers=[['07-12',"夏休みの青少年安全教育活動","本県の小中学校は次々と夏休みに入り、各校で生徒を対象に安全教育を行います。"],['07-15',"紡績工場の技能コンテスト","城南紡績工場では今週、従業員の技能コンテストが行われます。"],['07-18',"尋ね人","红星小学 女児 行方不明 尋ね人 石桥村 夏休み"],['07-19',"本県の山間部、長引く豪雨に見舞われる","石桥村 山間部"],['07-21',"県図書館の夏期開館時間","児童閲覧室は夏の間、毎週火曜から日曜まで開室します。"],['07-25',"青溪ダム建設の進捗","石桥村などでの移転作業は今も続いています。"]];
function paper(){
 const f=lab(),q=f.query||'',matches=f.year==='1999'?papers.map(([date,title,body],i)=>[i,date,title,body]).filter(a=>!q||a.join(' ').includes(q)):[];
 return panel("青溪县地方新聞デジタル資料館","<div class=\"newshead\">青 溪 日 報<small>合本検索　1985 — 2014</small></div><form id=\"paper\" class=\"labrow\"><label>年 <input name=\"year\" type=\"text\" inputmode=\"numeric\" required size=\"5\" maxlength=\"4\" value=\""+esc(f.year)+"\"></label><label>キーワード（任意） <input name=\"query\" size=\"11\" value=\""+esc(q)+"\"></label><button>調べる</button></form>"+(f.year?matches.length?'<ul class="list">'+matches.map(([i,date,title,body])=>'<li>'+date+'　'+(i===2?(f.unlocked?dLink('missing'):act('seal',"尋ね人の告知　[未成年者を含む · 認証後に閲覧]",'link')):i===3?dLink('storm'):('<details><summary>'+title+'</summary>'+body+'</details>'))+'</li>').join('')+'</ul>':"<p>資料が見つかりません。年を確認するか、キーワードを空にして年だけで検索してください。</p>":"<p class=\"taskNote\">探したい新聞の年を入力してください。</p>"))
}
const legacyGrid='500678010072095008008042560809701020026053090000000006901530200007009635340280070',legacySolution='534678912672195348198342567859761423426853791713924856961537284287419635345286179';
const related=(i,j)=>Math.floor(i/9)===Math.floor(j/9)||i%9===j%9||Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3);
let grid,solution,passcode;
function shuffled(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function simpleSolve(a){
 let progress=true;
 while(progress){
 progress=false;
 for(let i=0;i<81;i++)if(!a[i]){
 let mask=0;
 for(let j=0;j<81;j++)if(related(i,j))mask|=1<<a[j];
 let left=1022&~mask;
 if(left&&!(left&(left-1))){a[i]=Math.log2(left);progress=true}
 }}
 return a.every(Boolean)
}
function makeBoard(){
 const order=()=>shuffled([0,1,2]).flatMap(k=>shuffled([0,1,2]).map(x=>k*3+x));
 const digits=shuffled([1,2,3,4,5,6,7,8,9]),cols=order();
 const a=order().flatMap(r=>cols.map(c=>digits[(3*r+Math.floor(r/3)+c)%9]));
 const sol=a.join(''),row=Math.floor(Math.random()*9),given=Math.floor(Math.random()*9);
 for(let j=0;j<9;j++)if(j!==given)a[row*9+j]=0;
 let count=8;
 for(const i of shuffled(Array.from({length:81},(_,i)=>i))){
 const start=i-i%9;if(!a[i]||a.slice(start,start+9).filter(Boolean).length<=2)continue;
 const v=a[i];a[i]=0;if(!simpleSolve(a.slice()))a[i]=v;else if(++count===42)break
 }
 return {grid:a.join(''),solution:sol}
}
function loadPuzzle(){
 const f=lab();
 if(!f.puzzle){
 f.puzzle=f.cells?{grid:legacyGrid,solution:legacySolution}:makeBoard();save()
 }
 grid=f.puzzle.grid;solution=f.puzzle.solution;
 const row=grid.match(/.{9}/g).findIndex(x=>x.replace(/0/g,'').length===1);
 passcode=solution.split('').filter((_,i)=>Math.floor(i/9)===row&&grid[i]==='0').join('')
}

function sudoku(){
 loadPuzzle(); let f=lab();f.cells=f.cells??Array(81).fill('');f.undo=f.undo??[];f.cursor=f.cursor??grid.indexOf('0');
 let values=f.cells.map((c,i)=>grid[i]!=='0'?grid[i]:c.length===1&&!c.startsWith('.')?c:'');
 return panel("青溪日報　/　歴史資料閲覧の認証","<p>この古い新聞には未成年者の名前と行方不明に関する情報が掲載されています。プログラムによる一括収集を防ぐため、当館ではこのような期限切れの告知は目録のみを公開しています。本文を閲覧する前に、一度だけ手作業による認証を完了してください。</p>"+sudokuGuide()+"<p class=\"taskNote\">問題の中で空欄がちょうど8つある横の行を一つだけ見つけてください。数独のルールでその行を解き、左から右へ、もともとある数字を飛ばして、新たに入る8桁の数字を「閲覧パスワード」に入力してください。盤面全体を埋める必要はありません。</p><div class=\"sdk\">"+values.map((x,i)=>"<button aria-label=\"第"+(Math.floor(i/9)+1)+"行第"+(i%9+1)+"列\" data-action=\"lab\" data-id=\"cell:"+i+'" class="'+(grid[i]!=='0'?'given':i===f.cursor?'chosen':related(i,f.cursor)?'peer':'')+(x&&values.some((v,j)=>v===x&&j!==i&&related(i,j))?' conflict':'')+'">'+(x||'<small>'+esc(f.cells[i].slice(1))+'</small>')+'</button>').join('')+'</div><div class="sdkkeys">'+Array.from('123456789',n=>act('digit:'+n,n)).join('')+'</div><div class="labrow">'+act('pencil',f.pencil?"鉛筆 ✓":"鉛筆")+act('digit:0',"消去")+act('undo',"元に戻す")+act('clear',"クリア")+act('fill',"一マス埋めてもらう")+"</div><form id=\"unlock\" class=\"labrow\">閲覧パスワード <input id=\"pass\" name=\"pass\" inputmode=\"numeric\" size=\"9\" maxlength=\"8\" value=\""+esc(f.pass)+"\"><button>認証</button></form>"+feedback)
}
function digit(n){
 let f=lab(),i=f.cursor,c=f.cells[i],a=c.startsWith('.')?c.slice(1):'';
 f.undo.push(f.cells.slice());if(f.undo.length>120)f.undo.shift();
 f.cells[i]=n==='0'?'':!f.pencil?n:'.'+(a.includes(n)?a.replace(n,''):Array.from(a+n).sort().join(''));save();render()
}
const pupils="孙旭 许愿 吴晓明 周蕾 张峰 黄婷 李佳 赵强 罗洁 徐勇 顾晓芸 马平 叶涛 林小满 王宁 高敏 陈涛 方琴".split(' ');
const groups=["未整理","雑貨店","川辺","古い祠堂","穀物干し場","映画館"];
const destinations=[1,5,1,2,4,2,2,1,3,4,5,1,3,5,4,3,2,2];
function boardDone(){
 const f=lab();return btn('mail','reply2',"许愿の新しい手紙 · あの扉",'link')+'　'+navLink('archives',"地域の古いニュース")+"<p class=\"taskNote\">手紙にある聞き取りの概要と当時の豪雨報道を照合し、記録を周启明に渡してください。</p>"+act('send2',"調査記録を提出する")
}
function matchView(){
 const f=lab();
 if(S.stage>2)return panel("活動記録",dLink('statement'));
 if(f.cinema)return panel("最初の集合の笛",boardDone()+feedback);
 if(!S.seen.includes('roster'))return panel("活動記録",btn('mail','m2',"まず许愿の手紙にある手記を開いてください",'link'));
 f.cards=f.cards||Array(pupils.length).fill(0);
 const notes=docById('roster').body.slice(2).map(t=>{
  const [name,words]=t.split('｜');
  return '<p><b>'+name+'</b>　'+words+'</p>'
 }).join('');
 const zones=groups.map((place,g)=>{
  const cards=pupils.map((name,i)=>f.cards[i]===g?'<button type="button" draggable="true" data-card="'+i+'" class="slip '+(f.selected===i?'picked':'')+'">'+name+'</button>':'').join('');
  const title=g===5?"映画館へ行った三人の子どもは誰ですか？（"+f.cards.filter(z=>z===5).length+'/3）':place;
  return '<div class="cardZone" data-zone="'+g+'"><button type="button" data-zone="'+g+'">'+title+'</button>'+cards+'</div>'
 }).join('');
 return panel("石桥村 · 最初の集合の笛",
  "<p class=\"taskNote\">18枚の名前カードを、最初の笛が鳴ったときに各自がいた場所へドラッグしてください。名前を先にクリックしてから場所をクリックしても構いません。新しい手がかりを読んだら、いつでも置き直せます。最後に、映画館へ行った三枚のカードを問題の下に置いてください。</p>"+
  '<div class="ledger2"><div class="words2">'+notes+'</div><form id="absence">'+zones+"<div class=\"stackBtns\"><button type=\"submit\">许愿に送る</button><button type=\"button\" id=\"resetCards\" title=\"すべての名前カードを未整理エリアに戻す\">一括リセット</button></div>"+feedback+'</form></div>')
}
function moveCard(i,z){
 let f=lab();if(!Number.isInteger(i)||!pupils[i]||!groups[z]||!f.cards)return;
 f.cards[i]=z;f.selected=null;redrawCards()
}
function redrawCards(){
 const y=$(".words2")?.scrollTop||0;refreshLab();if($('.words2'))$('.words2').scrollTop=y
}
document.addEventListener('click',e=>{
 if(e.target.closest('#resetCards')){
  const f=lab();
  f.cards=Array(pupils.length).fill(0);
  f.selected=null;
  return redrawCards()
 }
 const c=e.target.closest('[data-card]'),z=e.target.closest('[data-zone]');
 if(!z)return;
 const f=lab();
 if(c){let i=+c.dataset.card;f.selected=f.selected===i?null:i;redrawCards()}
 else if(f.selected!=null)moveCard(f.selected,+z.dataset.zone)
});
document.addEventListener('dragstart',e=>{if(e.target.dataset.card!=null)e.dataTransfer.setData('text/plain',e.target.dataset.card)});
document.addEventListener('dragover',e=>{if(e.target.closest('[data-zone]'))e.preventDefault()});
document.addEventListener('drop',e=>{const z=e.target.closest('[data-zone]');if(!z)return;e.preventDefault();const v=e.dataTransfer.getData('text/plain');if(/^\d+$/.test(v))moveCard(+v,+z.dataset.zone)});

const places=[
 [["入り口",6,1,12,97,"古い店は南向きで、ここは店内へ通じる扉です。"],["引き伸ばし機",28,26,11,66,"引き伸ばし機の底板が緩んでいる。"],["壁の写真",39,16,20,32,"試し焼きの写真。縁が湿気でくっついている。"],["壁掛けカレンダー",59,9,9,50,"カレンダーは二〇〇一年で止まっている。"],["棚",72,3,25,94,"棚の中には空き瓶が数本残っているだけだ。"]],
 [["引き伸ばし機",5,2,28,95,"レンズキャップは紛失。機材は修理待ち。"],["現像バット",37,36,35,34,"この陶器のバットは、もう何年も乾いたままだ。"],["登記簿",44,67,19,32,'ledger'],["ラジオ",73,22,15,48,"古いラジオの電池ボックスは錆びついて開かない。"],["引き出し",89,8,10,68,"色あせた領収書が数枚。裏には「1巻1号、順番に登記」と書かれている。"]],
 [["フィルムケース",6,4,29,92,"どれも空っぽだ。残った包装には、1本24枚撮りと印刷されている。"],["ブリキ缶",36,28,24,62,'tin'],["新聞",59,23,19,73,"古新聞は額縁を包むためのものだ。"],["段ボール箱",79,1,20,98,"捨てられた印画紙。サイズはまちまちだ。"]]
];
function roomView(n){
 const f=lab(),items=places[n],item=f.scene===n?items[f.focus]:null;
 let v=item?.[5]||"写真の中の物をクリックして、周启明が当時つけた点検記録を見てください。";
 if(v==='ledger')v="<div class=\"ledger\"><h3>红星照相馆　撮影登記</h3><small>一九九九年七月　／　1巻1号 · 連続登記</small>"+["十三　方建国　　結婚　　　　037","十四　紡績工場　　団体　　　　038","十五　黄さん　　家族写真　　　039","十六　红星小学校　夏休み活動　　▓▓▓","十七　张先生　　証明写真　　　042","十八　李家　　　家族写真　　　043"].map(t=>'<div>'+t+'</div>').join('')+'</div>';
 if(v==='tin')v="<div class=\"tinLabel\">現 像 す る な</div><p class=\"taskNote\">開封リスト　·　ライトボックスに置く紙袋を選んでください</p><div class=\"rolls\">"+Array.from({length:24},(_,j)=>{let x=28+(j*7)%24;return act('roll:'+x,'▣ 0'+x,f.roll===x?'picked':'')}).join('')+'</div>';
 return panel("红星照相馆　/　映像の点検　2014.09","<p class=\"taskNote\">下の3つの場面を切り替え、写真の中の物をクリックして、その日のフィルムを見つけてください。</p><div class=\"labrow\">"+["暗室の入口","撮影作業台","収納棚"].map((t,i)=>linkLab('room'+i,(i===n?'◆ ':'')+t)).join('')+act('roomZoom',f.roomZoom?"ウィンドウに合わせる":"拡大して見る")+'</div><div class="roomScroll'+(f.roomZoom?' enlarged':'')+'"><div class="panorama" style="background-position:0 '+n*50+'%">'+items.map(([t,x,y,w,h],j)=>'<button class="hot" aria-label="'+t+'" data-action="lab" data-id="hot:'+j+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>').join('')+'</div></div><div class="captiontext">'+(item?'<b>'+item[0]+'</b>　':'')+v+'</div><p>'+navLink('compare',"照合ツール")+'　'+pLink('fake')+'</p>')
}
function filmId(r,j){
 if(r===40&&j===7)return 'original';
 if(r===41&&j===23)return 'gate';
 if(r===40&&j===3)return 'village';
 if(r===40&&j===5)return 'cinema';
 if(r!==40&&r!==41)return ['oldman','backdrop','street','village','cinema'][r%5];
 if(r===40&&j>8||r===41&&(j<14||j===22||j===24))return null;
 return 'extra'+((r===40?0:8)+(r===40?j-1:j-14)%8)
}
function frameArt(id){
 if(!id)return '<div class="shot blankFilm"></div>';
 if(!id.startsWith('extra'))return shot(byId(id));
 let n=+id.slice(5);
 return '<div class="shot extraFilm" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*100/3+'%"></div>'

}
function filmView(){
 const f=lab(),r=f.roll,j=f.frame||1,id=filmId(r,j);
 if(![40,41].includes(r))return panel("ネガ用ライトボックス　/　ロール 0"+r,"<p>紙袋のメモ　"+["町と村の民俗","セットの試し撮り","街並みの取材","田舎の風景","建物の記録写真"][r%5]+"　·　最初のコマの縮小見本のみ残存</p><div class=\"filmMain\">"+frameArt(id)+'</div><p>'+linkLab('room2',"« 箱に戻って別のフィルムを選ぶ")+'</p>');
 return panel("ネガ用ライトボックス　/　ロール 0"+r,"<p class=\"taskNote\">左右ボタンまたは下のネガストリップでコマを選び、ポジに変換してください。映像を確認したら「現在のコマを保存」を押してください。</p><small>紙袋の注記　·　空白のコマは未スキャン、またはひどく傷んだものです。ネガストリップは横にスクロールできます。</small><div class=\"labrow\">"+linkLab('room2',"« ロールを替える")+'　'+act('mode',f.pos?"ネガを見る":"ポジに変換")+'　'+act('prev','◀')+" 第 "+j+" コマ "+act('next','▶')+'</div><div class="filmMain '+(f.pos?'':'neg')+'" style="--exp:'+((f.exp||100)/100)+';--mag:'+(f.mag||1)+'">'+frameArt(id)+"</div><div class=\"labrow\">露出 <input id=\"exp\" type=\"range\" min=\"60\" max=\"170\" value=\""+(f.exp||100)+"\"> 倍率 <input id=\"mag\" type=\"range\" min=\"1\" max=\"2.5\" step=\".1\" value=\""+(f.mag||1)+'"></div><div class="strip">'+Array.from({length:24},(_,i)=>act('frame:'+(i+1),frameArt(filmId(r,i+1))+String(i+1).padStart(2,'0'),j===i+1?'at':'')).join('')+'</div><div class="labrow">'+act('keep',"現在のコマを保存")+navLink('compare',"比較ツールを開く")+pLink('fake')+'</div>'+feedback)
}
const defaults=id=>id==='gate'?{x:7,y:-5,z:108,r:2.5,a:54}:{x:-6,y:4,z:91,r:-3,a:55};
function bench(){
 let f=lab(),opts=['fake','original','gate',...S.noted].filter((id,i,a)=>a.indexOf(id)===i&&S.noted.includes(id)&&isOpen(byId(id)));
 let choose=(key,t)=>'<label>'+t+' <select id="'+key+"\"><option value=\"\">コレクションから読み込む</option>"+opts.map(id=>'<option value="'+id+'" '+(f[key]===id?'selected':'')+'>'+byId(id).code+' '+byId(id).title+'</option>').join('')+'</select></label>';
 let ok=f.base&&f.top&&f.top!==f.base,pose=f.pose||defaults(f.top);
 let steps="<p>人物 "+(f.personOK?'✓':"検証待ち")+"　背景 "+(f.gateOK?'✓':"検証待ち")+'</p>';
 if(S.stage===3 && (f.personOK||f.gateOK)){
  let next;
  if(f.personOK&&f.gateOK){
   next="2回の比較はどちらも記録済みです。提出できます。"+act('report',"2回の比較記録を周启明に渡す");
  }else{
   const target=f.personOK?'gate':'original';
   const title=f.personOK?"校門のネガ":"人物のネガ";
   const guide=f.personOK?"校門と枝を合わせてください。人物は重ならなくて構いません。":"小满のスカートの裾を合わせてください。背景は重ならなくて構いません。";
   if(!opts.includes(target))next="あと1枚足りません："+title+"。暗室に戻って見つけ、ポジに変換して現在のコマを保存してください。"+linkLab('room2',"暗室に戻ってネガを探す");
   else if(!opts.includes('fake'))next="先に帰校写真をフォルダに入れてください。"+pLink('fake',"帰校写真を開く");
   else if(f.base!=='fake'||f.top!==target)next="次は帰校写真を下絵にして、重ねるのは"+title+'。'+act('switchLayer',"重ねる："+title);
   else next=guide+"。位置を合わせたら「今回の重なった範囲を記録する」を押してください。";
  }
  steps='<div class="notice">'+steps+next+'</div>';
 }
 return panel("青渓映像比較ツール　Ver. 1.02","<p class=\"taskNote\">フォルダから帰校写真を下絵として読み込み、人物と校門をそれぞれ確認してください。"+linkLab('room2',"暗室に戻る")+'　'+pLink('fake',"帰校写真を見る")+'</p><div class="labrow">'+choose('base',"下絵")+choose('top',"重ねる画像")+'</div>'+(ok?'<div class="scope" id="scope">'+shot(byId(f.base))+'<div id="layer" style="'+poseCSS(pose)+'">'+shot(byId(f.top))+"</div></div><small class=\"taskNote\">重ねる画像をドラッグし、ホイールか下のスライダーで拡大縮小してください。差分モードでは、重なった部分がほぼ黒くなります。</small><div class=\"labrow\">"+act('diff',pose.diff?"通常モード":"差分モード")+act('hide',pose.hide?"重ねる画像を表示":"重ねる画像を隠す")+act('zero',"リセット")+'</div>'+[['z',"拡大縮小",75,130,.5],['r',"回転",-8,8,.1],['a',"透明度",0,100,1]].map(([id,t,l,h,s])=>'<label class="slider">'+t+'<input type="range" id="pose'+id+'" min="'+l+'" max="'+h+'" step="'+s+'" value="'+pose[id]+'"><output>'+pose[id]+'</output></label>').join('')+act('align',"今回の重なった範囲を記録する"):"<p class=\"notice\">先にネガ用ライトボックスで必要なコマを保存し、帰校写真をフォルダに入れてください。異なる2枚の映像を選んでください。</p>")+feedback+steps+'　'+journal())
}
function poseCSS(p){return 'transform:translate('+p.x+'%,'+p.y+'%) rotate('+p.r+'deg) scale('+p.z/100+');opacity:'+(p.hide?0:p.diff?1:p.a/100)+';mix-blend-mode:'+(p.diff?'difference':'normal')}
function drawPose(){let p=lab().pose;$('#layer').style.cssText=poseCSS(p);for(let key of ['z','r','a']){let x=$('#pose'+key);x.value=p[key];x.nextElementSibling.textContent=p[key]}save()}
function refreshLab(){save();render()}
function scanValue(v){
 let f=lab();f.scan=v;$('#beam').style.left=v+'%';$('#positive').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#sweep').value=v;
 if(v>=96){f.cross=true;$('#scanMsg').textContent="戻って、子どものそばにいる人物に注目してください。"}
 if(v<=64&&f.cross){f.p96=true;remember('p96')}
 if(f.p96)$('#scanMsg').innerHTML="✓ ネガの中に彼女はいない。　"+journal();save()
}
function labAction(id){
 let [op,arg]=id.split(':'),j=Number(arg),f=lab();
 switch(op){
 case 'go':return go('lab',arg);
 case 'submit0':if(S.stage!==0)return;if(!f.p87||!f.p94||!f.p96)return showMsg("引き取り手のいた集合写真で、まだ確かめていないものがあります。");return advance();
 case 'submit1':if(S.stage!==1)return;if(!S.seen.includes('outing')||!S.seen.includes('m1'))return showMsg("先に许愿の秋の遠足の写真と告知を照らし合わせてください。");return advance();
 case 'resetBits':delete f.bits;break;
 case 'toggleBride':f.digital=!f.digital;break;
 case 'seal':f.found=true;return go('lab','sudoku');
 case 'cell':if(grid[j]!=='0')return;f.cursor=j;break;
 case 'digit':return digit(arg);
 case 'pencil':f.pencil=!f.pencil;break;
 case 'undo':if(f.undo.length)f.cells=f.undo.pop();break;
 case 'clear':f.undo.push(f.cells.slice());f.cells.fill('');break;
 case 'fill':{let z=grid[f.cursor]==='0'&&f.cells[f.cursor]!==solution[f.cursor]?f.cursor:f.cells.findIndex((c,i)=>grid[i]==='0'&&c!==solution[i]);if(z<0)return;f.pencil=false;f.cursor=z;return digit(solution[z])}
 case 'send2':if(S.stage!==2||!f.cinema)return;if(!['reply2','statement','roster','storm'].every(k=>S.seen.includes(k)))return showMsg("先に《その扉》、聞き取りの要約、地方の昔話の中の豪雨報道を読み終えてください。");return advance();

 case 'roomZoom':f.roomZoom=!f.roomZoom;break;
 case 'hot':{
  const left=$('.roomScroll').scrollLeft;
  f.scene=+activeDoc.slice(-1);f.focus=j;
  if(f.scene===1&&j===2)f.ledger=true;
  refreshLab();$('.roomScroll').scrollLeft=left;return
 }
 case 'roll':f.roll=j;f.frame=1;f.pos=false;f.mag=1;f.exp=100;return go('lab','film');
 case 'frame':case 'prev':case 'next':f.frame=op==='frame'?j:Math.max(1,Math.min(24,f.frame+(op==='prev'?-1:1)));refreshLab();$('.strip .at')?.scrollIntoView({block:'nearest',inline:'center'});return;
 case 'mode':f.pos=!f.pos;refreshLab();$('.strip .at')?.scrollIntoView({block:'nearest',inline:'center'});return;
 case 'keep':{const photo=filmId(f.roll,f.frame);if(!f.ledger)return showMsg("先に作業台で登記簿を見て、撮影日を確認してください。");if(!f.pos)return showMsg("先にポジに変換して画面を確認してください。");if(!['gate','original'].includes(photo))return showMsg("このコマには、照合できる人物も校門もありません。");f[photo]=true;remember(photo);return showMsg("保存しました："+byId(photo).code+'　'+byId(photo).title+(f.gate&&f.original?(S.noted.includes('fake')?"。2コマとも整理済みです。比較ツールを開けます。":"。2コマとも整理済みです。帰校写真もフォルダに入れてください。"):''),true)}
 case 'switchLayer':{
  const target=f.personOK?'gate':'original';
  if(!S.noted.includes(target)||!S.noted.includes('fake'))return;
  f.base='fake';f.top=target;f.pose=defaults(target);
  refreshLab();$('#scope').scrollIntoView({block:'center'});return
 }
 case 'diff':case 'hide':f.pose[op]=!f.pose[op];break;
 case 'zero':f.pose=defaults(f.top);break;
 case 'align':{
 let p=f.pose;if(f.base!=='fake'||!['original','gate'].includes(f.top))return showMsg("帰校写真を下絵にして、その日の元のネガを読み込んでください。");
 if(p.hide||(!p.diff&&(p.a<10||p.a>90)))return showMsg("先に両方のレイヤーが見えるようにしてください。");
 if(Math.abs(p.x)>1.55||Math.abs(p.y)>1.95||Math.abs(p.z-100)>2||Math.abs(p.r)>1)return showMsg("まだずれています。軒先かスカートの裾を合わせて、倍率と角度を微調整してみてください。");
 let girl=f.top==='original';f[girl?'personOK':'gateOK']=true;refreshLab();
 showMsg(girl?"スカートのひだまでぴったり合っています。":"校門と枝がすべて重なっています。",true);
 $('#response + .notice')?.scrollIntoView({block:'nearest'});return}
 case 'report':if(f.gateOK&&f.personOK&&S.stage===3){S.compare=true;remember('compare');return advance()}return;
 }

 refreshLab()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action="lab"]');if(el?.dataset.action==='lab')return labAction(el.dataset.id);
 if(!e.target.closest('#bridal')||!lab().digital)return;
 const r=$('#bridal').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 if(x<.24&&y>.14&&y<.95){lab().p94=true;remember('p94');refreshLab()}else showMsg("花嫁の隣を見てください。")
});
document.addEventListener('submit',e=>{
 const id=e.target.id;if(!['paper','unlock','who','absence'].includes(id))return;
 e.preventDefault();let d=new FormData(e.target),get=k=>String(d.get(k)||'').trim(),f=lab();
 if(id==='paper'){f.year=get('year');f.query=get('query');refreshLab()}
 if(id==='unlock'){if(get('pass')!==passcode)return showMsg("パスワードが合いません。左から右の順に読み、印刷された数字は飛ばしてください。");f.unlocked=true;remember('missing');go('doc','missing')}
 if(id==='who'){if(get('who')!=="林小满")return showMsg("许愿はこの名前を覚えていません。元の告知を確認してください。");f.named=true;go('message','m1')}
 if(id==='absence'&&S.stage===2){
 if(!f.cards||f.cards.includes(0))return showMsg("まだ整理していない名前カードがあります。");
 if(f.cards.filter(g=>g===5).length!==3)return showMsg("映画館へ行った3人の名前カードを、問題の下に置いてください。");
 if(destinations.some((g,i)=>f.cards[i]!==g))return showMsg("誰かの位置が証言と合っていません。途中で場所を替えたのは誰か、最初の笛が鳴ったとき誰と誰がまだ一緒にいたか、もう一度見てください。");
 f.cinema=true;save();return go('mail')}

});
document.addEventListener('input',e=>{
 let x=e.target,k=x.id;
 if(!k)return;
 let f=lab();
 if(k==='levelContrast'){setZoom();return}
 if(k==='sweep')return scanValue(+x.value);
 if(['scratch','pass'].includes(k)){f[k==='scratch'?'notes':'pass']=x.value;save()}
 if(k==='exp'||k==='mag'){f[k]=+x.value;$('.filmMain').style.setProperty('--'+k,k==='exp'?f[k]/100:f[k]);save()}
 if(k.startsWith('pose')){f.pose[k.slice(-1)]=+x.value;drawPose()}
});
document.addEventListener('change',e=>{if(['base','top'].includes(e.target.id)){let f=lab();f[e.target.id]=e.target.value;f.pose=defaults(f.top);refreshLab()}});
let gesture;
const bound=(n,min,max)=>Math.min(max,Math.max(min,n));
function probe(e,t){const r=t.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
document.addEventListener('pointerdown',e=>{
 let el=e.target.closest?.('.piece,#scope,.scanFrame,#photoZoom,#fullZoom');if(!el||e.button!==0)return;
 let type=el.dataset.piece!=null?'piece':el.id==='scope'?'align':el.classList.contains('scanFrame')?'scan':'mark';
 if(type==='mark'&&(page!=='photo'||activeDoc!=='p87'||S.ending))return;
 const item=type==='piece'?lab().bits.find(b=>b.id===+el.dataset.piece):type==='align'?lab().pose:null;
 if(item?.lock)return;
 gesture={el,type,item,px:e.clientX,py:e.clientY,ox:item?.x,oy:item?.y,id:e.pointerId};
 if(type!=='mark'&&e.isTrusted)el.setPointerCapture(e.pointerId);
 if(type==='piece')el.style.zIndex=10;
 if(type==='scan')scanValue(bound(probe(e,el)[0]*100,0,100))
});
document.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const {el,item,type,px,py,ox,oy}=gesture,rx=e.clientX-px,ry=e.clientY-py;
 if(Math.abs(rx)+Math.abs(ry)>5)gesture.moved=true;
 if(type==='scan')return scanValue(bound(probe(e,el)[0]*100,0,100));
 if(!item||!gesture.moved)return;
 if(type==='piece'){
 let cx=item.id%3*33.33+16.67,cy=item.id<3?25:75;
 item.x=bound(ox+rx/el.clientWidth*100,10-cx,90-cx);item.y=bound(oy+ry/el.clientHeight*100,14-cy,86-cy);el.style.transform=piecePose(item)
 }else{item.x=bound(ox+rx/el.clientWidth*100,-45,45);item.y=bound(oy+ry/el.clientHeight*100,-45,45);drawPose()}
});
document.addEventListener('pointercancel',()=>gesture=null);
document.addEventListener('pointerup',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 let {el,item,type,moved}=gesture;gesture=null;
 if(type==='piece'){if(!moved)item.r=(item.r+1)%4;lockBit(item)}
 if(type==='mark'&&!moved&&Date.now()-(window.__pinchAt||0)>400){
 let [x,y]=probe(e,el.firstElementChild);
 if(brightness>=116&&x>.82&&x<.995&&y>.15&&y<.9){
 lab().p87=true;remember('p87');showMsg("✓ 暗がりにもう一人、子どもがいます。調査ノートに記録しました。",true);
 }else showMsg(brightness<116?"暗部が暗すぎます。少し明るくしてから印をつけてください。":"ここには人の形が見えません。")
 }
});
document.addEventListener('keydown',e=>{
 if(e.target.matches?.('input,textarea,select'))return;
 if(page==='lab'&&activeDoc==='sudoku'&&!lab().unlocked&&lab().cells&&/^[0-9]$/.test(e.key)){digit(e.key);return}
 if(e.target.dataset?.piece==null)return;
 let b=lab().bits.find(x=>x.id===+e.target.dataset.piece);
 if(!b||b.lock)return;
 if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Enter'].includes(e.key))return;
 e.preventDefault();
 if(e.key==='Enter')b.r=(b.r+1)%4;
 else b[e.key==='ArrowUp'||e.key==='ArrowDown'?'y':'x']+=['ArrowUp','ArrowLeft'].includes(e.key)?-5:5;
 lockBit(b);$('[data-piece="'+b.id+'"]')?.focus()
});
document.addEventListener('wheel',e=>{
 if(e.target.closest?.('#scope')){e.preventDefault();lab().pose.z=bound(lab().pose.z-Math.sign(e.deltaY)*.5,75,130);drawPose()}
},{passive:false})

function sudokuGuide(){
 const tiles=Array.from({length:81},(_,i)=>{
 const r=Math.floor(i/9),c=i%9,x=c*32,y=r*32;
 const mark=i===4, digit=mark?'?':(r===0||c===4||(r<3&&c>=3&&c<=5))?(r*3+Math.floor(r/3)+c)%9+1:'';
 return '<rect x="'+x+'" y="'+y+'" width="32" height="32" fill="'+(mark?'#ffd274':r===0?'#d6eaff':c===4?'#ddf2d7':digit?'#f7dedb':'#fff')+'" stroke="#aaa"/><text x="'+(x+16)+'" y="'+(y+23)+'" text-anchor="middle" font-size="19">'+digit+'</text>'
 }).join('');
 return "<details class=\"sdkHelp\"><summary>数独の遊び方が分からない？ クリックして図解と操作説明を見る</summary><h3>一、まず横の行、縦の列、九つのマスを見る</h3>どの行も、どの列も、太い線で囲まれた 3 × 3 の小さな区画も、1から9までを入れ、各数字は一度だけ使います。数字を小さい順に並べる必要はありません。<svg viewBox=\"-2 -2 292 292\" role=\"img\" aria-label=\"例の1行目は1、2、3、4、はてな、6、7、8、9で、はてなには5が入る\">"+tiles+"<path d=\"M0 0H288V288H0Z M96 0V288 M192 0V288 M0 96H288 M0 192H288\" stroke=\"#39372e\" stroke-width=\"3\" fill=\"none\"/></svg><b>例の図で、下の実際の問題とは関係ありません。</b> 青い1行目を見ると、空いているのは黄色のはてなだけなので、足りない数は5です。緑の縦の列と、上の真ん中の太い枠を見ても、どちらにも5はないので、ここに5を入れられます。<h3>二、空きマスが多いときは？</h3>まず数字の多い行、列、区画から始めましょう。たとえば、ある行に足りないのが2と7だけなのに、空きマスの片方の列にはすでに7があれば、そのマスには2しか入りません。1マス入れるごとに、周りに新しい手がかりがないか見直してください。<p>先に空きマスをクリックし、次に下の数字をクリックするか、キーボードの数字キーを押してください。灰色の地の数字は変えられず、赤字は重複を表します。「鉛筆」を押すと候補の数をいくつかメモでき、もう一度押すと鉛筆モードを抜けて、確定した答えを入れられます。間違えたら「消す」か「取り消す」を使い、行き詰まったら空きマスを選んで「1マス埋めてもらう」を押してください。</p><h3>三、パスワードの取り方は？</h3>まず、もともと数字が1つだけ印刷されていた横の行を探してください。必要なら先にほかの行を解き、最後にその行の印刷された数字を飛ばして、自分で補った8つの数だけを写してください。<div class=\"sdkSample\">3 8 1 <del>6</del> 4 9 2 7 5</div>たとえば、上の消された6は問題で与えられたものなので、例のパスワードは <b>38149275</b> です。下の実際の問題から出したパスワードで確認してください。</details>"
}
