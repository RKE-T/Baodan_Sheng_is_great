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
  {date:'2026-12-09', type:'四字成语', topic:'整体', title:'明眸皓齿，眉目如画', note:'原以为是修辞，见过之后才知道是写生。'},
  {date:'2026-12-09', type:'直白夸奖', topic:'笑容', title:'她一笑，屋里的灯就显得多余', note:'那天下午没有人去开灯，也没有人觉得暗。'},
  {date:'2026-12-08', type:'物理描述', topic:'光线', title:'光走到她这里，会慢下来', note:'同样的窗，同样的时辰，别处没有这个效果。'},
  {date:'2026-12-08', type:'文学比喻', topic:'侧脸', title:'像一封没有寄出的信', note:'字迹好看，语气克制，读完还想再读一遍。'},
  {date:'2026-12-07', type:'现场记录', topic:'眼镜', title:'一副镜框，替聪明做了注脚', note:'别人戴眼镜是为了看清世界，她戴上，只是替世界省了一道解释。'},
  {date:'2026-12-07', type:'四字成语', topic:'气质', title:'温润如玉，清朗如月', note:'用了两千年的八个字，终于对上了账。'},
  {date:'2026-12-06', type:'直白夸奖', topic:'整体', title:'这张脸不需要介绍信', note:'抬眼就是全部履历。'},
  {date:'2026-12-05', type:'文学比喻', topic:'头发', title:'像风停下来的样子', note:'碎发落在额角，风没有走，只是不再吹了。'},
  {date:'2026-12-04', type:'物理描述', topic:'色调', title:'暖调，像一本翻旧的书', note:'不刺眼，也不发灰，保存得很好，读了很多年。'},
  {date:'2026-12-03', type:'现场记录', topic:'回头', title:'她回头，杯子里的水晃了一下', note:'没有人碰那张桌子。'},
  {date:'2026-12-01', type:'文学比喻', topic:'笑', title:'像有人在冬天推开一扇窗', note:'冷空气进来，满屋的人却都觉得暖。'},
  {date:'2026-11-28', type:'直白夸奖', topic:'眼神', title:'聪明原来可以戴在脸上', note:'镜片后面那点光，比镜片本身更亮。'},
  {date:'2026-11-25', type:'文学比喻', topic:'目光', title:'像刚擦过的玻璃', note:'透亮，安静，还留着一点反光。'},
  {date:'2026-11-22', type:'四字成语', topic:'状态', title:'从容自若，落落大方', note:'被镜头对着也不躲，仿佛被拍的是别人。'},
  {date:'2026-11-18', type:'物理描述', topic:'亮度', title:'一件纯白，把整张照片提亮了一格', note:'摄影棚要三块反光板才做得到，她只穿了一件衬衫。'},
  {date:'2026-11-14', type:'四字成语', topic:'神态', title:'神采奕奕，气定神闲', note:'两句互相矛盾的话，在她身上同时成立。'},
  {date:'2026-11-08', type:'文学比喻', topic:'整体', title:'像一首没写完的诗，读完了还想读', note:'每一遍都能找到新的一句，每一句说的都是同一件事。'},
  {date:'2026-11-01', type:'直白夸奖', topic:'总体', title:'如果好看是一门手艺，她是世家出身', note:'别人在练，她在传。'}
].sort((a, b) => b.date.localeCompare(a.date));

/* ── 总览 ─────────────────────────────────── */

const methods = [
  {name:'先看光，再看人', icon:'layers', desc:'同一扇窗，同样的时辰，光在别处只是光，走到她这里却会慢下来，绕一圈才肯往前走。看这张照片的顺序应当先跟着光——因为若先看她，你会在第一步停下，后面全都白看。', caseId:'backlight', caseLabel:'看这束光怎么走'},
  {name:'把惊艳分成几份，慢慢用', icon:'shield', desc:'一次看完是不礼貌的。先看眼睛，再看笑意，再看那副镜框如何替她把话说完，最后才轮到那件白衬衫。分成四次看，可以撑过一整个下午，不至于提前用完今天的词。', caseId:'glasses', caseLabel:'从镜框开始看'},
  {name:'有些人不必管理表情', icon:'hourglass', desc:'她没有找角度，没有收下巴，也没有把手机举到四十五度。笑到一半被抓住，话还停在嘴边，眼睛已经弯了——这就是所谓天赋：不必管理，表情自己会把一切安排好。', caseId:'smile', caseLabel:'看那个没摆好的笑'}
];

