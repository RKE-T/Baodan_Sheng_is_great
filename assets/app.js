/* 盛宝丹 · 审美档案 — 数据与交互 */

const iconPaths = {
  book:'<path d="M3 4.5c3.2-1 6-.4 9 1.6 3-2 5.8-2.6 9-1.6v14c-3.3-.8-6-.2-9 1.5-3-1.7-5.7-2.3-9-1.5z"/><path d="M12 6v14"/>',
  calendar:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h4"/>',
  hourglass:'<path d="M5 3h14M5 21h14M7 3v3c0 3 3 4.2 5 6-2 1.8-5 3-5 6v3m10-18v3c0 3-3 4.2-5 6 2 1.8 5 3 5 6v3M9 18h6"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  shield:'<path d="M12 3c3 2 6 2.5 9 3-.3 7.2-2 11.7-9 15C5 17.7 3.3 13.2 3 6c3-.5 6-1 9-3z"/><path d="m8 12 2.5 2.5L16 9"/>',
  archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8m-10 4h6"/>',
  arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
  arrowDown:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  external:'<path d="M6 18 18 6M7 6h11v11"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>',
  route:'<circle cx="5" cy="18" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h8"/>',
  chart:'<path d="M3 4v16h18M7 15l4-5 3 2 6-7"/>',
  search:'<circle cx="10" cy="10" r="6.4"/><path d="m15 15 5.4 5.4"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  document:'<path d="M5 3h9l4 4v14H5zm9 0v5h4M8 12h7m-7 4h7"/>'
};

const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || '') + '</svg>';

