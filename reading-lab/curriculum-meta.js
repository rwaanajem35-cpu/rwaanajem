/* Ministry 2026 assessment tables, paraphrased as format references.
   Coursebook theme mapping is selected from the confirmed editions and prior Ministry distribution plans.
   All learning texts and questions are independently written. */
const SAH_MONO="https://home.moe.gov.om/ar/library/170/show/1751/";
const SAH_BILI="https://home.moe.gov.om/ar/library/170/show/1713/";
const SAH_UPPER="https://home.moe.gov.om/images/library/file/Book654825.pdf";
const COURSE_PLAN="https://home.moe.gov.om/images/library/file/Book350333.pdf";
const UPPER_S1="https://home.moe.gov.om/images/library/file/englishp1.pdf";
const PATH_SPEC={};
const CSpec=(genre,format,count,length,lessons,types)=>({genre,format,count,length,lessons,types});
const PIC=(range="20–25 words each")=>CSpec("Picture matching","Match short texts to pictures",5,range,["picture"],{match:5});
const CONT=(range)=>CSpec("Continuation matching","Match text beginnings and continuations",5,range,["continuation"],{match:5});
const SIGN=(n,range)=>CSpec("Signs and notices","Choose the correct meaning of short notices",n,range,["notice","mc"],{mc:n});
const NTF=(range)=>CSpec("Narrative","True / False",5,range,["tf"],{tf:5});
const ITF=(range)=>CSpec("Interactive","True / False",5,range,["interactive","tf"],{tf:5});
const WH=(kind,n,range)=>CSpec(kind,"WH short answers",n,range,[...(kind==="Interactive"?["interactive"]:[]),"wh"],{short:n});
const SMTF=(n,range)=>CSpec("Short unrelated texts","True / False",n,range,["tf"],{tf:n});
const MIXG=(kind,range,n=6,g=4,limit=2)=>CSpec(kind,"Multiple choice + gap fill (≤"+limit+" words)",n+g,range,[...(kind==="Interactive"?["interactive"]:[]),"mc",limit===3?"gap3":"gap2"],{mc:n,gap:g});
const WHTF=(kind,range,w=6,t=4)=>CSpec(kind,"WH short answers + True / False",w+t,range,[...(kind==="Interactive"?["interactive"]:[]),"wh","tf"],{short:w,tf:t});
const MCONLY=(kind,range,n)=>CSpec(kind,"Multiple choice",n,range,[...(kind==="Interactive"?["interactive"]:[]),"mc"],{mc:n});
const WHMC=(kind,range,w,m,meaning=0,opts=3)=>CSpec(kind,"WH short answers + multiple choice"+(opts===4?" (4 options)":""),w+m,range,[...(meaning?["meaning"]:[]),"wh","mc"],{short:w,mc:m});
const HEADTF=(range)=>CSpec("Evaluative","True / False + paragraph heading matching",10,range,["tf","headings"],{tf:5,match:5});
const HEADINGMC=(kind,range)=>CSpec(kind,"Multiple choice incl. word meaning + paragraph matching",13,range,["mc","meaning","headings"],{mc:8,match:5});
const WHG=(kind,range)=>CSpec(kind,"WH short answers + gap fill (≤3 words)",12,range,["interactive","wh","gap3"],{short:7,gap:5});
function path(s,g,t,book,theme,topicURL,topicNote,specs,printed){
 PATH_SPEC["s"+s+"-"+g+"-"+t]={semester:s,grade:g,track:t,book,theme,topicURL,topicNote,specs,printed,source:g>=11?SAH_UPPER:t==="bili"?SAH_BILI:SAH_MONO};
}
const prior="Selected theme from the Ministry coursebook distribution plan for this edition; school pacing may vary.";
const p2021="Selected theme or learning objective from an earlier official Ministry teaching plan for the confirmed course.";
const gs="Get Smart Middle East",cam="Cambridge Global English 2nd Edition",core="Engage with English ",elec="English Insights 3";
path(1,5,"mono",gs,"Unit 5 · It's natural",COURSE_PLAN+"#page=29",prior,[PIC("15–20 words each"),NTF("100–125 words")],"Grade 5 · Semester 1");
path(2,5,"mono",gs,"Unit 6 · One and all",COURSE_PLAN+"#page=29",prior,[CONT("20–25 words per combined pair"),WH("Interactive",5,"100–125 words")],"Grade 5 · Semester 2");
path(1,5,"bili",cam,"Unit 2 · Health and food",COURSE_PLAN+"#page=64",prior,[SIGN(5,"20–25 words each"),WH("Narrative",5,"125–135 words")],"Grade 5 Bilingual · Semester 1");
path(2,5,"bili",cam,"Unit 6 · Great stories",COURSE_PLAN+"#page=65",prior,[PIC(),ITF("125–135 words")],"Grade 5 Bilingual · Semester 2");
path(1,6,"mono",gs,"Unit 1 · School and work",COURSE_PLAN+"#page=29",prior,[CSpec("Text matching","Match statements to three short texts",5,"45–50 words per text",["statement"],{match:5}),ITF("125–150 words")],"Grade 6 · Semester 1");
path(2,6,"mono",gs,"Unit 6 · The Four Corners of the Earth",COURSE_PLAN+"#page=29",prior,[SIGN(5,"25–30 words each"),WH("Narrative",5,"125–150 words")],"Grade 6 · Semester 2");
path(1,6,"bili",cam,"Unit 3 · Living things",COURSE_PLAN+"#page=64",prior,[PIC(),NTF("150–200 words")],"Grade 6 Bilingual · Semester 1");
path(2,6,"bili",cam,"Unit 6 · People and work",COURSE_PLAN+"#page=65",prior,[SIGN(5,"25–30 words each"),WH("Interactive",5,"150–200 words")],"Grade 6 Bilingual · Semester 2");
path(1,7,"mono","Pioneer 1 Middle East","Module 3 · Daily life",COURSE_PLAN+"#page=35",prior,[CONT("40–50 words per combined pair"),WH("Narrative",5,"200–250 words")],"Grades 7–8 · Semester 1");
path(2,7,"mono","Pioneer 1 Middle East","Module 6 · Grab a bite",COURSE_PLAN+"#page=35",prior,[PIC(),WH("Interactive",5,"200–250 words")],"Grades 7–8 · Semester 2");
path(1,7,"bili",cam,"Unit 4 · Transport",COURSE_PLAN+"#page=81",prior,[SMTF(5,"30–35 words each"),MIXG("Interactive","200–250 words")],"Grade 7 Bilingual · Semester 1");
path(2,7,"bili",cam,"Unit 6 · Sports and games",COURSE_PLAN+"#page=82",prior,[SIGN(5,"30–35 words each"),WHTF("Evaluative","200–250 words")],"Grade 7 Bilingual · Semester 2");
path(1,8,"mono","Pioneer 2 Middle East","Module 3 · Sounds like fun",COURSE_PLAN+"#page=35",prior,[CONT("40–50 words per combined pair"),WH("Narrative",5,"200–250 words")],"Grades 7–8 · Semester 1");
path(2,8,"mono","Pioneer 2 Middle East","Module 7 · Unique flavors",COURSE_PLAN+"#page=35",prior,[PIC(),WH("Interactive",5,"200–250 words")],"Grades 7–8 · Semester 2");
path(1,8,"bili",cam,"Unit 4 · Advertising",COURSE_PLAN+"#page=81",prior,[WHTF("Informative","250–300 words"),MCONLY("Interactive","250–300 words",5)],"Grade 8 Bilingual · Semester 1");
path(2,8,"bili",cam,"Unit 6 · Natural wonders",COURSE_PLAN+"#page=82",prior,[MIXG("Evaluative","250–300 words"),WH("Narrative",5,"250–300 words")],"Grade 8 Bilingual · Semester 2");
path(1,9,"mono","Pioneer 3 Middle East","Module 5 · Destination",COURSE_PLAN+"#page=35",prior,[CSpec("People and options","Match four people to five options",4,"Profiles 30–35; options 50–55 words",["people"],{match:4}),WH("Evaluative",6,"250–300 words")],"Grade 9 · Semester 1");
path(2,9,"mono","Pioneer 3 Middle East","Module 7 · Choices",COURSE_PLAN+"#page=35",prior,[SIGN(4,"25–30 words each"),WH("Interactive",6,"250–300 words")],"Grade 9 · Semester 2");
path(1,9,"bili",cam,"Unit 3 · Tourism",COURSE_PLAN+"#page=81",prior,[HEADTF("300–350 words"),CSpec("Literature · poetry","WH short answers + four-option multiple choice",10,"Studied poem, 150–200 words",["poetry","wh","mc"],{short:6,mc:4})],"Grade 9 Bilingual · Semester 1");
path(2,9,"bili",cam,"Unit 6 · Rules and laws",COURSE_PLAN+"#page=82",prior,[WHMC("Informative","300–350 words",5,5,2,4),CSpec("Literature · prose","Literary analysis essay",null,"Studied short-story extract 200–250 words; response ≥120 words",["prose"],{essay:1})],"Grade 9 Bilingual · Semester 2");
path(1,10,"mono","Pioneer 4 Middle East","Module 6 · Success",COURSE_PLAN+"#page=35",prior,[MIXG("Narrative","350–400 words"),WHTF("Evaluative","400–450 words")],"Grade 10 · Semester 1");
path(2,10,"mono","Pioneer 4 Middle East","Module 7 · H2O",COURSE_PLAN+"#page=35",prior,[MIXG("Informative","400–450 words"),WHTF("Interactive","350–400 words")],"Grade 10 · Semester 2");
path(1,11,"core",core+"11A","Theme 1 · Communication (with other Semester 1 topics)",UPPER_S1+"#page=63",p2021,[SMTF(5,"35–45 words each"),MCONLY("Evaluative","300–350 words",7),WHMC("Narrative","350–400 words",4,4)],"Grade 11 Core · Semester 1");
path(2,11,"core",core+"11B","Theme 1 · The Brightest and Best","https://home.moe.gov.om/files/manaheg/ict-g11-english-courseb-g11p2-classical.pdf#page=6",prior,[SMTF(5,"35–45 words each"),MCONLY("Interactive","300–350 words",7),WHMC("Informative","350–400 words",4,4)],"Grade 11 Core · Semester 2");
path(1,12,"core",core+"12A","Theme 1 · Retail Therapy (with other Semester 1 topics)",UPPER_S1+"#page=71",p2021,[SMTF(7,"35–45 words each"),MCONLY("Interactive","350–400 words",8),WHMC("Informative","400–450 words",6,4)],"Grade 12 Core · Semester 1");
path(2,12,"core",core+"12B","Theme 1 · News and the Media","https://home.moe.gov.om/images/library/file/english2.pdf#page=51",p2021,[SMTF(7,"35–45 words each"),MCONLY("Evaluative","350–400 words",8),WHMC("Narrative","400–450 words",6,4)],"Grade 12 Core · Semester 2");
path(1,12,"elective",elec,"Unit 1 skill focus · comparative texts, reviews and habits",UPPER_S1+"#page=73","Ministry learning objectives verified; exact unit title and current pacing to confirm.",[WHG("Interactive","450–500 words"),HEADINGMC("Narrative","450–500 words")],"Grade 12 Elective · Semester 1");
path(2,12,"elective",elec,"Unit 6 skill focus · asking for information","https://home.moe.gov.om/images/library/file/englishp2.pdf#page=62","Ministry learning objective verified; exact unit title and current pacing to confirm.",[WHTF("Evaluative","450–500 words",7,5),HEADINGMC("Informative","450–500 words")],"Grade 12 Elective · Semester 2");
const CUR_ROUNDS=[];
let currMCSeq=0;
const CA=(s)=>Array.isArray(s)?s:String(s).split("|");
function CM(prompt,correct,distractors,why,skill="Find evidence"){const options=[correct,...distractors];const rot=(currMCSeq++)%options.length;const opts=options.slice(rot).concat(options.slice(0,rot));return {type:"mc",prompt,opts,key:opts.indexOf(correct),why,skill};}
function CT(prompt,key,why){return {type:"tf",prompt,opts:["True","False"],key:key?0:1,why,skill:"Check the statement"};}
function CS(prompt,accepted,why,skill="WH detail"){return {type:"short",prompt,accepted:CA(accepted),limit:null,why,skill};}
function CG(prompt,accepted,limit,why){return {type:"gap",prompt,accepted:CA(accepted),limit,why,skill:"Complete information"};}
function CX(prompt,opts,key,why,skill="Match information"){return {type:"match",prompt,opts,key,why,skill};}
function CV(word,answer,distractors,why){return CM('In this text, what does "'+word+'" mean?',answer,distractors,why,"Word meaning");}
const CText=(title,intro,paragraphs,vocab=[])=>({title,intro,paragraphs:Array.isArray(paragraphs)?paragraphs:paragraphs.trim().split(/\n\s*\n/),vocab});
function CRegister(key,i,text,questions,extra={}){const p=PATH_SPEC[key],spec=p?.specs[i-1];if(!p||!spec)throw Error("Unknown pathway "+key+" "+i);const r={id:key+"-r"+i,grade:p.grade,track:p.track,semester:p.semester,theme:p.theme,coursebook:p.book,format:spec.format,text:{...text,id:key+"-text"+i,genre:spec.genre,grade:p.grade,time:p.grade<7?6:p.grade<10?9:12},questions,minutes:p.grade<7?6:p.grade<10?9:12,number:i,spec,source:p.source,...extra};CUR_ROUNDS.push(r);return r;}
function CPictures(key,i,title,pictures,items){const text={title,intro:"Match the descriptions to the pictures. One picture is extra.",kind:"cards",visual:true,cards:pictures.map((x,j)=>[String.fromCharCode(65+j),"",x]),instructions:"Match each numbered text with a picture. Tap the best match. One picture is extra."};return CRegister(key,i,text,items.map(([prompt,answer,why])=>CX(prompt,pictures,pictures.indexOf(answer),why,"Picture matching")));}
function CContinuation(key,i,title,beginnings,endings,answerIds,why){const text={title,intro:"Read each beginning and choose its continuation. One ending is extra.",kind:"cards",cards:beginnings.map((s,j)=>[String(j+1),s]),instructions:"Match the beginnings in the first column to one of the endings. Use each matching ending once."};return CRegister(key,i,text,beginnings.map((s,j)=>CX(String(j+1)+". "+s,endings,answerIds[j],why[j],"Continuation matching")));}
function CNotices(key,i,title,cards,items){const text={title,intro:"Read each short notice, then choose its meaning.",kind:"cards",cards:cards.map((s,j)=>["Notice "+String.fromCharCode(65+j),s]),instructions:"Choose the correct statement for each notice."};return CRegister(key,i,text,items);}
function CShortTF(key,i,title,cards,items){const text={title,intro:"Read the separate short texts and decide whether each statement matches.",kind:"cards",cards:cards.map((s,j)=>["Text "+(j+1),s]),instructions:"Use the numbered text for each statement. Mark True or False."};return CRegister(key,i,text,items);}
function CStatements(key,i,title,texts,items){return CRegister(key,i,{title,intro:"Read the three short texts. Match each statement to the correct text.",kind:"profiles",cards:texts,instructions:"An option may be used more than once."},items);}
function CPeople(key,i,title,options,people){return CRegister(key,i,{title,intro:"Match the four people to the most suitable options. One option is extra.",kind:"profiles",cards:options,instructions:"Read all the person's requirements before choosing one option."},people);}
function CHeadings(paragraphs,headings,distractors){const opts=[...headings.slice(2),...distractors,...headings.slice(0,2)];return headings.map((h,i)=>CX("Choose the best heading for paragraph "+(i+1)+".",opts,opts.indexOf(h),"Paragraph "+(i+1)+" focuses on "+h.toLowerCase()+".","Match paragraph headings"));}
function buildCurriculumRounds(grade,track,semester){return CUR_ROUNDS.filter(r=>r.grade===+grade&&r.track===track&&r.semester===+semester);}
function curriculumPath(grade,track,semester){return PATH_SPEC["s"+semester+"-"+grade+"-"+track];}