const tools = [
  ['眼睛', '一抬一落，屋里就静了', '她看人的时候，目光是放着的，不是递过去的。抬眼看你一下，再慢慢收回去，中间那一点停顿，足够让对面的人把要说的话重新组织一遍。许多年后你未必记得那天说了什么，但会记得这个停顿。', 'smile'],
  ['镜框', '一副镜框，替聪明做了注脚', '细金属圆框，旧铜与蜂蜜之间的颜色。它没有遮住她，反而替她把话说完：这就是那种读过很多书、却从不急着让人知道的人。有人说眼镜会挡住好看的脸，这副框证明相反——它是在替好看的脸做批注。', 'glasses'],
  ['笑意', '收不住的，才叫笑', '标准的笑总要收着一点，她从不。笑是从眼睛先开始的，然后才轮到嘴角，最后连肩膀也跟着松下来。这张脸笑起来没有一处是端着的，所以看她的人也没法端着。', 'smile'],
  ['碎发', '风停下来的样子', '左边一缕落在额角，右边别在耳后，被光染成接近琥珀的颜色。两边不对称，却比任何精心设计的对称都更让人相信：这是真的，不是摆拍。', 'profile'],
  ['白衫', '一件最普通的白衬衫，被她穿成了打光板', '纯白，没有图案，没有设计。它把整张照片的亮度往上提了一档，也让她的脸成了画面里唯一有颜色的东西。有人靠衣服被记住，她只是顺手用衣服照亮自己。', 'shirt']
];

/* ── 时间线 ───────────────────────────────── */

const periods = {all:'全部时段', morning:'清晨', noon:'正午', afternoon:'午后', evening:'傍晚', night:'深夜'};

const eras = [
  {year:'08:12', period:'morning', title:'光还很薄，只够照亮半张桌子',
   text:'从窗侧进来的光贴着墙走，薄得像刚化开的霜。杯子、纸页、屏幕都还带着夜里的灰。她坐在那里，把一天慢慢打开，像拆一封不急的信。',
   figures:[['天色','将亮未亮'],['空气','凉的'],['屋里','很静']], caseId:'backlight'},
  {year:'12:40', period:'noon', title:'抬头的那一秒，饭桌安静了',
   text:'有人叫了她一声，她从屏幕上抬起头，话还没说完先笑了一下。那一笑不到半秒，桌上的筷子却停了一排。后来大家继续吃饭，话题换了三次，谁也没有提起刚才那半秒。',
   figures:[['笑','不到半秒'],['筷子','停了一排'],['此后','话题换了三次']], caseId:'smile'},
  {year:'15:20', period:'afternoon', title:'镜片反光，把下午擦亮了一下',
   text:'屏幕的白光落在镜片上，反出一小片方形的亮。她正好看向这边，那点亮就垫在目光前面，像有人替她加了一道描边。屋里说话的声音，不知不觉低了一格。',
   figures:[['反光','小小一方'],['下午','亮了一格'],['声音','低了下去']], caseId:'glasses'},
  {year:'19:05', period:'evening', title:'白衬衫开始工作',
   text:'天色往下沉，屋里只剩屏幕和一盏灯。白衬衫把残余的光都收下来，又均匀地还回去。整张照片的重心，就这样从暗角移到了她这一侧。',
   figures:[['天色','将暗'],['衬衫','纯白'],['画面','亮了一格']], caseId:'shirt'},
  {year:'23:40', period:'night', title:'收工时的侧脸，比白天更耐看',
   text:'灯关了大半，只剩最后一小片光。她没有重新摆姿势，只是稍微侧过身。碎发落下来，谁也没有去拨——后来证明，不拨是对的。',
   figures:[['灯','关了大半'],['侧脸','刚好'],['修图','不必要']], caseId:'profile'}
];

