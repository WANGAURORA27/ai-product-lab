const cases=[
{title:'Skyways',key:'从试点到续约，谁决定继续付费？',
evidence:'YC 的在任创始人栏列出 Charles Acknin。公司沿革中还出现了另一位联合创始人 Chris Craighill。Skyways 另有与 DSV 合作开展海上物流的公告。',
sources:[['YC 企业页','https://www.ycombinator.com/companies/skyways'],['公司沿革','https://www.skyways.com/company'],['合作公告','https://www.skyways.com/newsroom/skyways-dsv-commercial-offshore-logistics-partnership']],
view:'两份名单的统计口径不同。把共同创办经历和当前职务分开记录后，我会优先联系 CEO Charles Acknin，了解客户从试点转向长期采购的标准。',
counter:'合作公告可以确认双方有部署计划。仅凭公告还无法判断实际交付量和复购情况，需要向客户核实验收标准、付款主体和后续订单。',
who:'访谈对象建议为 CEO 和客户采购负责人。',questions:['客户用哪些指标判断试点是否值得续约？','谁签署验收文件，谁承担日常运营费用？','最近一次试点后，客户追加了哪些服务或站点？']},
{title:'Verto',key:'跨境支付客户为什么会留下来？',
evidence:'YC 将 Verto 列入 W19。2021 年融资公告提到付款、换汇和多币种账户，并披露当时的客户数量，但没有给出同期活跃客户的定义。',
sources:[['YC 企业页','https://www.ycombinator.com/companies/verto'],['融资公告','https://www.investafrica.com/insights-and-news/global-b2b-payments-platform-verto-raises-10-million-series-a']],
view:'企业客户可能更在意收款人实收金额和到账时间。选择相同的币种、金额和发起时点，就能把平台与银行的实际体验放在一起比较。',
counter:'累计客户数不能直接回答复用率问题。首笔优惠和汇率波动也可能影响选择，需要分开看首次交易和后续结算。',
who:'访谈对象建议为跨境付款企业的财务负责人。',questions:['上次付款时，为什么选这条渠道？','同一笔付款，银行和平台各自的实际到账金额是多少？','首次优惠结束后，哪些交易还会继续使用平台？']}];
const byId=id=>document.getElementById(id);
let current=0;
const drafts=cases.map(()=>({selected:[true,true,false],note:''}));
const tabs=[...document.querySelectorAll('nav button')];
function update(){
 const item=cases[current],draft=drafts[current];
 const selected=item.questions.filter((_,i)=>draft.selected[i]);
 if(draft.note.trim())selected.push(draft.note.trim());
 const download=byId('download');
 download.download=item.title+'-访谈提纲.txt';
 download.textContent='导出访谈提纲（'+selected.length+'）';
 download.setAttribute('aria-disabled',String(!selected.length));
 if(!selected.length){download.removeAttribute('href');return}
 const content=[item.title+' · '+item.key,item.who,'',...selected.map((q,i)=>(i+1)+'. '+q),'','资料来源',...item.sources.map(s=>s.join(' '))].join('\n');
 download.href='data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+content);
}
function show(i){
 current=i;
 tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(i===j)));
 const item=cases[i],draft=drafts[i];
 for(const field of ['title','key','evidence','view','counter','who']) byId(field).textContent=item[field];
 byId('sources').replaceChildren(...item.sources.map(([text,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.className='link';a.textContent=text+' ↗';return a}));
 byId('questions').replaceChildren(...item.questions.map((q,j)=>{const label=document.createElement('label'),checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=draft.selected[j];checkbox.onchange=()=>{draft.selected[j]=checkbox.checked;update()};label.append(checkbox,q);return label}));
 byId('note').value=draft.note;update();
}
tabs.forEach((t,i)=>t.onclick=()=>show(i));
byId('note').oninput=e=>{drafts[current].note=e.target.value;update()};
show(0);
