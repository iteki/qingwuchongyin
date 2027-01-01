'use strict';
const lab=()=>S.lab||(S.lab={}), act=(id,t,c='')=>btn('lab',id,t,c), linkLab=(id,t)=>act('go:'+id,t,'link'), journal=()=>navLink('investigate','返回调查笔记'), remember=id=>{seen(id);if(!S.noted.includes(id))S.noted.push(id);save()};
const showMsg=(t,pass=false)=>{let n=$('#response');if(n){n.className=pass?'success':'error';n.textContent=t;n.scrollIntoView?.({block:'nearest'})}};
const feedback='<div id="response" role="status"></div>';
const hints=[
['先看留言板。认领过照片的人，最清楚照片里本来都有谁。','打开三户人家的照片详情。调亮夫妻照，补好婚照，推过扫描线。','A-0087 右边有个孩子。A-0196 拼好后切换版本。A-0241 把扫描线拖到最右再向左退。'],
['许愿说的十五年前，是从网站成立那年往前算。','在报刊馆查 1999 年的寻人启事。验证码只读某一行新填的格子。','找到只有一个印刷数字的那行，略过它。按行、列和宫排除数字。需要时用「帮填一格」。'],
['先分清谁去了哪里，再找出后来换过地方的人。','留意竹竿、铅笔和棋盘。最后一次见到他们的人在哪里？','杂货铺四人，河边五人，祠堂和晒谷场各三人。剩下三人去了电影院。'],
['翻看工作台上的登记簿，再到储物架找铁皮盒。','卷号连续。039 和 042 中间是两卷。找村里的人像和无人的校门。','保存 040 的第 07 格与 041 的第 23 格，并确认返校照已收藏。把两张底片分别叠到返校照上，用差值检查深色重合区域。']
];
function nextHint(el){let tips=hints[S.stage]||[stages[S.stage].hint],v=el.nextElementSibling;
 if(!v||!v.classList.contains('hint')){el.insertAdjacentHTML('afterend','<div class="hint" data-step="0"></div>');v=el.nextElementSibling}
 let j=+v.dataset.step;if(j>=tips.length){v.remove();el.textContent='查看提示';return}v.textContent=tips[j];v.dataset.step=j+1;el.textContent=j+1===tips.length?'收起提示':'再提示一点'}
