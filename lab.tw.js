'use strict';
const lab=()=>S.lab||(S.lab={}), act=(id,t,c='')=>btn('lab',id,t,c), linkLab=(id,t)=>act('go:'+id,t,'link'), journal=()=>navLink('investigate',"返回調查筆記"), remember=id=>{seen(id);if(!S.noted.includes(id))S.noted.push(id);save()};
const showMsg=(t,pass=false)=>{let n=$('#response');if(n){n.className=pass?'success':'error';n.textContent=t;n.scrollIntoView?.({block:'nearest'})}};
const feedback='<div id="response" role="status"></div>';
const hints=[
["先看留言板。認領過照片的人，最清楚照片裡本來都有誰。","開啟三戶人家的照片詳情。調亮夫妻照，補好婚照，推過掃描線。","A-0087 右邊有個孩子。A-0196 拼好後切換版本。A-0241 把掃描線拖到最右再向左退。"],
["許願說的十五年前，是從網站成立那年往前算。","在報刊館查 1999 年的尋人啟事。驗證碼只讀某一行新填的格子。","找到只有一個印刷數字的那行，略過它。按行、列和宮排除數字。需要時用「幫填一格」。"],
["先分清誰去了哪裡，再找出後來換過地方的人。","留意竹竿、鉛筆和棋盤。最後一次見到他們的人在哪裡？","雜貨鋪四人，河邊五人，祠堂和曬穀場各三人。剩下三人去了電影院。"],
["翻看工作臺上的登記簿，再到儲物架找鐵皮盒。","卷號連續。039 和 042 中間是兩卷。找村裡的人像和無人的校門。","儲存 040 的第 07 格與 041 的第 23 格，並確認返校照已收藏。把兩張底片分別疊到返校照上，用差值檢查深色重合區域。"]
];
function nextHint(el){let tips=hints[S.stage]||[stages[S.stage].hint],v=el.nextElementSibling;
 if(!v||!v.classList.contains('hint')){el.insertAdjacentHTML('afterend','<div class="hint" data-step="0"></div>');v=el.nextElementSibling}
 let j=+v.dataset.step;if(j>=tips.length){v.remove();el.textContent="檢視提示";return}v.textContent=tips[j];v.dataset.step=j+1;el.textContent=j+1===tips.length?"收起提示":"再提示一點"}