/* ── 细节拆解 ─────────────────────────────── */

const cases = [
  {id:'smile', cat:'表情', date:'12:40', period:'noon',
   title:'抬头一笑，把整张照片的重心挪了位置',
   lead:'笑到一半被抓住。眼睛先弯，嘴角跟上，光刚好从镜片边缘滑过去。',
   stats:[['0.4 秒','笑意的起笔'],['3 秒','一桌人的停顿'],['整个下午','此后的话题']],
   rows:[
     ['起笔','她原本在看屏幕，被叫了一声才抬头。下巴只抬了一点点，笑意却已经先到了。没有任何一个动作是为镜头准备的。'],
     ['余音','那一笑不到半秒，桌上却安静了几秒。后来大家继续吃饭，谁也没提，但那天下午所有的话题，都是从这一眼开始的。']
   ]},
  {id:'profile', cat:'角度', date:'19:05', period:'evening',
   title:'四分之三侧面，是老天爷给的排版',
   lead:'一半朝向光，一半退进阴影。两边都没有输。',
   stats:[['3/4','转身的角度'],['1 帧','留下的次数'],['0 处','需要修改']],
   rows:[
     ['比例','四分之三侧面是最难的角：多一点显得刻意，少一点又像在躲。她这个角度不是算出来的，只是刚好转身转到这里。'],
     ['轮廓','朝向光的一侧干净，退进暗里的一侧也不含糊。像一篇文章，正面写得清楚，背面也没有潦草。']
   ]},
  {id:'glasses', cat:'配饰', date:'15:20', period:'afternoon',
   title:'一副细圆框，把聪明写在了脸上',
   lead:'颜色介于旧铜与蜂蜜之间。它没有挡住她，反而替她把话说完。',
   stats:[['1 副','替她做注脚'],['旧铜色','介于蜂蜜之间'],['+20','看起来读过的书']],
   rows:[
     ['来历','那样的镜框，戴在别人脸上是度数，戴在她脸上是句子。'],
     ['分寸','它架在那里，不多不少，刚好把目光收进一个圆里。于是每次对视都像被安排了构图。']
   ]},
  {id:'shirt', cat:'衣物', date:'19:05', period:'evening',
   title:'一件最普通的白衬衫，被她穿成了打光板',
   lead:'没有图案，没有设计，纯白。整张照片的亮度被它托住了。',
   stats:[['纯白','唯一的颜色'],['+1 档','画面亮度'],['∞','耐看的次数']],
   rows:[
     ['用色','白得没有一点点偏黄，也没有冷到发蓝。它落在一个刚好的位置上，既不抢人，也不肯退场。'],
     ['结果','画面里她是唯一有颜色的东西。有人靠衣服被记住，她只是顺手用衣服照亮自己。']
   ]},
  {id:'backlight', cat:'光线', date:'08:12', period:'morning',
   title:'光从右边来，走得很慢',
   lead:'主光贴着窗进来，在镜腿上停一下，才继续往前走。',
   stats:[['4300 K','黄昏的颜色'],['三分之二','留给了阴影'],['45°','光进来的角度']],
   rows:[
     ['方向','光绕过墙面再进来，所以没有直射的硬边。它只在镜腿的金属上留了一个亮点，其余部分全部变软。'],
     ['分寸','柔和不等于平。明与暗之间有几层过渡，一层一层退下去，干净得像被谁事先安排过。']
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

  const note = '<p class="catalog-note">每一条都是当场说出口的，日期为第一次说出口的那天。类型只是事后分类，不代表当时的语气——当时基本没有语气，只剩下一点收不回去的感叹。</p>';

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