function freeNotes(){return '<details class="scratch"><summary>个人手记　·　本机自动保存</summary><textarea id="scratch" maxlength="4000" placeholder="写下编号、日期或推测……">'+esc(lab().notes)+'</textarea></details>'}
function paperLink(){return panel('青溪县地方报刊数字档案馆',linkLab('paper','查阅旧报刊　»'))}
function letterLinks(id){const link=({lead:linkLab('paper','前往报刊档案馆'),m3:linkLab('room0','查看暗房清点影像'),m0:navLink('guest','查看认领留言')}[id]||'');return link?'<p>'+link+'</p>':''}
function docExtra(id){return ({roster:linkLab('match','整理姓名卡 »'),statement:journal(),missing:lab().named?journal():linkLab('name','给许愿回信'),boxlog:linkLab('room2','回到储物架'),case:pLink('fake','收藏返校照请打开影像详情')})[id]||''}
function photoIntro(id){
 if(S.ending)return '';
 const text={p87:'先把照片下方的「亮度」滑块向右拖，再单击照片里多出来的人。放大后可按住拖动照片，手机可双指缩放。',p94:linkLab('repair','阿琴上传了六张碎片 · 复原旧婚照'),p96:linkLab('scan','查看灯箱底片与扫描件')};
 if(!text[id])return id==='fake'?'<p class="taskNote">请将此照收入资料夹，再使用 '+navLink('compare','比对工具')+'</p>':'';
 return '<div class="notice taskNote">'+text[id]+(id==='p87'?'<label class="labRange">对比度 <input id="levelContrast" type="range" min="60" max="160" value="92"></label>'+feedback:'')+(lab()[id]?' ✓ 已记录　'+journal():'')+'</div>'
}
function advance(){S.completed.push(S.stage++);S.visits++;save();go('mail')}
function notebook(){
 const f=lab(),line=(key,t)=>'<li>'+(f[key]?'✓　':'')+t+'</li>',list=[
 ()=>'<p class="taskNote">把留言里的说法和照片本身对一对。找到异常时在照片详情中操作。</p>'+navLink('guest','认领留言')+'　'+navLink('gallery','影像档案')+'<ul>'+['p87','p94','p96'].filter(id=>f[id]).map((id,i)=>line(id,pLink(id)+'　'+({p87:'暗处还有个孩子。',p94:'当年的相纸上没有她。',p96:'底片里看不见，扫出来却有。'})[id])).join('')+'</ul>'+act('submit0','将调查结果交给站长'),
 ()=>btn('mail','lead','重读许愿来信','link')+'　'+linkLab('paper','报刊档案馆')+'<p>'+(f.named?btn('mail','m1','许愿的回信','link')+'　'+(isOpen(byId('outing'))?pLink('outing'):'')+'<p>'+act('submit1','确认身份，追问最后一次见面')+'</p>':f.unlocked?dLink('missing')+'　'+linkLab('name','填入女孩姓名'):'找出当年的寻人启事，给许愿回信。')+'</p>',
 ()=>f.cinema?boardDone():btn('mail','m2','许愿的信','link')+'　'+navLink('archives','地方旧闻')+'<p class="taskNote">根据许愿来信中的手记，整理姓名卡，查出去了电影院的三个人。</p>'+linkLab('match','打开姓名卡'),
 ()=>btn('mail','m3','重看站长来信','link')+'　'+linkLab('room0','进入暗房现场影像')+'<ul>'+line('original',f.original?pLink('original'):'石桥村的人像')+line('gate',f.gate?pLink('gate'):'学校门口的底片')+'<li>'+pLink('fake')+'</li></ul>'+navLink('compare','打开影像比对工具')
 ];
 return panel('调查笔记 · '+stages[S.stage].name,list[S.stage]()+feedback+freeNotes())
}
function labView(){
 const k=activeDoc,f=lab();let h;
 if(k==='repair')h=repair();
 if(k==='scan')h=scan();
 if(S.stage>=1){
 if(k==='paper')h=paper();
 if(k==='sudoku'&&f.found)h=f.unlocked?panel('查阅已通过',dLink('missing')):sudoku();
 if(k==='name'&&f.unlocked)h=panel('回复许愿 · 那个女孩','<form id="who">启事上的姓名　<input name="who" required maxlength="10"> <button>寄出回信</button></form>'+feedback)
 }
 if(k==='match'&&S.stage>=2)h=matchView();
 if(S.stage>=3&&k.startsWith('room'))h=roomView(+k.slice(-1));
 if(S.stage>=3&&k==='film'&&f.roll)h=filmView();
 return (h||panel('档案','请先核对调查笔记。'))+'<div class="stageFooter">'+journal()+'</div>'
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
 let f=lab();if(f.joined)return panel('原相纸与网站扫描件','<p class="taskNote">两张影像来自同一次拍摄。切换到网站扫描件，单击与旧相纸不同的位置。</p><div id="bridal" class="inspect">'+(f.digital?shot(byId('p94')):'<div class="shot sheetD" style="background-position:0 0"></div>')+'</div><p>'+act('toggleBride',f.digital?'查看旧相纸':'切换到网站扫描件')+'　'+(f.p94?'✓ 已记录':'请在扫描件上点出不同之处')+'</p>'+feedback);
 f.bits=f.bits??[4,0,5,2,1,3].map((id,i)=>({id,r:[1,3,0,2,1,3][i],x:i%3*33-34*(id%3),y:Math.floor(i/3)*50-50*Math.floor(id/3)}));
 return panel('相纸修复　/　1994 · 新婚纪念','<p class="taskNote">拖动碎片，轻点旋转。平直的边朝外，摆正后靠近原位会吸附。也可以用方向键移动、回车旋转。</p><div class="pieces">'+f.bits.map(b=>{
 const clip=edges[b.id].split(',').map(t=>t.split(' ').join('% ')+'%').join(',');
 return '<div data-piece="'+b.id+'" tabindex="0" class="piece sheetD '+(b.lock?'fixed':'')+'" style="clip-path:polygon('+clip+');transform-origin:'+(b.id%3*33.33+16.67)+'% '+(b.id<3?25:75)+'%;transform:'+piecePose(b)+'"></div>'}).join('')+'</div><p>'+act('resetBits','重铺碎片')+'　'+f.bits.filter(b=>b.lock).length+' / 6 已拼合</p>')
}
function piecePose(b){return 'translate('+b.x+'%,'+b.y+'%) rotate('+b.r*90+'deg) scale('+(b.lock?1:.69)+')'}
function lockBit(b){
 if(!b.r&&Math.abs(b.x)<9&&Math.abs(b.y)<11)Object.assign(b,{x:0,y:0,lock:true});
 if(lab().bits.every(x=>x.lock))lab().joined=true;save();render()
}
function scan(){
 let f=lab(),v=f.scan||0;
 return panel('家庭档案　/　灯箱与扫描预览','<p class="taskNote">左侧为扫描结果，右侧为灯箱上的底片。把扫描线来回移过可疑的区域。</p><div class="scanFrame"><div class="shot sheetD neg" style="background-position:100% 0"></div><div id="positive" style="clip-path:inset(0 '+(100-v)+'% 0 0)">'+shot(byId('p96'))+'</div><i id="beam" style="left:'+v+'%"></i></div><input aria-label="移动扫描线" id="sweep" type="range" min="0" max="100" value="'+v+'"><div class="taskNote" id="scanMsg">'+(f.p96?'✓ 已记录　'+journal():f.cross?'往回退，留意孩子身边的人。':'灯箱预览　／　拖动滑块')+'</div>')
}
const papers=[['07-12','暑期青少年安全教育活动','本县中小学陆续放假，各校将组织学生参加安全教育。'],['07-15','纺织厂职工技能比赛','城南纺织厂本周举行职工技能比赛。'],['07-18','寻人启事','红星小学 女学生 失踪 寻人 石桥村 暑假'],['07-19','我县山区遭遇持续暴雨','石桥村 山区'],['07-21','县图书馆暑期开放时间','少儿阅览室暑期每周二至周日开放。'],['07-25','青溪水库建设进展','石桥村等地的搬迁工作仍在进行。']];
function paper(){
 const f=lab(),q=f.query||'',matches=f.year==='1999'?papers.map(([date,title,body],i)=>[i,date,title,body]).filter(a=>!q||a.join(' ').includes(q)):[];
 return panel('青溪县地方报刊数字档案馆','<div class="newshead">青 溪 日 报<small>合订本检索　1985 — 2014</small></div><form id="paper" class="labrow"><label>年份 <input name="year" type="text" inputmode="numeric" required size="5" maxlength="4" value="'+esc(f.year)+'"></label><label>选填关键词 <input name="query" size="11" value="'+esc(q)+'"></label><button>查阅</button></form>'+(f.year?matches.length?'<ul class="list">'+matches.map(([i,date,title,body])=>'<li>'+date+'　'+(i===2?(f.unlocked?dLink('missing'):act('seal','寻人启事　[涉及未成年人 · 验证后查阅]','link')):i===3?dLink('storm'):('<details><summary>'+title+'</summary>'+body+'</details>'))+'</li>').join('')+'</ul>':'<p>未找到资料。请确认年份，或清空关键词后只按年份搜索。</p>':'<p class="taskNote">请输入要找的报纸年份。</p>'))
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
 return panel('青溪日报　/　历史档案查阅验证','<p>这份旧报刊登了未成年人的姓名和失踪信息。为防止程序批量采集，本馆对这类过期启事只公开目录。查阅正文前，请完成一次人工验证。</p>'+sudokuGuide()+'<p class="taskNote">找出题面中唯一有 8 个空格的横行。按数独规则解出这一行，从左到右跳过原有数字，把新填的 8 位数字输入「查阅密码」。无需填满整盘。</p><div class="sdk">'+values.map((x,i)=>'<button aria-label="第'+(Math.floor(i/9)+1)+'行第'+(i%9+1)+'列" data-action="lab" data-id="cell:'+i+'" class="'+(grid[i]!=='0'?'given':i===f.cursor?'chosen':related(i,f.cursor)?'peer':'')+(x&&values.some((v,j)=>v===x&&j!==i&&related(i,j))?' conflict':'')+'">'+(x||'<small>'+esc(f.cells[i].slice(1))+'</small>')+'</button>').join('')+'</div><div class="sdkkeys">'+Array.from('123456789',n=>act('digit:'+n,n)).join('')+'</div><div class="labrow">'+act('pencil',f.pencil?'铅笔 ✓':'铅笔')+act('digit:0','擦除')+act('undo','撤销')+act('clear','清空')+act('fill','帮填一格')+'</div><form id="unlock" class="labrow">查阅密码 <input id="pass" name="pass" inputmode="numeric" size="9" maxlength="8" value="'+esc(f.pass)+'"><button>验证</button></form>'+feedback)
}
function digit(n){
 let f=lab(),i=f.cursor,c=f.cells[i],a=c.startsWith('.')?c.slice(1):'';
 f.undo.push(f.cells.slice());if(f.undo.length>120)f.undo.shift();
 f.cells[i]=n==='0'?'':!f.pencil?n:'.'+(a.includes(n)?a.replace(n,''):Array.from(a+n).sort().join(''));save();render()
}
const pupils='孙旭 许愿 吴晓明 周蕾 张峰 黄婷 李佳 赵强 罗洁 徐勇 顾晓芸 马平 叶涛 林小满 王宁 高敏 陈涛 方琴'.split(' ');
const groups=['待整理','杂货铺','河边','老祠堂','晒谷场','电影院'];
const destinations=[1,5,1,2,4,2,2,1,3,4,5,1,3,5,4,3,2,2];
function boardDone(){
 const f=lab();return btn('mail','reply2','许愿的新信 · 那扇门','link')+'　'+navLink('archives','地方旧闻')+'<p class="taskNote">核对信中的询问摘要和当年的暴雨报道，再将记录交给周启明。</p>'+act('send2','提交调查记录')
}
function matchView(){
 const f=lab();
 if(S.stage>2)return panel('活动记录',dLink('statement'));
 if(f.cinema)return panel('第一次集合哨',boardDone()+feedback);
 if(!S.seen.includes('roster'))return panel('活动记录',btn('mail','m2','先打开许愿来信中的手记','link'));
 f.cards=f.cards||Array(pupils.length).fill(0);
 const notes=docById('roster').body.slice(2).map(t=>{
  const [name,words]=t.split('｜');
  return '<p><b>'+name+'</b>　'+words+'</p>'
 }).join('');
 const zones=groups.map((place,g)=>{
  const cards=pupils.map((name,i)=>f.cards[i]===g?'<button type="button" draggable="true" data-card="'+i+'" class="slip '+(f.selected===i?'picked':'')+'">'+name+'</button>':'').join('');
  const title=g===5?'去了电影院的三个孩子是谁？（'+f.cards.filter(z=>z===5).length+'/3）':place;
  return '<div class="cardZone" data-zone="'+g+'"><button type="button" data-zone="'+g+'">'+title+'</button>'+cards+'</div>'
 }).join('');
 return panel('石桥村 · 第一次集合哨',
  '<p class="taskNote">把 18 张姓名卡拖到第一次哨响时各人所在的地点。也可以先点姓名，再点地点。读到新的线索，随时可以改放。最后把去电影院的三张卡放到问题下方。</p>'+
  '<div class="ledger2"><div class="words2">'+notes+'</div><form id="absence">'+zones+'<div class="stackBtns"><button type="submit">寄给许愿</button><button type="button" id="resetCards" title="把全部姓名卡放回待整理区">一键还原</button></div>'+feedback+'</form></div>')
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
 [['门口',6,1,12,97,'旧店朝南，这里是通往店堂的门。'],['放大机',28,26,11,66,'放大机的底板已经松动。'],['挂照',39,16,20,32,'试印照片，边缘受潮粘连。'],['挂历',59,9,9,50,'日历停在二〇〇一年。'],['柜子',72,3,25,94,'柜里只剩几只空瓶。']],
 [['放大机',5,2,28,95,'镜头盖已遗失，器材待修。'],['显影盘',37,36,35,34,'这套瓷盘已经干了很多年。'],['登记簿',44,67,19,32,'ledger'],['收音机',73,22,15,48,'老收音机的电池仓锈死了。'],['抽屉',89,8,10,68,'几张褪色的收据。纸背写着：一卷一号，顺序登记。']],
 [['胶卷筒',6,4,29,92,'全是空筒。留下的包装上印着每卷 24 张。'],['铁皮盒',36,28,24,62,'tin'],['报纸',59,23,19,73,'旧报纸是用来包相框的。'],['纸箱',79,1,20,98,'废弃的放大纸，尺寸不一。']]
];
function roomView(n){
 const f=lab(),items=places[n],item=f.scene===n?items[f.focus]:null;
 let v=item?.[5]||'点选照片里的物件，查看周启明当时的清点记录。';
 if(v==='ledger')v='<div class="ledger"><h3>红星照相馆　摄制登记</h3><small>一九九九年七月　／　一卷一号 · 连续登记</small>'+['十三　方建国　　结婚　　　　037','十四　纺织厂　　集体　　　　038','十五　黄女士　　全家福　　　039','十六　红星小学　暑期活动　　▓▓▓','十七　张先生　　证件　　　　042','十八　李家　　　全家福　　　043'].map(t=>'<div>'+t+'</div>').join('')+'</div>';
 if(v==='tin')v='<div class="tinLabel">请 勿 冲 印</div><p class="taskNote">开盒清单　·　选择要放到灯箱上的纸套</p><div class="rolls">'+Array.from({length:24},(_,j)=>{let x=28+(j*7)%24;return act('roll:'+x,'▣ 0'+x,f.roll===x?'picked':'')}).join('')+'</div>';
 return panel('红星照相馆　/　清点影像　2014.09','<p class="taskNote">切换下方三个场景，点击照片中的物品，找出当天的胶卷。</p><div class="labrow">'+['暗房入口','摄影工作台','储物架'].map((t,i)=>linkLab('room'+i,(i===n?'◆ ':'')+t)).join('')+act('roomZoom',f.roomZoom?'适应窗口':'放大查看')+'</div><div class="roomScroll'+(f.roomZoom?' enlarged':'')+'"><div class="panorama" style="background-position:0 '+n*50+'%">'+items.map(([t,x,y,w,h],j)=>'<button class="hot" aria-label="'+t+'" data-action="lab" data-id="hot:'+j+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>').join('')+'</div></div><div class="captiontext">'+(item?'<b>'+item[0]+'</b>　':'')+v+'</div><p>'+navLink('compare','比对工具')+'　'+pLink('fake')+'</p>')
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
 if(![40,41].includes(r))return panel('底片灯箱　/　卷 0'+r,'<p>纸套备注　'+['乡镇民俗','布景试拍','街景采风','乡间风光','建筑留影'][r%5]+'　·　仅留首格缩样</p><div class="filmMain">'+frameArt(id)+'</div><p>'+linkLab('room2','« 回盒中另选胶卷')+'</p>');
 return panel('底片灯箱　/　卷 0'+r,'<p class="taskNote">在下方底片条选格，转为正片。确认影像后点「保存当前格」。</p><small>纸套附注　·　空白格为未扫描或严重受损，底片条可横向滚动。</small><div class="labrow">'+linkLab('room2','« 换卷')+'　'+act('mode',f.pos?'查看负片':'转为正片')+'　'+act('prev','◀')+' 第 '+j+' 格 '+act('next','▶')+'</div><div class="filmMain '+(f.pos?'':'neg')+'" style="--exp:'+((f.exp||100)/100)+';--mag:'+(f.mag||1)+'">'+frameArt(id)+'</div><div class="labrow">曝光 <input id="exp" type="range" min="60" max="170" value="'+(f.exp||100)+'"> 倍率 <input id="mag" type="range" min="1" max="2.5" step=".1" value="'+(f.mag||1)+'"></div><div class="strip">'+Array.from({length:24},(_,i)=>act('frame:'+(i+1),frameArt(filmId(r,i+1))+String(i+1).padStart(2,'0'),j===i+1?'at':'')).join('')+'</div><div class="labrow">'+act('keep','保存当前格')+navLink('compare','打开比对工具')+pLink('fake')+'</div>'+feedback)
}
const defaults=id=>id==='gate'?{x:7,y:-5,z:108,r:2.5,a:54}:{x:-6,y:4,z:91,r:-3,a:55};
function bench(){
 let f=lab(),opts=['fake','original','gate',...S.noted].filter((id,i,a)=>a.indexOf(id)===i&&S.noted.includes(id)&&isOpen(byId(id)));
 let choose=(key,t)=>'<label>'+t+' <select id="'+key+'"><option value="">从收藏导入</option>'+opts.map(id=>'<option value="'+id+'" '+(f[key]===id?'selected':'')+'>'+byId(id).code+' '+byId(id).title+'</option>').join('')+'</select></label>';
 let ok=f.base&&f.top&&f.top!==f.base,pose=f.pose||defaults(f.top);
 let steps='<p>人物 '+(f.personOK?'✓':'待验证')+'　背景 '+(f.gateOK?'✓':'待验证')+'</p>';
 if(S.stage===3 && (f.personOK||f.gateOK)){
  let next;
  if(f.personOK&&f.gateOK){
   next='两次比对均已记录，可以提交了。'+act('report','将两次比对记录交给周启明');
  }else{
   const target=f.personOK?'gate':'original';
   const title=f.personOK?'校门底片':'人物底片';
   const guide=f.personOK?'对齐校门和树枝，人物不必重合。':'对齐小满的裙摆，背景不必重合。';
   if(!opts.includes(target))next='还缺一张'+title+'。回暗房找到它，转为正片并保存当前格。'+linkLab('room2','回暗房找底片');
   else if(!opts.includes('fake'))next='请先把返校照片收入资料夹。'+pLink('fake','打开返校照片');
   else if(f.base!=='fake'||f.top!==target)next='下一步用返校照作底图，换上'+title+'。'+act('switchLayer','换上'+title);
   else next=guide+'调好后再点「记录本次重合区域」。';
  }
  steps='<div class="notice">'+steps+next+'</div>';
 }
 return panel('青溪影像比对工具　Ver. 1.02','<p class="taskNote">从资料夹导入返校照作为底图，再分别检查人物和校门。'+linkLab('room2','回暗房')+'　'+pLink('fake','查看返校照')+'</p><div class="labrow">'+choose('base','底图')+choose('top','叠片')+'</div>'+(ok?'<div class="scope" id="scope">'+shot(byId(f.base))+'<div id="layer" style="'+poseCSS(pose)+'">'+shot(byId(f.top))+'</div></div><small class="taskNote">拖动叠片，滚轮或下方滑杆缩放。差值模式下，重合部分接近黑色。</small><div class="labrow">'+act('diff',pose.diff?'普通模式':'差值模式')+act('hide',pose.hide?'显示叠片':'隐藏叠片')+act('zero','重置')+'</div>'+[['z','缩放',75,130,.5],['r','旋转',-8,8,.1],['a','透明度',0,100,1]].map(([id,t,l,h,s])=>'<label class="slider">'+t+'<input type="range" id="pose'+id+'" min="'+l+'" max="'+h+'" step="'+s+'" value="'+pose[id]+'"><output>'+pose[id]+'</output></label>').join('')+act('align','记录本次重合区域'):'<p class="notice">先在底片灯箱保存需要的格子，并把返校照收入资料夹。请选择两张不同的影像。</p>')+feedback+steps+'　'+journal())
}
function poseCSS(p){return 'transform:translate('+p.x+'%,'+p.y+'%) rotate('+p.r+'deg) scale('+p.z/100+');opacity:'+(p.hide?0:p.diff?1:p.a/100)+';mix-blend-mode:'+(p.diff?'difference':'normal')}
function drawPose(){let p=lab().pose;$('#layer').style.cssText=poseCSS(p);for(let key of ['z','r','a']){let x=$('#pose'+key);x.value=p[key];x.nextElementSibling.textContent=p[key]}save()}
function refreshLab(){save();render()}
function scanValue(v){
 let f=lab();f.scan=v;$('#beam').style.left=v+'%';$('#positive').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#sweep').value=v;
 if(v>=96){f.cross=true;$('#scanMsg').textContent='往回退，留意孩子身边的人。'}
 if(v<=64&&f.cross){f.p96=true;remember('p96')}
 if(f.p96)$('#scanMsg').innerHTML='✓ 底片里没有她。　'+journal();save()
}
function labAction(id){
 let [op,arg]=id.split(':'),j=Number(arg),f=lab();
 switch(op){
 case 'go':return go('lab',arg);
 case 'submit0':if(S.stage!==0)return;if(!f.p87||!f.p94||!f.p96)return showMsg('还有认领过的合影没有查清。');return advance();
 case 'submit1':if(S.stage!==1)return;if(!S.seen.includes('outing')||!S.seen.includes('m1'))return showMsg('先把许愿的秋游照与启事对一对。');return advance();
 case 'resetBits':delete f.bits;break;
 case 'toggleBride':f.digital=!f.digital;break;
 case 'seal':f.found=true;return go('lab','sudoku');
 case 'cell':if(grid[j]!=='0')return;f.cursor=j;break;
 case 'digit':return digit(arg);
 case 'pencil':f.pencil=!f.pencil;break;
 case 'undo':if(f.undo.length)f.cells=f.undo.pop();break;
 case 'clear':f.undo.push(f.cells.slice());f.cells.fill('');break;
 case 'fill':{let z=grid[f.cursor]==='0'&&f.cells[f.cursor]!==solution[f.cursor]?f.cursor:f.cells.findIndex((c,i)=>grid[i]==='0'&&c!==solution[i]);if(z<0)return;f.pencil=false;f.cursor=z;return digit(solution[z])}
 case 'send2':if(S.stage!==2||!f.cinema)return;if(!['reply2','statement','roster','storm'].every(k=>S.seen.includes(k)))return showMsg('请先读完《那扇门》、询问摘要和地方旧闻里的暴雨报道。');return advance();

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
 case 'keep':{const photo=filmId(f.roll,f.frame);if(!f.ledger)return showMsg('先在工作台查看登记簿，确认拍摄日期。');if(!f.pos)return showMsg('请先转成正片确认画面。');if(!['gate','original'].includes(photo))return showMsg('这一格缺少可核对的人物或校门。');f[photo]=true;remember(photo);return showMsg('已保存 '+byId(photo).code+'　'+byId(photo).title+(f.gate&&f.original?(S.noted.includes('fake')?'。两格均已归档，可以打开比对工具了。':'。两格均已归档，请把返校照也收入资料夹。'):''),true)}
 case 'switchLayer':{
  const target=f.personOK?'gate':'original';
  if(!S.noted.includes(target)||!S.noted.includes('fake'))return;
  f.base='fake';f.top=target;f.pose=defaults(target);
  refreshLab();$('#scope').scrollIntoView({block:'center'});return
 }
 case 'diff':case 'hide':f.pose[op]=!f.pose[op];break;
 case 'zero':f.pose=defaults(f.top);break;
 case 'align':{
 let p=f.pose;if(f.base!=='fake'||!['original','gate'].includes(f.top))return showMsg('请用返校照作底图，再导入当天的原始底片。');
 if(p.hide||(!p.diff&&(p.a<10||p.a>90)))return showMsg('先让两层都可见。');
 if(Math.abs(p.x)>1.55||Math.abs(p.y)>1.95||Math.abs(p.z-100)>2||Math.abs(p.r)>1)return showMsg('仍有重影。试试对齐屋檐或裙角，再微调比例和角度。');
 let girl=f.top==='original';f[girl?'personOK':'gateOK']=true;refreshLab();
 showMsg(girl?'连裙摆的褶皱都对上了。':'校门与树枝全部重合。',true);
 $('#response + .notice')?.scrollIntoView({block:'nearest'});return}
 case 'report':if(f.gateOK&&f.personOK&&S.stage===3){S.compare=true;remember('compare');return advance()}return;
 }

 refreshLab()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action="lab"]');if(el?.dataset.action==='lab')return labAction(el.dataset.id);
 if(!e.target.closest('#bridal')||!lab().digital)return;
 const r=$('#bridal').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 if(x<.24&&y>.14&&y<.95){lab().p94=true;remember('p94');refreshLab()}else showMsg('看一看新娘旁边。')
});
document.addEventListener('submit',e=>{
 const id=e.target.id;if(!['paper','unlock','who','absence'].includes(id))return;
 e.preventDefault();let d=new FormData(e.target),get=k=>String(d.get(k)||'').trim(),f=lab();
 if(id==='paper'){f.year=get('year');f.query=get('query');refreshLab()}
 if(id==='unlock'){if(get('pass')!==passcode)return showMsg('密码不符。按从左到右的顺序读取，跳过印好的数字。');f.unlocked=true;remember('missing');go('doc','missing')}
 if(id==='who'){if(get('who')!=='林小满')return showMsg('许愿没有认出这个名字，请核对原启事。');f.named=true;go('message','m1')}
 if(id==='absence'&&S.stage===2){
 if(!f.cards||f.cards.includes(0))return showMsg('还有姓名卡没有整理。');
 if(f.cards.filter(g=>g===5).length!==3)return showMsg('请把去电影院的三张姓名卡放在问题下方。');
 if(destinations.some((g,i)=>f.cards[i]!==g))return showMsg('有人的位置和口述对不上。再看看谁中途换过地方，第一声哨响时谁还在一起。');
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
 lab().p87=true;remember('p87');showMsg('✓ 暗处多了个孩子。已记录到调查笔记。',true);
 }else showMsg(brightness<116?'暗部太黑，调亮一些再标记。':'这处看不出人形。')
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
 return '<details class="sdkHelp"><summary>不会玩数独？点击查看图解与操作说明</summary><h3>一、先看横行、竖列和九宫格</h3>每一行、每一列、每个粗线围起来的 3 × 3 小方块，都要填入 1 到 9，每个数字只用一次。数字不用按大小排列。<svg viewBox="-2 -2 292 292" role="img" aria-label="示例第一行是1、2、3、4、问号、6、7、8、9，问号填5">'+tiles+'<path d="M0 0H288V288H0Z M96 0V288 M192 0V288 M0 96H288 M0 192H288" stroke="#39372e" stroke-width="3" fill="none"/></svg><b>示例图，和下方的实际题目无关。</b> 看蓝色第一行，只有黄色问号空着，缺的数是 5。再看绿色竖列和上方中间的粗框，里面都没有 5，所以这里可以填 5。<h3>二、如果空格很多怎么办？</h3>先从数字最多的行、列或宫开始。比如某行只缺 2 和 7，其中一个空格所在的列已经有 7，这格就只能填 2。每填一格，再看看旁边有没有新的线索。<p>先点空格，再点下方数字或按键盘数字键。灰底数字不能改，红字表示重复。点「铅笔」可记下几个可能的数，再点一次退出铅笔模式，填入确定的答案。填错可用「擦除」或「撤销」，卡住时选中空格点「帮填一格」。</p><h3>三、怎么取密码？</h3>先找原来只印了一个数字的横行。必要时先解其他行，最后跳过该行的印刷数字，只抄自己补出的八个数。<div class="sdkSample">3 8 1 <del>6</del> 4 9 2 7 5</div>例如上面划掉的 6 是题目给的，示例密码就是 <b>38149275</b>。请用下方实际题面算出的密码验证。</details>'
}