function freeNotes(){return "<details class=\"scratch\"><summary>個人手記　·　本機自動儲存</summary><textarea id=\"scratch\" maxlength=\"4000\" placeholder=\"寫下編號、日期或推測……\">"+esc(lab().notes)+'</textarea></details>'}
function paperLink(){return panel("青溪縣地方報刊數字檔案館",linkLab('paper',"查閱舊報刊　»"))}
function letterLinks(id){const link=({lead:linkLab('paper',"前往報刊檔案館"),m3:linkLab('room0',"檢視暗房清點影像"),m0:navLink('guest',"檢視認領留言")}[id]||'');return link?'<p>'+link+'</p>':''}
function docExtra(id){return ({roster:linkLab('match',"整理姓名卡 »"),statement:journal(),missing:lab().named?journal():linkLab('name',"給許願回信"),boxlog:linkLab('room2',"回到儲物架"),case:pLink('fake',"收藏返校照請開啟影像詳情")})[id]||''}
function photoIntro(id){
 if(S.ending)return '';
 const text={p87:"先把照片下方的「亮度」滑塊向右拖，再單擊照片裡多出來的人。放大後可按住拖動照片，手機可雙指縮放。",p94:linkLab('repair',"阿琴上傳了六張碎片 · 復原舊婚照"),p96:linkLab('scan',"檢視燈箱底片與掃描件")};
 if(!text[id])return id==='fake'?"<p class=\"taskNote\">請將此照收入資料夾，再使用 "+navLink('compare',"比對工具")+'</p>':'';
 return '<div class="notice taskNote">'+text[id]+(id==='p87'?"<label class=\"labRange\">對比度 <input id=\"levelContrast\" type=\"range\" min=\"60\" max=\"160\" value=\"92\"></label>"+feedback:'')+(lab()[id]?" ✓ 已記錄　"+journal():'')+'</div>'
}
function advance(){S.completed.push(S.stage++);S.visits++;save();go('mail')}
function notebook(){
 const f=lab(),line=(key,t)=>'<li>'+(f[key]?'✓　':'')+t+'</li>',list=[
 ()=>"<p class=\"taskNote\">把留言裡的說法和照片本身對一對。找到異常時在照片詳情中操作。</p>"+navLink('guest',"認領留言")+'　'+navLink('gallery',"影像檔案")+'<ul>'+['p87','p94','p96'].filter(id=>f[id]).map((id,i)=>line(id,pLink(id)+'　'+({p87:"暗處還有個孩子。",p94:"當年的相紙上沒有她。",p96:"底片裡看不見，掃出來卻有。"})[id])).join('')+'</ul>'+act('submit0',"將調查結果交給站長"),
 ()=>btn('mail','lead',"重讀許願來信",'link')+'　'+linkLab('paper',"報刊檔案館")+'<p>'+(f.named?btn('mail','m1',"許願的回信",'link')+'　'+(isOpen(byId('outing'))?pLink('outing'):'')+'<p>'+act('submit1',"確認身份，追問最後一次見面")+'</p>':f.unlocked?dLink('missing')+'　'+linkLab('name',"填入女孩姓名"):"找出當年的尋人啟事，給許願回信。")+'</p>',
 ()=>f.cinema?boardDone():btn('mail','m2',"許願的信",'link')+'　'+navLink('archives',"地方舊聞")+"<p class=\"taskNote\">根據許願來信中的手記，整理姓名卡，查出去了電影院的三個人。</p>"+linkLab('match',"開啟姓名卡"),
 ()=>btn('mail','m3',"重看站長來信",'link')+'　'+linkLab('room0',"進入暗房現場影像")+'<ul>'+line('original',f.original?pLink('original'):"石橋村的人像")+line('gate',f.gate?pLink('gate'):"學校門口的底片")+'<li>'+pLink('fake')+'</li></ul>'+navLink('compare',"開啟影像比對工具")
 ];
 return panel("調查筆記 · "+stages[S.stage].name,list[S.stage]()+feedback+freeNotes())
}
function labView(){
 const k=activeDoc,f=lab();let h;
 if(k==='repair')h=repair();
 if(k==='scan')h=scan();
 if(S.stage>=1){
 if(k==='paper')h=paper();
 if(k==='sudoku'&&f.found)h=f.unlocked?panel("查閱已通過",dLink('missing')):sudoku();
 if(k==='name'&&f.unlocked)h=panel("回覆許願 · 那個女孩","<form id=\"who\">啟事上的姓名　<input name=\"who\" required maxlength=\"10\"> <button>寄出回信</button></form>"+feedback)
 }
 if(k==='match'&&S.stage>=2)h=matchView();
 if(S.stage>=3&&k.startsWith('room'))h=roomView(+k.slice(-1));
 if(S.stage>=3&&k==='film'&&f.roll)h=filmView();
 return (h||panel("檔案","請先核對調查筆記。"))+'<div class="stageFooter">'+journal()+'</div>'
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
 let f=lab();if(f.joined)return panel("原相紙與網站掃描件","<p class=\"taskNote\">兩張影像來自同一次拍攝。切換到網站掃描件，單擊與舊相紙不同的位置。</p><div id=\"bridal\" class=\"inspect\">"+(f.digital?shot(byId('p94')):'<div class="shot sheetD" style="background-position:0 0"></div>')+'</div><p>'+act('toggleBride',f.digital?"檢視舊相紙":"切換到網站掃描件")+'　'+(f.p94?"✓ 已記錄":"請在掃描件上點出不同之處")+'</p>'+feedback);
 f.bits=f.bits??[4,0,5,2,1,3].map((id,i)=>({id,r:[1,3,0,2,1,3][i],x:i%3*33-34*(id%3),y:Math.floor(i/3)*50-50*Math.floor(id/3)}));
 return panel("相紙修復　/　1994 · 新婚紀念","<p class=\"taskNote\">拖動碎片，輕點旋轉。平直的邊朝外，擺正後靠近原位會吸附。也可以用方向鍵移動、回車旋轉。</p><div class=\"pieces\">"+f.bits.map(b=>{
 const clip=edges[b.id].split(',').map(t=>t.split(' ').join('% ')+'%').join(',');
 return '<div data-piece="'+b.id+'" tabindex="0" class="piece sheetD '+(b.lock?'fixed':'')+'" style="clip-path:polygon('+clip+');transform-origin:'+(b.id%3*33.33+16.67)+'% '+(b.id<3?25:75)+'%;transform:'+piecePose(b)+'"></div>'}).join('')+'</div><p>'+act('resetBits',"重鋪碎片")+'　'+f.bits.filter(b=>b.lock).length+" / 6 已拼合</p>")
}
function piecePose(b){return 'translate('+b.x+'%,'+b.y+'%) rotate('+b.r*90+'deg) scale('+(b.lock?1:.69)+')'}
function lockBit(b){
 if(!b.r&&Math.abs(b.x)<9&&Math.abs(b.y)<11)Object.assign(b,{x:0,y:0,lock:true});
 if(lab().bits.every(x=>x.lock))lab().joined=true;save();render()
}
function scan(){
 let f=lab(),v=f.scan||0;
 return panel("家庭檔案　/　燈箱與掃描預覽","<p class=\"taskNote\">左側為掃描結果，右側為燈箱上的底片。把掃描線來回移過可疑的區域。</p><div class=\"scanFrame\"><div class=\"shot sheetD neg\" style=\"background-position:100% 0\"></div><div id=\"positive\" style=\"clip-path:inset(0 "+(100-v)+'% 0 0)">'+shot(byId('p96'))+'</div><i id="beam" style="left:'+v+"%\"></i></div><input aria-label=\"移動掃描線\" id=\"sweep\" type=\"range\" min=\"0\" max=\"100\" value=\""+v+'"><div class="taskNote" id="scanMsg">'+(f.p96?"✓ 已記錄　"+journal():f.cross?"往回退，留意孩子身邊的人。":"燈箱預覽　／　拖動滑塊")+'</div>')
}
const papers=[['07-12',"暑期青少年安全教育活動","本縣中小學陸續放假，各校將組織學生參加安全教育。"],['07-15',"紡織廠職工技能比賽","城南紡織廠本週舉行職工技能比賽。"],['07-18',"尋人啟事","紅星小學 女學生 失蹤 尋人 石橋村 暑假"],['07-19',"我縣山區遭遇持續暴雨","石橋村 山區"],['07-21',"縣圖書館暑期開放時間","少兒閱覽室暑期每週二至週日開放。"],['07-25',"青溪水庫建設進展","石橋村等地的搬遷工作仍在進行。"]];
function paper(){
 const f=lab(),q=f.query||'',matches=f.year==='1999'?papers.map(([date,title,body],i)=>[i,date,title,body]).filter(a=>!q||a.join(' ').includes(q)):[];
 return panel("青溪縣地方報刊數字檔案館","<div class=\"newshead\">青 溪 日 報<small>合訂本檢索　1985 — 2014</small></div><form id=\"paper\" class=\"labrow\"><label>年份 <input name=\"year\" type=\"text\" inputmode=\"numeric\" required size=\"5\" maxlength=\"4\" value=\""+esc(f.year)+"\"></label><label>選填關鍵詞 <input name=\"query\" size=\"11\" value=\""+esc(q)+"\"></label><button>查閱</button></form>"+(f.year?matches.length?'<ul class="list">'+matches.map(([i,date,title,body])=>'<li>'+date+'　'+(i===2?(f.unlocked?dLink('missing'):act('seal',"尋人啟事　[涉及未成年人 · 驗證後查閱]",'link')):i===3?dLink('storm'):('<details><summary>'+title+'</summary>'+body+'</details>'))+'</li>').join('')+'</ul>':"<p>未找到資料。請確認年份，或清空關鍵詞後只按年份搜尋。</p>":"<p class=\"taskNote\">請輸入要找的報紙年份。</p>"))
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
 return panel("青溪日報　/　歷史檔案查閱驗證","<p>這份舊報刊登了未成年人的姓名和失蹤資訊。為防止程式批次採集，本館對這類過期啟事只公開目錄。查閱正文前，請完成一次人工驗證。</p>"+sudokuGuide()+"<p class=\"taskNote\">找出題面中唯一有 8 個空格的橫行。按數獨規則解出這一行，從左到右跳過原有數字，把新填的 8 位數字輸入「查閱密碼」。無需填滿整盤。</p><div class=\"sdk\">"+values.map((x,i)=>"<button aria-label=\"第"+(Math.floor(i/9)+1)+"行第"+(i%9+1)+"列\" data-action=\"lab\" data-id=\"cell:"+i+'" class="'+(grid[i]!=='0'?'given':i===f.cursor?'chosen':related(i,f.cursor)?'peer':'')+(x&&values.some((v,j)=>v===x&&j!==i&&related(i,j))?' conflict':'')+'">'+(x||'<small>'+esc(f.cells[i].slice(1))+'</small>')+'</button>').join('')+'</div><div class="sdkkeys">'+Array.from('123456789',n=>act('digit:'+n,n)).join('')+'</div><div class="labrow">'+act('pencil',f.pencil?"鉛筆 ✓":"鉛筆")+act('digit:0',"擦除")+act('undo',"撤銷")+act('clear',"清空")+act('fill',"幫填一格")+"</div><form id=\"unlock\" class=\"labrow\">查閱密碼 <input id=\"pass\" name=\"pass\" inputmode=\"numeric\" size=\"9\" maxlength=\"8\" value=\""+esc(f.pass)+"\"><button>驗證</button></form>"+feedback)
}
function digit(n){
 let f=lab(),i=f.cursor,c=f.cells[i],a=c.startsWith('.')?c.slice(1):'';
 f.undo.push(f.cells.slice());if(f.undo.length>120)f.undo.shift();
 f.cells[i]=n==='0'?'':!f.pencil?n:'.'+(a.includes(n)?a.replace(n,''):Array.from(a+n).sort().join(''));save();render()
}
const pupils="孫旭 許願 吳曉明 周蕾 張峰 黃婷 李佳 趙強 羅潔 徐勇 顧曉芸 馬平 葉濤 林小滿 王寧 高敏 陳濤 方琴".split(' ');
const groups=["待整理","雜貨鋪","河邊","老祠堂","曬穀場","電影院"];
const destinations=[1,5,1,2,4,2,2,1,3,4,5,1,3,5,4,3,2,2];
function boardDone(){
 const f=lab();return btn('mail','reply2',"許願的新信 · 那扇門",'link')+'　'+navLink('archives',"地方舊聞")+"<p class=\"taskNote\">核對信中的詢問摘要和當年的暴雨報道，再將記錄交給周啟明。</p>"+act('send2',"提交調查記錄")
}
function matchView(){
 const f=lab();
 if(S.stage>2)return panel("活動記錄",dLink('statement'));
 if(f.cinema)return panel("第一次集合哨",boardDone()+feedback);
 if(!S.seen.includes('roster'))return panel("活動記錄",btn('mail','m2',"先開啟許願來信中的手記",'link'));
 f.cards=f.cards||Array(pupils.length).fill(0);
 const notes=docById('roster').body.slice(2).map(t=>{
  const [name,words]=t.split('｜');
  return '<p><b>'+name+'</b>　'+words+'</p>'
 }).join('');
 const zones=groups.map((place,g)=>{
  const cards=pupils.map((name,i)=>f.cards[i]===g?'<button type="button" draggable="true" data-card="'+i+'" class="slip '+(f.selected===i?'picked':'')+'">'+name+'</button>':'').join('');
  const title=g===5?"去了電影院的三個孩子是誰？（"+f.cards.filter(z=>z===5).length+'/3）':place;
  return '<div class="cardZone" data-zone="'+g+'"><button type="button" data-zone="'+g+'">'+title+'</button>'+cards+'</div>'
 }).join('');
 return panel("石橋村 · 第一次集合哨",
  "<p class=\"taskNote\">把 18 張姓名卡拖到第一次哨響時各人所在的地點。也可以先點姓名，再點地點。讀到新的線索，隨時可以改放。最後把去電影院的三張卡放到問題下方。</p>"+
  '<div class="ledger2"><div class="words2">'+notes+'</div><form id="absence">'+zones+"<div class=\"stackBtns\"><button type=\"submit\">寄給許願</button><button type=\"button\" id=\"resetCards\" title=\"把全部姓名卡放回待整理區\">一鍵還原</button></div>"+feedback+'</form></div>')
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
 [["門口",6,1,12,97,"舊店朝南，這裡是通往店堂的門。"],["放大機",28,26,11,66,"放大機的底板已經鬆動。"],["掛照",39,16,20,32,"試印照片，邊緣受潮粘連。"],["掛曆",59,9,9,50,"日曆停在二〇〇一年。"],["櫃子",72,3,25,94,"櫃裡只剩幾隻空瓶。"]],
 [["放大機",5,2,28,95,"鏡頭蓋已遺失，器材待修。"],["顯影盤",37,36,35,34,"這套瓷盤已經幹了很多年。"],["登記簿",44,67,19,32,'ledger'],["收音機",73,22,15,48,"老收音機的電池倉鏽死了。"],["抽屜",89,8,10,68,"幾張褪色的收據。紙背寫著：一卷一號，順序登記。"]],
 [["膠捲筒",6,4,29,92,"全是空筒。留下的包裝上印著每卷 24 張。"],["鐵皮盒",36,28,24,62,'tin'],["報紙",59,23,19,73,"舊報紙是用來包相框的。"],["紙箱",79,1,20,98,"廢棄的放大紙，尺寸不一。"]]
];
function roomView(n){
 const f=lab(),items=places[n],item=f.scene===n?items[f.focus]:null;
 let v=item?.[5]||"點選照片裡的物件，檢視周啟明當時的清點記錄。";
 if(v==='ledger')v="<div class=\"ledger\"><h3>紅星照相館　攝製登記</h3><small>一九九九年七月　／　一卷一號 · 連續登記</small>"+["十三　方建國　　結婚　　　　037","十四　紡織廠　　集體　　　　038","十五　黃女士　　全家福　　　039","十六　紅星小學　暑期活動　　▓▓▓","十七　張先生　　證件　　　　042","十八　李家　　　全家福　　　043"].map(t=>'<div>'+t+'</div>').join('')+'</div>';
 if(v==='tin')v="<div class=\"tinLabel\">請 勿 衝 印</div><p class=\"taskNote\">開盒清單　·　選擇要放到燈箱上的紙套</p><div class=\"rolls\">"+Array.from({length:24},(_,j)=>{let x=28+(j*7)%24;return act('roll:'+x,'▣ 0'+x,f.roll===x?'picked':'')}).join('')+'</div>';
 return panel("紅星照相館　/　清點影像　2014.09","<p class=\"taskNote\">切換下方三個場景，點選照片中的物品，找出當天的膠捲。</p><div class=\"labrow\">"+["暗房入口","攝影工作臺","儲物架"].map((t,i)=>linkLab('room'+i,(i===n?'◆ ':'')+t)).join('')+act('roomZoom',f.roomZoom?"適應視窗":"放大檢視")+'</div><div class="roomScroll'+(f.roomZoom?' enlarged':'')+'"><div class="panorama" style="background-position:0 '+n*50+'%">'+items.map(([t,x,y,w,h],j)=>'<button class="hot" aria-label="'+t+'" data-action="lab" data-id="hot:'+j+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>').join('')+'</div></div><div class="captiontext">'+(item?'<b>'+item[0]+'</b>　':'')+v+'</div><p>'+navLink('compare',"比對工具")+'　'+pLink('fake')+'</p>')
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
 if(![40,41].includes(r))return panel("底片燈箱　/　卷 0"+r,"<p>紙套備註　"+["鄉鎮民俗","佈景試拍","街景採風","鄉間風光","建築留影"][r%5]+"　·　僅留首格縮樣</p><div class=\"filmMain\">"+frameArt(id)+'</div><p>'+linkLab('room2',"« 回盒中另選膠捲")+'</p>');
 return panel("底片燈箱　/　卷 0"+r,"<p class=\"taskNote\">用左右按鈕或下方底片條選格，轉為正片。確認影像後點「儲存當前格」。</p><small>紙套附註　·　空白格為未掃描或嚴重受損，底片條可橫向滾動。</small><div class=\"labrow\">"+linkLab('room2',"« 換卷")+'　'+act('mode',f.pos?"檢視負片":"轉為正片")+'　'+act('prev','◀')+" 第 "+j+" 格 "+act('next','▶')+'</div><div class="filmMain '+(f.pos?'':'neg')+'" style="--exp:'+((f.exp||100)/100)+';--mag:'+(f.mag||1)+'">'+frameArt(id)+"</div><div class=\"labrow\">曝光 <input id=\"exp\" type=\"range\" min=\"60\" max=\"170\" value=\""+(f.exp||100)+"\"> 倍率 <input id=\"mag\" type=\"range\" min=\"1\" max=\"2.5\" step=\".1\" value=\""+(f.mag||1)+'"></div><div class="strip">'+Array.from({length:24},(_,i)=>act('frame:'+(i+1),frameArt(filmId(r,i+1))+String(i+1).padStart(2,'0'),j===i+1?'at':'')).join('')+'</div><div class="labrow">'+act('keep',"儲存當前格")+navLink('compare',"開啟比對工具")+pLink('fake')+'</div>'+feedback)
}
const defaults=id=>id==='gate'?{x:7,y:-5,z:108,r:2.5,a:54}:{x:-6,y:4,z:91,r:-3,a:55};
function bench(){
 let f=lab(),opts=['fake','original','gate',...S.noted].filter((id,i,a)=>a.indexOf(id)===i&&S.noted.includes(id)&&isOpen(byId(id)));
 let choose=(key,t)=>'<label>'+t+' <select id="'+key+"\"><option value=\"\">從收藏匯入</option>"+opts.map(id=>'<option value="'+id+'" '+(f[key]===id?'selected':'')+'>'+byId(id).code+' '+byId(id).title+'</option>').join('')+'</select></label>';
 let ok=f.base&&f.top&&f.top!==f.base,pose=f.pose||defaults(f.top);
 let steps="<p>人物 "+(f.personOK?'✓':"待驗證")+"　背景 "+(f.gateOK?'✓':"待驗證")+'</p>';
 if(S.stage===3 && (f.personOK||f.gateOK)){
  let next;
  if(f.personOK&&f.gateOK){
   next="兩次比對均已記錄，可以提交了。"+act('report',"將兩次比對記錄交給周啟明");
  }else{
   const target=f.personOK?'gate':'original';
   const title=f.personOK?"校門底片":"人物底片";
   const guide=f.personOK?"對齊校門和樹枝，人物不必重合。":"對齊小滿的裙襬，背景不必重合。";
   if(!opts.includes(target))next="還缺一張"+title+"。回暗房找到它，轉為正片並儲存當前格。"+linkLab('room2',"回暗房找底片");
   else if(!opts.includes('fake'))next="請先把返校照片收入資料夾。"+pLink('fake',"開啟返校照片");
   else if(f.base!=='fake'||f.top!==target)next="下一步用返校照作底圖，換上"+title+'。'+act('switchLayer',"換上"+title);
   else next=guide+"調好後再點「記錄本次重合區域」。";
  }
  steps='<div class="notice">'+steps+next+'</div>';
 }
 return panel("青溪影像比對工具　Ver. 1.02","<p class=\"taskNote\">從資料夾匯入返校照作為底圖，再分別檢查人物和校門。"+linkLab('room2',"回暗房")+'　'+pLink('fake',"檢視返校照")+'</p><div class="labrow">'+choose('base',"底圖")+choose('top',"疊片")+'</div>'+(ok?'<div class="scope" id="scope">'+shot(byId(f.base))+'<div id="layer" style="'+poseCSS(pose)+'">'+shot(byId(f.top))+"</div></div><small class=\"taskNote\">拖動疊片，滾輪或下方滑桿縮放。差值模式下，重合部分接近黑色。</small><div class=\"labrow\">"+act('diff',pose.diff?"普通模式":"差值模式")+act('hide',pose.hide?"顯示疊片":"隱藏疊片")+act('zero',"重置")+'</div>'+[['z',"縮放",75,130,.5],['r',"旋轉",-8,8,.1],['a',"透明度",0,100,1]].map(([id,t,l,h,s])=>'<label class="slider">'+t+'<input type="range" id="pose'+id+'" min="'+l+'" max="'+h+'" step="'+s+'" value="'+pose[id]+'"><output>'+pose[id]+'</output></label>').join('')+act('align',"記錄本次重合區域"):"<p class=\"notice\">先在底片燈箱儲存需要的格子，並把返校照收入資料夾。請選擇兩張不同的影像。</p>")+feedback+steps+'　'+journal())
}
function poseCSS(p){return 'transform:translate('+p.x+'%,'+p.y+'%) rotate('+p.r+'deg) scale('+p.z/100+');opacity:'+(p.hide?0:p.diff?1:p.a/100)+';mix-blend-mode:'+(p.diff?'difference':'normal')}
function drawPose(){let p=lab().pose;$('#layer').style.cssText=poseCSS(p);for(let key of ['z','r','a']){let x=$('#pose'+key);x.value=p[key];x.nextElementSibling.textContent=p[key]}save()}
function refreshLab(){save();render()}
function scanValue(v){
 let f=lab();f.scan=v;$('#beam').style.left=v+'%';$('#positive').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#sweep').value=v;
 if(v>=96){f.cross=true;$('#scanMsg').textContent="往回退，留意孩子身邊的人。"}
 if(v<=64&&f.cross){f.p96=true;remember('p96')}
 if(f.p96)$('#scanMsg').innerHTML="✓ 底片裡沒有她。　"+journal();save()
}
function labAction(id){
 let [op,arg]=id.split(':'),j=Number(arg),f=lab();
 switch(op){
 case 'go':return go('lab',arg);
 case 'submit0':if(S.stage!==0)return;if(!f.p87||!f.p94||!f.p96)return showMsg("還有認領過的合影沒有查清。");return advance();
 case 'submit1':if(S.stage!==1)return;if(!S.seen.includes('outing')||!S.seen.includes('m1'))return showMsg("先把許願的秋遊照與啟事對一對。");return advance();
 case 'resetBits':delete f.bits;break;
 case 'toggleBride':f.digital=!f.digital;break;
 case 'seal':f.found=true;return go('lab','sudoku');
 case 'cell':if(grid[j]!=='0')return;f.cursor=j;break;
 case 'digit':return digit(arg);
 case 'pencil':f.pencil=!f.pencil;break;
 case 'undo':if(f.undo.length)f.cells=f.undo.pop();break;
 case 'clear':f.undo.push(f.cells.slice());f.cells.fill('');break;
 case 'fill':{let z=grid[f.cursor]==='0'&&f.cells[f.cursor]!==solution[f.cursor]?f.cursor:f.cells.findIndex((c,i)=>grid[i]==='0'&&c!==solution[i]);if(z<0)return;f.pencil=false;f.cursor=z;return digit(solution[z])}
 case 'send2':if(S.stage!==2||!f.cinema)return;if(!['reply2','statement','roster','storm'].every(k=>S.seen.includes(k)))return showMsg("請先讀完《那扇門》、詢問摘要和地方舊聞裡的暴雨報道。");return advance();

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
 case 'keep':{const photo=filmId(f.roll,f.frame);if(!f.ledger)return showMsg("先在工作臺檢視登記簿，確認拍攝日期。");if(!f.pos)return showMsg("請先轉成正片確認畫面。");if(!['gate','original'].includes(photo))return showMsg("這一格缺少可核對的人物或校門。");f[photo]=true;remember(photo);return showMsg("已儲存 "+byId(photo).code+'　'+byId(photo).title+(f.gate&&f.original?(S.noted.includes('fake')?"。兩格均已歸檔，可以開啟比對工具了。":"。兩格均已歸檔，請把返校照也收入資料夾。"):''),true)}
 case 'switchLayer':{
  const target=f.personOK?'gate':'original';
  if(!S.noted.includes(target)||!S.noted.includes('fake'))return;
  f.base='fake';f.top=target;f.pose=defaults(target);
  refreshLab();$('#scope').scrollIntoView({block:'center'});return
 }
 case 'diff':case 'hide':f.pose[op]=!f.pose[op];break;
 case 'zero':f.pose=defaults(f.top);break;
 case 'align':{
 let p=f.pose;if(f.base!=='fake'||!['original','gate'].includes(f.top))return showMsg("請用返校照作底圖，再匯入當天的原始底片。");
 if(p.hide||(!p.diff&&(p.a<10||p.a>90)))return showMsg("先讓兩層都可見。");
 if(Math.abs(p.x)>1.55||Math.abs(p.y)>1.95||Math.abs(p.z-100)>2||Math.abs(p.r)>1)return showMsg("仍有重影。試試對齊屋簷或裙角，再微調比例和角度。");
 let girl=f.top==='original';f[girl?'personOK':'gateOK']=true;refreshLab();
 showMsg(girl?"連裙襬的褶皺都對上了。":"校門與樹枝全部重合。",true);
 $('#response + .notice')?.scrollIntoView({block:'nearest'});return}
 case 'report':if(f.gateOK&&f.personOK&&S.stage===3){S.compare=true;remember('compare');return advance()}return;
 }

 refreshLab()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action="lab"]');if(el?.dataset.action==='lab')return labAction(el.dataset.id);
 if(!e.target.closest('#bridal')||!lab().digital)return;
 const r=$('#bridal').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 if(x<.24&&y>.14&&y<.95){lab().p94=true;remember('p94');refreshLab()}else showMsg("看一看新娘旁邊。")
});
document.addEventListener('submit',e=>{
 const id=e.target.id;if(!['paper','unlock','who','absence'].includes(id))return;
 e.preventDefault();let d=new FormData(e.target),get=k=>String(d.get(k)||'').trim(),f=lab();
 if(id==='paper'){f.year=get('year');f.query=get('query');refreshLab()}
 if(id==='unlock'){if(get('pass')!==passcode)return showMsg("密碼不符。按從左到右的順序讀取，跳過印好的數字。");f.unlocked=true;remember('missing');go('doc','missing')}
 if(id==='who'){if(get('who')!=="林小滿")return showMsg("許願沒有認出這個名字，請核對原啟事。");f.named=true;go('message','m1')}
 if(id==='absence'&&S.stage===2){
 if(!f.cards||f.cards.includes(0))return showMsg("還有姓名卡沒有整理。");
 if(f.cards.filter(g=>g===5).length!==3)return showMsg("請把去電影院的三張姓名卡放在問題下方。");
 if(destinations.some((g,i)=>f.cards[i]!==g))return showMsg("有人的位置和口述對不上。再看看誰中途換過地方，第一聲哨響時誰還在一起。");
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
 lab().p87=true;remember('p87');showMsg("✓ 暗處多了個孩子。已記錄到調查筆記。",true);
 }else showMsg(brightness<116?"暗部太黑，調亮一些再標記。":"這處看不出人形。")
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
 return "<details class=\"sdkHelp\"><summary>不會玩數獨？點選檢視圖解與操作說明</summary><h3>一、先看橫行、豎列和九宮格</h3>每一行、每一列、每個粗線圍起來的 3 × 3 小方塊，都要填入 1 到 9，每個數字只用一次。數字不用按大小排列。<svg viewBox=\"-2 -2 292 292\" role=\"img\" aria-label=\"示例第一行是1、2、3、4、問號、6、7、8、9，問號填5\">"+tiles+"<path d=\"M0 0H288V288H0Z M96 0V288 M192 0V288 M0 96H288 M0 192H288\" stroke=\"#39372e\" stroke-width=\"3\" fill=\"none\"/></svg><b>示例圖，和下方的實際題目無關。</b> 看藍色第一行，只有黃色問號空著，缺的數是 5。再看綠色豎列和上方中間的粗框，裡面都沒有 5，所以這裡可以填 5。<h3>二、如果空格很多怎麼辦？</h3>先從數字最多的行、列或宮開始。比如某行只缺 2 和 7，其中一個空格所在的列已經有 7，這格就只能填 2。每填一格，再看看旁邊有沒有新的線索。<p>先點空格，再點下方數字或按鍵盤數字鍵。灰底數字不能改，紅字表示重複。點「鉛筆」可記下幾個可能的數，再點一次退出鉛筆模式，填入確定的答案。填錯可用「擦除」或「撤銷」，卡住時選中空格點「幫填一格」。</p><h3>三、怎麼取密碼？</h3>先找原來只印了一個數字的橫行。必要時先解其他行，最後跳過該行的印刷數字，只抄自己補出的八個數。<div class=\"sdkSample\">3 8 1 <del>6</del> 4 9 2 7 5</div>例如上面劃掉的 6 是題目給的，示例密碼就是 <b>38149275</b>。請用下方實際題面算出的密碼驗證。</details>"
}