$$('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

/* ── 词库 ─────────────────────────────────── */

const praise = [
  {date:'2026-12-09', type:'四字成语', topic:'整体', title:'明眸皓齿，眉目如画', note:'第一次当面用这套词，说完自己先愣住：原来它不是修辞，是写实。'},
  {date:'2026-12-09', type:'直白夸奖', topic:'笑容', title:'她一笑，客厅的照明费就省了', note:'当场把顶灯关掉，画面亮度没有变化。室友以为是感应灯坏了。'},
  {date:'2026-12-08', type:'物理描述', topic:'光线', title:'主光在右，色温偏暖', note:'光从右侧斜上方进来，在她脸上停了两秒，才继续往前走。'},
  {date:'2026-12-08', type:'文学比喻', topic:'侧脸', title:'像被人用铅笔轻轻描过一遍', note:'轮廓线干净得不像抓拍，像有人提前打了草稿，还改了三稿。'},
  {date:'2026-12-07', type:'现场记录', topic:'眼镜', title:'镜框压住鼻梁的那一下', note:'角度精确到毫米：多一分显呆，少一分就滑下来。她恰好落在那个区间里。'},
  {date:'2026-12-07', type:'四字成语', topic:'气质', title:'温润如玉，清朗如月', note:'八个字用了两千年，第一次见到有人对得上账。'},
  {date:'2026-12-06', type:'直白夸奖', topic:'整体', title:'这张脸不需要介绍信', note:'看一眼就够，不需要前情提要，也不需要背景音乐。'},
  {date:'2026-12-06', type:'物理描述', topic:'笑容', title:'露齿八颗，眼尾下沉三毫米', note:'笑意按毫米计算，误差不超过一次眨眼。'},
  {date:'2026-12-05', type:'文学比喻', topic:'头发', title:'碎发是画上去的，不是长出来的', note:'左边三缕，右边别在耳后。不对称，却比任何对称都更像设计。'},
  {date:'2026-12-05', type:'四字成语', topic:'眼睛', title:'顾盼生辉，眼波流转', note:'她只是抬眼看了一下屏幕，整个房间的光好像都被借走了。'},
  {date:'2026-12-04', type:'直白夸奖', topic:'白衫', title:'衣服是配角，她是唯一的主角', note:'一件最普通的白衬衫，硬是被穿成了打光板。'},
  {date:'2026-12-03', type:'物理描述', topic:'肤色', title:'暖调，饱和度刚好落在舒服的位置', note:'不靠滤镜，不靠补光，色卡在她脸上失效。'},
  {date:'2026-12-02', type:'现场记录', topic:'回头', title:'她回头的那一瞬间，身后的墙失焦了', note:'相机没有动，景深也没有变。失焦的是人的注意力。'},
  {date:'2026-12-01', type:'文学比喻', topic:'笑', title:'像有人在冬天把窗推开了一条缝', note:'冷空气进来，人却觉得暖和，这个逻辑至今没有人解释得通。'},
  {date:'2026-11-30', type:'四字成语', topic:'眉眼', title:'眉眼弯弯，笑意盈盈', note:'弯到刚刚好，再多一度就成了可爱，少一度就只剩礼貌。'},
  {date:'2026-11-28', type:'直白夸奖', topic:'眼镜', title:'聪明这件事，原来可以戴在脸上', note:'细圆框一架，学历看起来自动加了两年。'},
  {date:'2026-11-27', type:'物理描述', topic:'构图', title:'三分法失效，她在哪一格哪一格就是中心', note:'裁剪十次，十次都对。摄影师最后的结论是不裁了。'},
  {date:'2026-11-25', type:'文学比喻', topic:'眼神', title:'像刚洗过的玻璃', note:'透亮，干净，还带一点反光——那种反光会让对面的人看见自己。'},
  {date:'2026-11-24', type:'现场记录', topic:'说话', title:'她说话的时候，先笑，再开口', note:'于是每句话都像是附赠了一份好意。'},
  {date:'2026-11-22', type:'四字成语', topic:'状态', title:'从容自若，落落大方', note:'镜头怼到脸上也不躲，好像被拍是别人的事。'},
  {date:'2026-11-20', type:'直白夸奖', topic:'侧脸', title:'四分之三侧面，是老天爷给的排版', note:'字号、行距、留白全部合规，还给同行留了活路。'},
  {date:'2026-11-18', type:'物理描述', topic:'亮度', title:'白衬衫反光率约八成，把她的脸又提亮一档', note:'摄影棚要三块反光板才能做到的效果，她穿了一件衣服。'},
  {date:'2026-11-16', type:'文学比喻', topic:'气质', title:'像下午四点的图书馆', note:'安静，明亮，让人不由自主把声音放轻。'},
  {date:'2026-11-14', type:'四字成语', topic:'神态', title:'神采奕奕，气定神闲', note:'两句话互相矛盾，放在她身上居然同时成立。'},
  {date:'2026-11-12', type:'直白夸奖', topic:'笑起来', title:'她笑的时候，别人的表情管理集体辞职', note:'会议室里五个人，四个人跟着笑，第五个在找纸巾。'},
  {date:'2026-11-10', type:'物理描述', topic:'下颌', title:'下颌线利落，阴影过渡却极软', note:'硬与软在同一条线上谈判，结果是双方都赢了。'},
  {date:'2026-11-08', type:'文学比喻', topic:'整体', title:'像一封没写完的信，读完还想再读', note:'每一遍都能找到新的一句，每一句都在讲同一件事。'},
  {date:'2026-11-05', type:'现场记录', topic:'对视', title:'对视三秒，我先移开视线，算我输', note:'她甚至没有刻意看，只是抬了一下眼。'},
  {date:'2026-11-03', type:'四字成语', topic:'风姿', title:'清隽疏朗，自带光源', note:'形容词用尽之后，只剩下四个字：她就在那。'},
  {date:'2026-11-01', type:'直白夸奖', topic:'总体', title:'如果好看有 KPI，她超额完成还顺手帮同事填了表', note:'考核组当场解散，因为没有第二名可以比较。'}
].sort((a, b) => b.date.localeCompare(a.date));

/* ── 总览 ─────────────────────────────────── */

const methods = [
  {name:'先看光，再看脸', icon:'layers', desc:'傍晚的光从右侧低处进来，先在镜腿上停一下，再顺着颧骨滑到嘴角。看这张照片的正确顺序是先看光怎么走——因为如果先看脸，你会在第一步就停下来，后面全都白看。', caseId:'backlight', caseLabel:'看这束光怎么走'},
  {name:'把惊艳分成四份，慢慢用', icon:'shield', desc:'一次看完整张照片是不礼貌的。先看眼睛，再看笑意，再看镜框如何替她把眉峰收住，最后才允许自己看那件白衬衫。分成四次看，可以撑过一整个下午，不至于提前用完今天的词汇量。', caseId:'glasses', caseLabel:'从镜框开始看'},
  {name:'有些人不需要表情管理', icon:'hourglass', desc:'她没有找角度，没有收下巴，也没有把手机举到四十五度。笑到一半被抓拍，牙露出来，眼睛弯掉，脸上所有零件都往同一个方向使劲——这就是所谓天赋：不需要管理，表情自己会管理好一切。', caseId:'smile', caseLabel:'看那个没摆好的笑'}
];

const tools = [
  ['眉眼', '一抬一落之间，空气就变形了', '眉毛是那种很少见的、不画也自带弧度的形状。她笑起来的时候眉尾先动，眼睛随后跟上，整个过程大约 0.4 秒。0.4 秒之后，对面的人会忘记自己刚才在说什么。', 'smile'],
  ['镜框', '一副镜框，把聪明写在了脸上', '细金属圆框，颜色介于旧铜与蜂蜜之间。它架在鼻梁上的方式非常讲究：刚好压住一点，让鼻梁显得更挺，又不留痕迹。有人说眼镜会挡住好看的脸，这副镜框证明了相反的说法——它是在替好看的脸做批注。', 'glasses'],
  ['笑容', '露齿，弯眼，全都不收', '标准的笑要收着一点，她没有。牙齿整齐地露出来，眼睛弯成两道桥，脸颊把镜框往下顶了一点点。这张脸在笑的时候没有一处是端着的，所以看的人也没法端着。', 'smile'],
  ['发丝', '碎发是造型，也是证据', '左侧一缕头发垂下来，被光染成接近琥珀的颜色；右侧别在耳后，露出耳垂和一小段下颌线。两边不对称，却比任何精心设计的对称都更让人相信：这是真的，不是摆拍。', 'profile'],
  ['白衫', '一件最普通的白衬衫，被她穿成了打光板', '纯白，没有图案，没有设计。它把整张照片的亮度往上拽了一档，也让她的脸成了画面里唯一有颜色的东西。很多人靠衣服被记住，她只是顺手用衣服照亮自己。', 'shirt']
];

/* ── 时间线 ───────────────────────────────── */

const periods = {all:'全部时段', morning:'清晨', noon:'正午', afternoon:'午后', evening:'傍晚', night:'深夜'};

const eras = [
  {year:'08:12', period:'morning', title:'第一束光落在左边脸颊',
   text:'从窗侧进来的光还很薄，贴着墙走，只够照亮半张脸。她把头发别到耳后，露出耳朵和一小段下颌，剩下的部分留在阴影里。阴影没有让她变暗，只是把轮廓边缘又勾了一遍。',
   figures:[['环境色温','4200 K'],['受光面积','38%'],['回头的人','7 位']], caseId:'backlight'},
  {year:'12:40', period:'noon', title:'抬头那一秒，饭桌安静了',
   text:'有人叫了她一声，她从屏幕上抬起头。下巴只抬了十几度，脖子上那条线先亮起来，然后才是脸。笑是从眼睛开始的，0.4 秒之后传到嘴角，桌上的筷子停了一排。',
   figures:[['露齿','8 颗'],['嘴角上扬','12°'],['听见的人','全桌']], caseId:'smile'},
  {year:'15:20', period:'afternoon', title:'镜片反光，替她把眼神又擦亮一次',
   text:'屏幕的白光打在镜片上，反出一小片方形的亮。她正好看向镜头，于是那点亮垫在眼睛前面，眼神显得比实际更清楚——像有人给她的目光加了一道描边。',
   figures:[['镜框直径','42 mm'],['眉峰露出','100%'],['对视时长','3 秒']], caseId:'glasses'},
  {year:'19:05', period:'evening', title:'白衬衫开始工作',
   text:'天色暗下来，房间只剩下屏幕和一侧的灯。白衬衫把残余的光全部收下来，又均匀地还到她的侧脸上。整张照片的亮度被这一件衣服托住，构图的重心也顺势从暗角移到了她的肩颈。',
   figures:[['反光率','约 80%'],['领口留白','两指'],['画面亮度','+1 档']], caseId:'shirt'},
  {year:'23:40', period:'night', title:'收工时的侧脸，比白天更耐看',
   text:'灯已经关了大半，光只剩最后一小片。她没有重新摆姿势，只是稍微侧过身，四分之三侧面对着镜头。碎发落下来三缕，谁也没有去拨——后来证明，不拨是对的。',
   figures:[['侧脸角度','四分之三'],['碎发','3 缕'],['修图需求','0 处']], caseId:'profile'}
];

/* ── 细节拆解 ─────────────────────────────── */

const cases = [
  {id:'smile', cat:'表情', date:'12:40', period:'noon',
   title:'抬头一笑，把整张照片的重心挪了位置',
   lead:'笑到一半被抓拍。眼睛先弯，嘴角跟上，牙齿露出来的时候，光刚好从镜片边缘滑过去。',
   stats:[['8','露出的牙齿'],['12°','嘴角上扬'],['3 秒','旁人恢复语言能力所需']],
   rows:[
     ['起点','她原本在看屏幕，被叫了一声才抬头。下巴只抬了十几度，脖子上那条线先亮起来，然后才是脸。整个过程没有任何一个动作是为镜头准备的。'],
     ['过程','笑是从眼睛开始的：先是下眼睑轻轻上抬，再是嘴角向两边走，最后才是牙齿。不到半秒，但足够让对面的人把准备好的话全部忘掉。'],
     ['落点','牙齿整齐地露出来，脸颊把镜框顶起一点点，镜框又把她往下按了一点点。这一来一回构成照片里唯一不稳定的地方，也是唯一让人反复看的地方。']
   ]},
  {id:'profile', cat:'角度', date:'19:05', period:'evening',
   title:'四分之三侧面，是老天爷给的排版',
   lead:'左脸朝向光，右脸退进阴影。两边都没有输。',
   stats:[['3/4','侧脸比例'],['1 条','清晰下颌线'],['0 处','需要修图的地方']],
   rows:[
     ['比例','四分之三侧面是肖像里最难的角：多一分露得太多，少一分又显得躲闪。她这个角度不是算出来的，只是刚好转身转到这里。'],
     ['轮廓','下颌线利落，阴影过渡却极软——硬和软在同一条线上谈判，结果是双方都赢。鼻梁那一侧的暗部没有任何杂色，干净得像被擦过。'],
     ['耐看','正面看三秒会觉得好看，侧面看三分钟会开始怀疑相机。放大到 400% 之后，那条轮廓线依然成立，没有一处需要救。']
   ]},
  {id:'glasses', cat:'配饰', date:'15:20', period:'afternoon',
   title:'一副细圆框，把聪明写在了脸上',
   lead:'颜色介于旧铜与蜂蜜之间。它没有挡住她，反而替她把五官做了批注。',
   stats:[['42 mm','镜框直径'],['0.8 mm','镜腿粗细'],['+20','知性加成']],
   rows:[
     ['选型','圆形镜框会让人显钝，这是常识。她戴着却显锐，原因是眉峰的弧度比镜框还干净，框只是把那股劲往里收了收。'],
     ['位置','镜框压住鼻梁的那一下非常精准：刚好压住一点，让鼻梁显得更挺，又不留痕迹。多一毫米会滑，少一毫米会呆。'],
     ['作用','它让她的目光有了一个取景框。别人看她的时候，视线会不由自主地被框在里面，于是每次对视都像被安排了构图。']
   ]},
  {id:'shirt', cat:'衣物', date:'19:05', period:'evening',
   title:'一件最普通的白衬衫，被她穿成了打光板',
   lead:'没有图案，没有设计，纯白。它把画面的亮度往上拽了一档。',
   stats:[['80%','反光率'],['+1 档','画面亮度'],['∞','耐看指数']],
   rows:[
     ['颜色','白得没有一点点偏黄，也没有冷到发蓝。它刚好落在暖调和冷调之间，于是既托住了她的肤色，又没有抢走镜片上的那点反光。'],
     ['结构','领口松开两指，肩线顺着落下去，没有任何一处刻意。衣服在这里不承担造型任务，只承担照明任务。'],
     ['结果','整张照片里，她是唯一有颜色的东西。很多人靠衣服被记住，她只是顺手用衣服照亮自己。']
   ]},
  {id:'backlight', cat:'光线', date:'08:12', period:'morning',
   title:'光从右边来，走得很慢',
   lead:'主光贴着右脸走，先在镜腿上停一下，再顺着颧骨滑到嘴角。',
   stats:[['4300 K','色温'],['38%','受光面'],['45°','入射角']],
   rows:[
     ['方向','光来自右侧斜上方，绕过墙面再进来，所以没有直射的硬边。它只在镜腿的金属上留了一个亮点，其余部分全部变软。'],
     ['层次','柔和不等于平。她的鼻梁、颧骨、下颌各有一道过渡，三道加起来仍然干净，因为皮肤本身没有多余的起伏需要解释。'],
     ['结论','在这种条件下，普通人的脸上会出现三层阴影。她的脸上只有一层，另外两层被笑顶掉了。']
   ]}
];

/* ── 渲染：总览 ───────────────────────────── */

function caseRef(id, label){
  return '<button class="ref" data-jump="cases/' + id + '">' + esc(label) + ' ' + icon('arrow') + '</button>';
}

$('#methods').innerHTML = methods.map(m =>
  '<div class="method"><span class="mini-icon">' + icon(m.icon) + '</span><div><h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p><div class="refs">' + caseRef(m.caseId, m.caseLabel) + '</div></div></div>'
).join('');

$('#toolList').innerHTML = tools.map(([name, caption, desc, caseId]) =>
  '<details class="tool"><summary><strong>' + esc(name) + '</strong><span>' + esc(caption) + '</span>' + icon('plus') + '</summary><div class="tool-body"><p>' + esc(desc) + '</p><a class="quiet-link" href="#cases/' + caseId + '" data-jump="cases/' + caseId + '">阅读这一处的特写 ' + icon('arrow') + '</a></div></details>'
).join('');

/* ── 渲染：时间线 ─────────────────────────── */

let period = 'all';

function eraCard(era){
  const figures = era.figures.map(([dt, dd]) => '<div><dt>' + esc(dt) + '</dt><dd>' + esc(dd) + '</dd></div>').join('');
  return '<article class="event"><span class="event-year">' + esc(era.year) + '</span><div class="event-body"><h3>' + esc(era.title) + '</h3><p>' + esc(era.text) + '</p><dl class="event-figures">' + figures + '</dl><div class="refs">' + caseRef(era.caseId, '看这一帧的特写') + '</div></div></article>';
}

function renderEras(){
  $('#eraFilters').innerHTML = Object.entries(periods).map(([key, label]) =>
    '<button class="chip" data-period="' + key + '" aria-pressed="' + (period === key) + '">' + esc(label) + '</button>'
  ).join('');
  $('#events').innerHTML = eras.filter(e => period === 'all' || period === e.period).map(eraCard).join('');
}
renderEras();

/* ── 渲染：细节 ───────────────────────────── */

let selectedCase = null;

function renderCase(id, focusButton){
  const item = cases.find(c => c.id === id) || cases[0];
  if (selectedCase === item.id) return;
  const hadFocus = $('#caseNav').contains(document.activeElement);
  const leftOffset = $('#caseNav').scrollLeft;
  selectedCase = item.id;

  $('#caseNav').innerHTML = cases.map(c =>
    '<button class="case-choice" data-case="' + c.id + '" aria-pressed="' + (item.id === c.id) + '"><span>' + esc(c.cat) + ' · ' + esc(c.date) + '</span><strong>' + esc(c.title) + '</strong></button>'
  ).join('');
  $('#caseNav').scrollLeft = leftOffset;

  $('#caseDetail').innerHTML =
    '<div class="case-label"><b>' + esc(item.cat) + '</b> ' + esc(item.date) + '</div>' +
    '<h3>' + esc(item.title) + '</h3>' +
    '<p class="case-intro">' + esc(item.lead) + '</p>' +
    '<div class="case-stats">' + item.stats.map(([v, t]) => '<div><b>' + esc(v) + '</b><small>' + esc(t) + '</small></div>').join('') + '</div>' +
    item.rows.map(([h, p]) => '<div class="case-copy"><h4>' + esc(h) + '</h4><p>' + esc(p) + '</p></div>').join('') +
    '<div class="refs">' + caseLinkToTimeline(item) + '</div>';

  if (hadFocus && focusButton) $('#caseNav [aria-pressed=true]').focus({preventScroll:true});
}

function caseLinkToTimeline(item){
  const era = eras.find(e => e.period === item.period);
  if (!era) return '';
  return '<button class="ref" data-jump="timeline">回到 ' + esc(era.year) + ' 的时间线 ' + icon('arrow') + '</button>';
}

/* ── 渲染：词库 ───────────────────────────── */

let scope = 'all', page = 1;
const PER_PAGE = 10;

const cleaned = v => String(v || '').normalize('NFKC').toLowerCase();
const recentCount = praise.filter(p => p.date.startsWith('2026-12')).length;

function renderScope(){
  $('#sourceScope').innerHTML =
    '<button data-scope="all" aria-pressed="' + (scope === 'all') + '">全部词条 · ' + praise.length + '</button>' +
    '<button data-scope="recent" aria-pressed="' + (scope === 'recent') + '">本月新增 · ' + recentCount + '</button>';
}

function renderSources(){
  renderScope();
  const filter = $('#sourceFilter').value;
  const words = cleaned($('#sourceQuery').value).trim().split(/\s+/).filter(Boolean);
  const results = praise.filter(p =>
    (scope === 'all' || p.date.startsWith('2026-12')) &&
    (filter === '全部类型' || p.type === filter) &&
    words.every(w => cleaned([p.date, p.type, p.topic, p.title, p.note].join(' ')).includes(w))
  );
  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  page = Math.min(page, totalPages);

  $('#searchMeta').textContent = (scope === 'all' ? '全部词条' : '本月新增') + ' · ' + results.length + ' 条' +
    (results.length ? '，当前显示 ' + ((page - 1) * PER_PAGE + 1) + '–' + Math.min(page * PER_PAGE, results.length) + ' 条' : '');

  const note = '<p class="catalog-note">每一条都是当场说出口的，日期为第一次说出口的那天。类型只是事后分类，不代表当时的语气——当时基本都没什么语气，只剩下感叹。</p>';

  const rows = results.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p, i) => {
    const no = (page - 1) * PER_PAGE + i + 1;
    return '<article class="source-item"><div><div class="source-meta"><time>' + esc(p.date) + '</time><b class="source-type">' + esc(p.type) + '</b><span>' + esc(p.topic) + '</span></div><h3>' + esc(p.title) + '</h3><p>' + esc(p.note) + '</p></div><span class="quiet-link" aria-hidden="true">№ ' + String(no).padStart(2, '0') + '</span></article>';
  }).join('');

  $('#sourceResults').innerHTML = note + (rows
    ? '<div class="sources-list">' + rows + '</div>'
    : '<div class="empty"><strong>没有找到匹配的词条</strong><span>试试「笑」「镜框」或月份，或者点击重置显示全部。</span></div>');

  $('#pages').innerHTML = totalPages > 1
    ? '<div class="pager"><button data-page="-1" ' + (page === 1 ? 'disabled' : '') + '>上一页</button><span>' + page + ' / ' + totalPages + '</span><button data-page="1" ' + (page === totalPages ? 'disabled' : '') + '>下一页</button></div>'
    : '';
}

