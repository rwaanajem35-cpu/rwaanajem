'use strict';
const reflectionForm=document.querySelector('#book-reflection');
const reflectionStatus=document.querySelector('#reflection-status');
const bookInput=document.querySelector('#reflect-book');
const reflectionText=()=>{
 const d=new FormData(reflectionForm);
 const value=k=>String(d.get(k)||'').trim();
 if(['book','page','summary','example','action','own_work'].some(key=>!value(key))){
   reflectionStatus.textContent='Complete the required fields and confirm the reflection is your own work.';
   return '';
 }
 return ['LEARNING HOUR | BOOK REFLECTION','', 'Book: '+value('book'),'Page, chapter or section: '+value('page'), '', 'Summary or key idea:',value('summary'), '', 'Example from my teaching or routine:',value('example'), '', 'One thing I will try:',value('action'), ...(value('feedback')?['','Feedback or suggested reading:',value('feedback')]:[]),'','Declaration: I wrote this reflection in my own words, without AI-generated or copied answers.'].join('\n');
};
reflectionForm.addEventListener('submit',e=>{
 e.preventDefault();
 const content=reflectionText(); if(!content)return;
 const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a'); link.href=url; link.download='Learning Hour - Book Reflection.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 reflectionStatus.textContent='Reflection downloaded. Nothing was submitted to the site.';
});
document.querySelector('#copy-reflection').addEventListener('click',async()=>{
 if(!reflectionForm.reportValidity())return;
 const content=reflectionText();if(!content)return;
 try{await navigator.clipboard.writeText(content);reflectionStatus.textContent='Reflection copied.'}
 catch{reflectionStatus.textContent='Clipboard not available. Use Download reflection instead.'}
});
document.querySelector('#results').addEventListener('click',e=>{
 const button=e.target.closest('.reflect-book-button');if(!button)return;
 if(bookInput.value.trim()&&bookInput.value!==button.dataset.title&&document.querySelector('#reflect-summary').value.trim()){
  reflectionStatus.textContent='You already have a reflection in progress. Download or copy it before changing the book title.';
 }else{bookInput.value=button.dataset.title;reflectionStatus.textContent='';}
 document.querySelector('#reflection').scrollIntoView();bookInput.focus({preventScroll:true});
});

document.querySelector('#print-reflection').addEventListener('click',()=>{
 if(!reflectionForm.reportValidity())return;
 const content=reflectionText();if(!content)return;
 const target=document.querySelector('#reflection-printout');
 const crest=document.createElement('img');crest.src='school-logo.png';crest.alt='Smart Student Schools';
 const body=document.createElement('pre');body.textContent=content;
 target.replaceChildren(crest,body);
 document.body.classList.add('print-reflection-mode');
 window.addEventListener('afterprint',()=>{document.body.classList.remove('print-reflection-mode');target.replaceChildren();},{once:true});
 window.print();
});
