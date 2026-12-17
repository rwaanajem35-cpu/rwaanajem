'use strict';
const {cats:allCats,data:catalogRecords}=window.CATALOG;
const allData=catalogRecords.filter(resource=>!resource.unlisted);
const wellbeingCount=allData.filter(resource=>resource.topic.startsWith('well-')).length;
const bookOrder=new Intl.Collator('en',{sensitivity:'base',numeric:true});
const resourceLabel=n=>`${n} reading ${n===1?'resource':'resources'}`;
const catalogueTally=document.querySelector('#catalogue-tally');
if(catalogueTally)catalogueTally.textContent=`${resourceLabel(allData.length)}, including ${wellbeingCount} for teacher wellbeing and life outside school.`;
const personal=new URLSearchParams(window.location.search).get('collection')==='wellbeing';
const availableTopics=new Set(allData.map(resource=>resource.topic));
const cats=allCats.filter(([key])=>availableTopics.has(key)&&(!personal||key.startsWith('well-')));
const data=personal?allData.filter(book=>book.topic.startsWith('well-')):allData;
if(personal){
 document.querySelector('#library-title').textContent='Teacher wellbeing & life';
 const intro=document.querySelector('#catalogue-intro');
 intro.textContent=`${resourceLabel(data.length)} for rest, perspective and life beyond the classroom. After finishing a resource for Learning Hour, complete its short summary in the Evidence Journal. `;
 const back=document.createElement('a');back.href='./#library';back.textContent=`See all ${allData.length} resources`;intro.append(back);
}
const search=document.querySelector('#search'), access=document.querySelector('#access'), format=document.querySelector('#format'), categoryBox=document.querySelector('#categories'), results=document.querySelector('#results'), count=document.querySelector('#count');
let category='all';
function el(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
function a(txt,url,cls){const l=el('a',txt,cls);l.href=url;l.target='_blank';l.rel='noopener noreferrer';return l}
function selectCategory(key){category=key;for(const b of categoryBox.children)b.setAttribute('aria-pressed',String(b.dataset.key===key));render()}
for(const [key,label] of [['all','All topics'],...cats]){const b=el('button',label,'chip');b.type='button';b.dataset.key=key;b.setAttribute('aria-pressed',String(key==='all'));b.addEventListener('click',()=>selectCategory(key));categoryBox.append(b)}
function card(o){
 const item=el('article','','resource'), tags=el('div','','tags');
 tags.append(el('span',o.pages+' pages','tag free'),el('span',o.kind,'tag'));
 const meta=el('dl','','bibliography');for(const [label,value] of [['Publisher',o.publisher],['Publication year',o.year||'Date not stated'],['Author',o.author]]){const r=el('div');r.append(el('dt',label),el('dd',value));meta.append(r)}
 const actions=el('div','','resource-actions');
 const pdf=a(o.mirror?'Download original PDF':'Open full PDF',o.mirror||o.pdf,'open-pdf');
 pdf.setAttribute('aria-label',pdf.textContent+': '+o.title);
 if(o.mirror){pdf.removeAttribute('target');pdf.setAttribute('download',o.title+'.pdf');}
 actions.append(pdf,a(o.id.startsWith('ibe-')?'Eklavya collection':'Source page',o.source,'source-page'));
 if(o.mirror)actions.append(a('Publisher PDF',o.pdf,'source-page'));
 const reflect=el('button','Reflect on this book','reflect-book-button');
 reflect.type='button'; reflect.dataset.title=o.title;
 reflect.setAttribute('aria-label','Reflect on '+o.title); actions.append(reflect);

 item.append(el('h4',o.title),meta,tags,el('p',o.why,'description'));
 if(o.license){const license=o.license==='Public domain'?el('p','Public domain','license'):el('p','','license');if(o.license!=='Public domain')license.append(a(o.license,'https://creativecommons.org/licenses/by-sa/3.0/igo/'));item.append(license)}
 item.append(actions);
 return item;
}
const terms=()=>search.value.toLowerCase().normalize('NFKC').trim().split(/\s+/).filter(Boolean);
function reset(){search.value='';access.value='all';format.value='all';selectCategory('all');search.focus()}
function render(){
 const tr=terms();
 const matches=data.filter(o=>{
   const group=o.pages<=30?'short':o.pages<=60?'mid':'long';
   const title=[o.title,o.why,o.author,o.publisher,o.year,...cats.find(x=>x[0]===o.topic).slice(1)].join(' ').toLowerCase();
   return (category==='all'||o.topic===category)&&(access.value==='all'||group===access.value)&&(format.value==='all'||o.kind===format.value)&&tr.every(w=>title.includes(w));
 });
 results.replaceChildren();count.textContent=resourceLabel(matches.length);
 if(!matches.length){const empty=el('div','','empty');empty.append(document.createTextNode('No reading resources match those filters. '));const clear=el('button','Clear filters','chip');clear.type='button';clear.addEventListener('click',reset);empty.append(clear);results.append(empty);return}
 for(const [key,label,desc] of cats){
  const current=matches.filter(o=>o.topic===key).sort((left,right)=>bookOrder.compare(left.title,right.title));if(!current.length)continue;
  const group=el('section','','results-group');group.setAttribute('aria-labelledby','topic-'+key);
  const top=el('div','','group-head'), h=el('h3',label);h.id='topic-'+key;const heading=el('div','','catalogue-topic-heading');heading.append(h,el('span',`${current.length} ${current.length===1?'resource':'resources'}`,'catalogue-topic-count'));top.append(heading,el('p',desc));group.append(top);
  const grid=el('div','','group-grid');for(const o of current)grid.append(card(o));group.append(grid);results.append(group);
 }
}
search.addEventListener('input',render);access.addEventListener('change',render);format.addEventListener('change',render);render();