function clearFilters(){
  page = 1;
  $('#sourceQuery').value = '';
  $('#sourceFilter').value = '全部类型';
  renderSources();
}

$('#sourceQuery').addEventListener('input', () => { page = 1; renderSources(); });
$('#sourceFilter').addEventListener('change', () => { page = 1; renderSources(); });
$('#sourceReset').addEventListener('click', () => { clearFilters(); $('#sourceQuery').focus({preventScroll:true}); });
renderSources();

/* ── 路由 ─────────────────────────────────── */

const views = ['overview', 'timeline', 'cases', 'sources'];

function setView(route, scroll, focusCase){
  let [view, caseId] = route.split('/');
  if (!views.includes(view)) view = 'overview';
  $$('.tab').forEach(t => {
    const active = t.dataset.view === view;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  });
  views.forEach(v => { $('#view-' + v).hidden = v !== view; });
  if (view === 'cases') renderCase(caseId || selectedCase || cases[0].id, focusCase);
  if (scroll) $('#reader').scrollIntoView({behavior:'instant', block:'start'});
}

function navigate(route, scroll, focusCase){
  if (location.hash !== '#' + route) history.pushState(null, '', '#' + route);
  setView(route, scroll, focusCase);
}

document.addEventListener('click', e => {
  const target = e.target.closest('button,a');
  if (!target) return;
  if (target.dataset.jump){
    e.preventDefault();
    navigate(target.dataset.jump, true);
    $('#tab-' + target.dataset.jump.split('/')[0]).focus({preventScroll:true});
  } else if (target.dataset.view){
    navigate(target.dataset.view, true);
  } else if (target.dataset.case){
    navigate('cases/' + target.dataset.case, false, true);
  } else if (target.dataset.period){
    period = target.dataset.period;
    renderEras();
    $('#eraFilters [aria-pressed=true]').focus({preventScroll:true});
  } else if (target.dataset.scope){
    scope = target.dataset.scope;
    clearFilters();
    $('#sourceScope [aria-pressed=true]').focus({preventScroll:true});
  } else if (target.dataset.page){
    page += Number(target.dataset.page);
    renderSources();
    $('#sourceScope').scrollIntoView({behavior:'instant', block:'start'});
    $('#sourceQuery').focus({preventScroll:true});
  }
});

$('.tabs').addEventListener('keydown', e => {
  const t = e.target.closest('.tab');
  if (!t) return;
  const i = views.indexOf(t.dataset.view);
  const idx = {ArrowLeft:(i + 3) % 4, ArrowRight:(i + 1) % 4, Home:0, End:3}[e.key];
  if (idx === undefined) return;
  e.preventDefault();
  navigate(views[idx], false);
  $('#tab-' + views[idx]).focus();
});

const pageRoute = () => location.hash.slice(1) || 'overview';
window.addEventListener('popstate', () => setView(pageRoute(), true));
window.addEventListener('hashchange', () => setView(pageRoute(), true));
setView(pageRoute(), false);
if (location.hash) requestAnimationFrame(() => $('#reader').scrollIntoView({block:'start'}));
