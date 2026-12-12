'use strict';
const $=s=>document.querySelector(s), page=$('main');
const {rows,domains,skills,plan,qa,proof,sources,rank}=atlas;
const {readings,notes,extra,questions}=catalog;
const pages={home:'概览',map:'能力地图',skills:'迁移清单',plan:'作品集',jobs:'简历与面试',library:'全球资料',projects:'GitHub 项目'};
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${icons[name].map(([tag,a])=>`<${tag} ${Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')}/>`).join('')}</svg>`;
const ext=(url,title)=>`<a class="ext" target="_blank" rel="noopener noreferrer" href="${url}">${title} ${icon('arrow-up-right',16)}</a>`;
const links=ids=>`<div class="links">${(ids.match(/M\d\d/g)||[]).map(id=>`<a href="#map/${id}">${rows.find(r=>r[0]==id)[1]} ${icon('chevron-right',14)}</a>`).join('')}</div>`;
const block=(name,value)=>`<section class="field"><h3>${name}</h3><p>${value}</p></section>`;
const fold=(num,title,content,open=false)=>`<details ${open?'open':''}><summary><small>${num}</small><b>${title}</b>${icon('chevron-down')}</summary><div class="body">${content}</div></details>`;
const head=(label,title,note)=>`<div class="head"><strong>${label}</strong><h1>${title}</h1><p>${note}</p></div>`;
const next=(to,title)=>`<a class="next" href="#${to}">${title} ${icon('arrow-right')}</a>`;
const num=n=>String(n+1).padStart(2,'0');
const tabs=(id,list,key)=>`<div class="tabs">${Object.entries(list).map(([k,v])=>`<a href="#${id}/${k}" ${k===key?'aria-current="page"':''}>${v}</a>`).join('')}</div>`;
const fromSource=id=>{let r=sources.find(x=>x[0]===id);return ext(r[4],id+' · '+r[1])};
$('#logo').innerHTML=icon('waypoints',26);
$('#nav').innerHTML=Object.entries(pages).map(([id,t])=>`<a href="#${id}">${t}</a>`).join('');
$('.shortcut').innerHTML=icon('search');
function menu(show){$('#menu').innerHTML=icon(show?'x':'menu');$('#menu').setAttribute('aria-expanded',show);$('#nav').classList.toggle('show',show)}
$('#menu').onclick=()=>{let open=!$('#nav').classList.contains('show');menu(open);if(open)$('#nav a').focus({preventScroll:true})};
document.onkeydown=e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show')){menu(false);$('#menu').focus()}};
document.addEventListener('click',e=>{if(!e.composedPath().includes($('#menu'))&&$('#nav').classList.contains('show'))menu(false)});
function font(on){document.documentElement.classList.toggle('large',on);$('#font').textContent=on?'标准字号':'大字阅读';try{localStorage.setItem('atlas-font',on?'yes':'no')}catch{}}
$('#font').onclick=()=>font(!document.documentElement.classList.contains('large'));
try{font(localStorage.getItem('atlas-font')==='yes')}catch{}
function home(){
 const picks=[[3,'route','从禁选到泊车','拆解阶段、前置条件和退出。','blue'],[5,'monitor-smartphone','从战斗 HUD 到多屏','哪些信息值得占用一次视线？','purple'],[19,'cable','从断线重连到充电','断网之后，怎样避免重复执行？','teal']];
 return `<div class="wrap hero"><div><strong>Game UX → Automotive HMI</strong><h1>从游戏交互<br>到智能座舱<span>。</span></h1><p>把 23 个 MOBA 场景映射到 18 个车载领域。<br>看清能复用的方法，找到还缺的证据。</p><div class="actions"><a class="primary" href="#map">探索能力地图 ${icon('arrow-right',18)}</a><a href="#projects">查阅 GitHub 项目 ${icon('chevron-right',16)}</a></div></div><img src="cover.webp" alt="白色游戏手柄与汽车方向盘，蓝色细节相互呼应" fetchpriority="high"></div>
 <div class="band"><div class="wrap"><div class="row"><h2>从熟悉的场景开始</h2><a href="#map">全部 23 项 ${icon('chevron-right',16)}</a></div>
 <div class="cards">${picks.map(([i,s,t,d,color])=>`<a class="pick ${color}" href="#map/${rows[i][0]}"><div class="row"><span class="tile">${icon(s,28)}</span><small>${rows[i][0]}　${rows[i][1]}</small></div><h3>${t}</h3><p>${d}</p><span>查看映射 ${icon('arrow-right',16)}</span></a>`).join('')}</div></div></div>
 <section class="wrap feature"><strong>概念练习 · 充电反馈</strong><h2>点了启动，就算充上了吗？</h2><p>试着改变回执条件，观察界面能给出什么承诺。</p>${simulator()}</section>
 <div class="band"><div class="wrap routegrid"><div><strong>阅读路线</strong><h2>把经验讲清楚</h2><p>优先证明状态建模、任务编排和异常恢复。驾驶人因、车辆接口与量产交付分别举证。</p></div><div>${[['skills','哪些能力可以带走？'],['plan','30 天能补出什么作品？'],['jobs','面试官会追问什么？'],['library','去哪里核对标准和案例？']].map(([k,t])=>next(k,t)).join('')}</div></div></div>`
}
const states=[
 ['请求已发送','等待车辆确认','已发出启动请求，尚未收到车端状态。保留本次会话，避免重复发送。'],
 ['回执超时','暂时无法确认','网络中断，之前的命令仍可能已执行。先查询原会话，再决定下一步。'],
 ['设备确认','正在充电','收到了当前会话的有效充电状态。显示数据来源与更新时间，结算状态另行核对。'],
 ['启动被拒','未开始充电','当前会话明确返回拒绝。说明可核实的原因，给出检查连接或联系服务方的入口。']
];
function simulator(){return `<div class="sim"><div><div class="simtitle">模拟事件</div><div class="choices">${states.map((r,i)=>`<button aria-pressed="${!i}" data-state="${i}">${r[0]}</button>`).join('')}</div></div><div class="screen" aria-live="polite"></div></div><p class="fine">仅示范交互语义，未连接车辆或充电设备。</p>${links('M03 M18 M20 M23')}`}
let query='',domain='';
function map(id){
 const index=rows.findIndex(r=>r[0]===id);
 if(index>=0)return detail(index);
 return head('23 个游戏场景　/　18 个 HMI 领域','能力地图','从你做过的系统出发，查找对应的车载问题、设计边界和作品集证据。')+
 `<div class="filters"><label>${icon('search')}<input type="search" id="q" aria-label="搜索场景或能力" placeholder="搜索场景或能力，如弱网、Ban-Pick"></label><select aria-label="选择 HMI 领域" id="domain"><option value="">全部 HMI 领域</option>${domains.map(d=>`<option>${d[0]}</option>`).join('')}</select></div><div class="count"><span id="result" role="status"></span><button id="clear">清除筛选</button></div><div id="list"></div>`
}
function filterRows(){let term=query.trim().toLowerCase();return rows.filter((r,i)=>(!domain||r[12].split('、').includes(domain))&&r.slice(0,14).concat(questions[i]).join(' ').toLowerCase().includes(term))}
function refresh(){
 let matches=filterRows();$('#result').textContent=matches.length+' 个场景';$('#clear').hidden=!(domain||query);
 $('#list').innerHTML=(domain?`<p class="tip">${domains.find(d=>d[0]===domain)[2]}</p>`:'')+(matches.map(r=>`<a class="entry" href="#map/${r[0]}"><small>${r[0]}</small><b>${r[1]}</b><div>${questions[rows.indexOf(r)]}<p>${r[4].replace(/。$/,'')}　·　${r[12]}</p></div>${icon('chevron-right')}</a>`).join('')||'<h3>没有匹配项，试试清除筛选。</h3>')
}
function detail(i){
 let r=rows[i],match=filterRows();if(!match.includes(r)){query=domain='';match=rows}
 let pos=match.indexOf(r);
 const related=rank.map((a,j)=>[a[0],...notes[j]]).concat(extra).filter(a=>a[2].includes(r[0]));
 return `<a href="#map" class="back">${icon('arrow-left',16)} 返回${domain||'能力地图'}</a>
 ${head(r[0]+'　/　'+r[1],questions[i],r[4]+' '+r[13])}
 <div class="tags">${r[12].split('、').map(t=>`<a href="#map" data-domain="${t}">${t}</a>`).join('')}</div>
 <div class="pair"><div>${icon('gamepad-2',28)}${block('游戏问题',r[2])}${block('游戏设计能力',r[3])}</div><div>${icon('car-front',28)}${block('车载问题',r[5])}${block('误判的风险',r[11])}</div></div>
 <div class="pair compare"><div>${block('可以迁移',r[6])}</div><div>${block('不能照搬',r[7])}</div></div>
 <article>${block('要补的汽车知识',r[8])}${block('作品集如何证明',r[9])}${block('面试表达示例',r[10])}<p class="fine">只使用真实经历支持的部分。概念练习、模拟数据、实车验证和量产项目要分别说明。</p>
 ${fold('资料','查看依据与相关项目',r[14].split(',').map(fromSource).join('')+readings.filter(v=>v[5].includes(r[0])).map(v=>ext(v[4],v[0]+' · '+v[1])).join('')+related.map(a=>ext('https://github.com/'+a[0],a[0])+`<p>${a[1]}</p>`).join(''),true)}
 <div class="row turn">${[match[pos-1],match[pos+1]].map((n,j)=>n?`<a href="#map/${n[0]}">${j?'下一项':'上一项'} · ${n[1]}</a>`:'<span></span>').join('')}</div></article>`
}
function checklist(key){
 const id=['use','avoid','learn'].includes(key)?key:'use',start={use:0,avoid:20,learn:30}[id];
 return head('20 / 10 / 10','迁移清单','按方法共性、验证成本和求职表达难度排序。顺序代表建议优先级，不代表个人能力评分。')+
 tabs('skills',{use:'可迁移 20',avoid:'不能照搬 10',learn:'需补齐 10'},id)+
 skills.slice(start,start+(start?10:20)).map((r,i)=>fold(num(i),r[2],block(['最低证明要求','为什么需要调整','学习范围'][start===0?0:start===20?1:2],r[4])+(start===20?block('替代办法',r[5]):start===30?block('最小证明物',r[5].split(' 参考')[0])+(r[5].match(/S\d\d/g)||[]).map(fromSource).join(''):'' )+links(r[3]),i===0)).join('')+next('plan','用 30 天准备一份案例')
}
function portfolio(k='days'){
 const t=tabs('plan',{days:'30 天计划',cases:'12 个异常',proof:'10 项证明',record:'证据登记'},k);
 const levels=[['G0','未核验','当前没有可审查材料。'],['G1','职责可核验','有真实项目、时间和职责说明。'],['G2','过程可核验','有设计取舍、流程图和协作记录。'],['G3','结果可核验','有实际结果和样本、基线或指标口径。'],['H0','尚无车载证据','可以讨论计划与学习目标。'],['H1','独立概念','公开资料、假设和设计可供审查。'],['H2','形成性验证','报告真实参与者、环境与观察。不能推出行车安全结论。'],['H3','工程环境验证','分别注明真实接口、台架、模拟器或实车的验证范围。'],['H4','量产交付','真实项目、交付范围和本人贡献都可核验。']];
 return head('作品集 · 独立概念练习','从选站到充电','每天预留 1.5 小时，用 30 天梳理一段低电量出行。建议只做主驾中控和仪表摘要，先把一次失败后的恢复讲完整。')+t+
 (k==='cases'?`<h2>启动请求没有回音</h2>${simulator()}${block('一条可复现的用例','发出请求 A，断网后重新进入。查证 A 的状态，待允许后发起 B，再模拟 A 的迟到回执。检查 A 是否错误覆盖了 B。记录会话 ID、时间戳、数据来源与实际结果。')}<ol>${catalog.cases.map(a=>`<li>${a}</li>`).join('')}</ol>${block('怎么记结果','每次写清前置条件、输入、预期、实际表现、问题编号与复测版本。没有执行的用例留在计划里。')}`:
 k==='proof'?proof.map((r,i)=>fold(num(i),r[1],block('证据',r[2])+block('评审问题',r[3])+block('常见误判',r[4])+links(r[5]),!i)).join(''):
 k==='record'?`<p>游戏证据 G 和 HMI 证据 H 分开登记。示例中所有条目默认 G0 / H0。下载模板后在本地维护，不向网站上传个人材料。</p><button id="csv" class="primary">${icon('download',18)} 下载 23 项证据台账 CSV</button><div class="levels">${levels.map(([code,a,b])=>`<div><strong>${code}</strong><b>${a}</b><p>${b}</p></div>`).join('')}</div>${block('每 30 天复查','新增证据先登记日期、链接、环境、本人贡献和局限，保留原版本。若空调已有验证、ADAS 仍是概念，将 M18 拆成两行分别维护。遇到反证、链接失效或车型变化，先将相应结论转回待复核。')}`:
 plan.map((r,i)=>fold(r[0],r[2],block('本阶段 4.5 小时',r[3])+block('要留下的材料',r[4])+block('完成条件',r[5])+links(r[6]),!i)).join(''))+next('jobs','准备简历与面试')
}
function jobs(k='resume'){
 return head('职业表达','让面试官看见你的判断','先讲本人负责的游戏问题，再说明座舱新增的限制。每个结果都要能回到真实项目和测试条件。')+
 tabs('jobs',{resume:'简历写法',talk:'面试追问 15',role:'岗位对照'},k)+
 (k==='talk'?qa.slice(3).map((r,i)=>fold(num(i),r[1],block('回答示例 · '+r[0],r[2])+block('拿出证据',r[3]),!i)).join(''):
 k==='role'?`${block('座舱 UX 设计','Bosch 的 UX 岗位样本强调用户流程、线框、原型和决策沟通。准备一个真实游戏系统案例，加一个标明验证范围的座舱概念。')}${fromSource('S13')}${block('ADAS HMI 系统工程','另一份苏州岗位样本要求信号清单、接口协议、系统验证与量产经历。游戏状态图能展示逻辑表达，车辆联调仍需真实项目证据。')}${fromSource('S14')}<p class="tip">两则供应商岗位来自 2026 年 9 月的资料快照，招聘链接可能下线，不能据此推断所有车企要求。</p>`:
 `<p class="tip">保留真实职称、公司和日期。把个人研究单独列项，括号里的内容只填写可核验事实。</p>${qa.slice(0,3).map((r,i)=>block(['求职定位','游戏工作经历','独立 HMI 概念'][i],r[2])+`<p class="fine">${r[3]}</p>`).join('')}${block('写法示例 · 仅在实际参与时使用','在［游戏项目］负责匹配与返回路径。针对取消后结果晚到的问题，与［实际协作团队］定义有效回包和界面恢复规则。通过［真实用例与记录］复查改版结果。')}${block('三分钟开场','用 30 秒介绍本人职责，用一分钟说明游戏里解决的冲突，再用一分钟说明为什么车载场景要改。最后 30 秒讲清实际验证环境与缺口。')}`)+next('library','查阅全球资料')
}
function library(k='world'){
 return head('原始资料与适用边界','全球资料','从问题找原文。产品行为、平台规则、研究方法和法规标准各有适用范围。')+
 tabs('library',{world:'专题导读 6',index:'依据与出处 16'},k)+
 (k==='index'?`<p class="fine">原版查阅记录 · 2026.09.07　ISO 仅参考公开摘要。用于真实车型前，应复核市场、版本及适用条款。</p>`+sources.map(r=>fold(r[0],r[1],`<p>${r[2]} · ${r[3]}</p>${block(r[5],r[6])}${ext(r[4],'查看原始资料')}${links(rows.filter(a=>a[14].includes(r[0])).map(a=>a[0]).join(' '))}`)).join(''):
 `<div class="library">${readings.map(([org,title,d,n,url,ids])=>`<section><strong>${org}</strong><h3>${title}</h3><p>${d}</p><p class="fine">${n}</p>${ext(url,'阅读原文')}${links(ids)}</section>`).join('')}</div>`)+next('projects','把原理放回项目里')
}
function projects(k='pick'){
 const entry=([repo,d,ids],index)=>`<section><div>${index>=0?'#'+num(index)+'　★ '+rank[index][1]:'跨领域补充'}</div><h3>${ext('https://github.com/'+repo,repo)}</h3><p>${d}</p>${links(ids)}</section>`;
 return head('GitHub · 2026.12.13','项目阅读室','从 20 个车载项目里挑出 4 个精读入口，再补 6 个跨领域项目。每条阅读建议都可以回到地图里的具体问题。')+
 tabs('projects',{pick:'精选 4',all:'原榜 20',more:'跨领域 6'},k)+
 (k==='all'?`<p class="fine">GitHub 仓库查询 <code>topic:android-automotive fork:false</code> 共 149 项，按 Star 降序取前 20，同分沿用 API 顺序。Star 仅反映关注度，不代表质量、安全或许可。${ext(catalog.ranking,'查看动态原榜')}</p>`:'')+
 `<div class="library projects">${k==='more'?extra.map(a=>entry(a,-1)).join(''):(k==='all'?rank.map((_,i)=>i):[8,2,5,19]).map(i=>entry([rank[i][0],...notes[i]],i)).join('')}</div><p class="fine">依据仓库公开说明整理，未运行第三方项目。社区模拟器不代表原厂验证，复用前请查各仓库许可。</p>`+next('map','回到能力地图')
}
function csv(){
 const headers=['编号','游戏场景','HMI 领域','游戏证据','HMI 证据','本人职责','证据编号','材料链接','环境','结果与限制','版本','变更原因','审查记录','验证日期','下次复查','下一步'];
 const content=[headers,...rows.map(r=>[r[0],r[1],r[12],'G0','H0',...Array(10).fill(''),r[9]])].map(r=>r.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8'}));a.download='UX-Atlas-证据台账.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function render(){
 let [id,k]=location.hash.slice(1).split('/');
 if(!Object.hasOwn(pages,id))id='home';
 menu(false);document.title=pages[id]+' · UX Atlas | 从游戏交互到智能座舱';
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const view={home,map,skills:checklist,plan:portfolio,jobs,library,projects}[id](k);
 page.innerHTML=id==='home'?view:`<div class="wrap inside ${['library','projects','map'].includes(id)?'':'narrow'}">${view}</div>`;
 if($('#q')){
  $('#q').value=query;$('#domain').value=domain;
  $('#q').oninput=e=>{query=e.target.value;refresh()};$('#domain').onchange=e=>{domain=e.target.value;refresh()};
  $('#clear').onclick=()=>{$('#q').value=$('#domain').value=query=domain='';refresh();$('#q').focus()};refresh();
 }
 document.querySelectorAll('[data-domain]').forEach(a=>a.onclick=()=>{domain=a.dataset.domain;query=''});
 if($('#csv'))$('#csv').onclick=csv;
 const btns=document.querySelectorAll('[data-state]');
 function simulate(i){btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('.screen').innerHTML=`<span>充电会话　/　模拟</span><h3>${states[i][1]}</h3><p>${states[i][2]}</p>`}
 if(btns.length){simulate(0);btns.forEach((b,i)=>b.onclick=()=>simulate(i))}
 page.focus({preventScroll:true});window.scrollTo(0,0)
}
$('.shortcut').onclick=e=>{e.preventDefault();history.pushState(null,'','#map');render();$('#q').focus()};
$('.skip').onclick=e=>{e.preventDefault();page.focus()};
let printed=[];window.onbeforeprint=()=>{printed=[...document.querySelectorAll('details:not([open])')];printed.forEach(d=>d.open=true)};window.onafterprint=()=>printed.forEach(d=>d.open=false);
addEventListener('hashchange',render);render();

