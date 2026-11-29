// JavaScript source code
 const b=(a,e)=>`<span class="ar">${a}</span><span class="en">${e}</span>`;
        const $=s=>document.querySelector(s),R=document.documentElement;
        const sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
        /* card: [icon, titleAr, titleEn, textAr, textEn] */
        const S=[
        {id:'ai',n:['عالم الذكاء الاصطناعي','AI World'],s:['ما هو الذكاء الاصطناعي وكيف يعمل؟','What is AI and how does it work?'],flow:[['البيانات','Data'],['الخوارزمية','Algorithm'],['التدريب','Training'],['النموذج','Model'],['القرار','Decision']],c:[
        ['🧠','التعريف','Definition','أنظمة حاسوبية تؤدي مهام تتطلب ذكاءً بشريًا مثل الفهم والتعلم والتنبؤ واتخاذ القرار.','Computer systems that perform tasks needing human intelligence, such as understanding, learning, predicting and deciding.'],
        ['🎯','الذكاء الضيق','Narrow AI','متخصص في مهمة واحدة، وهو الموجود اليوم: المساعدات الصوتية والترجمة والتوصيات.','Specialised in one task. This is today’s AI: voice assistants, translation, recommendations.'],
        ['🌐','الذكاء العام','General AI (AGI)','نظرية: ذكاء يضاهي الإنسان في مجالات متعددة. لم يتحقق بعد.','Theoretical: human-level intelligence across many fields. Not achieved yet.'],
        ['🚀','الذكاء الفائق','Superintelligence','مفهوم مستقبلي لذكاء يتجاوز الإنسان، وهو محل نقاش علمي وأخلاقي.','A future concept of intelligence beyond humans, debated scientifically and ethically.']]},
        {id:'sa',n:['الذكاء الاصطناعي في السعودية 2030','AI in Saudi 2030'],s:['رؤية تحوّل رقمي تقودها سدايا.','A digital transformation led by SDAIA.'],stats:[['2030','رؤية المملكة','Vision'],['2019','تأسيس سدايا','SDAIA founded'],['2020','إطلاق الاستراتيجية الوطنية','National strategy']],c:[
        ['🇸🇦','رؤية 2030','Vision 2030','برنامج وطني لتنويع الاقتصاد، ويُعد التحول الرقمي والذكاء الاصطناعي من ركائزه.','A national plan to diversify the economy, with digital transformation and AI as key pillars.'],
        ['🏛️','سدايا','SDAIA','الهيئة السعودية للبيانات والذكاء الاصطناعي، تأسست عام 2019، وتنظّم وتقود هذا المجال في المملكة.','The Saudi Data & AI Authority, founded in 2019, regulates and leads the field in the Kingdom.'],
        ['📜','الاستراتيجية الوطنية','National Strategy (NSDAI)','تهدف إلى جعل المملكة مركزًا عالميًا للبيانات والذكاء الاصطناعي عبر الكفاءات والاستثمار والبنية التحتية.','Aims to make the Kingdom a global hub for data and AI through talent, investment and infrastructure.'],
        ['💬','نموذج علّام','ALLaM','نموذج لغوي عربي كبير طورته سدايا لخدمة المحتوى العربي.','An Arabic large language model developed by SDAIA to serve Arabic content.']]},
        {id:'stories',n:['قصص نجاح سعودية','Saudi Success Stories'],s:['مبادرات وطنية وظّفت التقنية لخدمة الناس.','National initiatives that used technology to serve people.'],c:[
        ['📱','تطبيق توكلنا','Tawakkalna','أُطلق عام 2020 لمواجهة الجائحة، ثم تحول إلى منصة وطنية لخدمات حكومية رقمية متعددة.','Launched in 2020 for the pandemic, it grew into a national platform for many digital government services.'],
        ['🕋','خدمة الحجاج والمعتمرين','Hajj & Umrah Services','تُستخدم حلول رقمية وتحليل البيانات لتنظيم الحشود وتحسين تجربة ضيوف الرحمن.','Digital solutions and data analytics help manage crowds and improve the pilgrim experience.'],
        ['🌍','القمة العالمية للذكاء الاصطناعي','Global AI Summit','تستضيفها سدايا في الرياض لجمع الخبراء وصناع القرار من حول العالم.','Hosted by SDAIA in Riyadh, bringing experts and policymakers from around the world.'],
        ['🔬','مبادرة كاوست للذكاء الاصطناعي','KAUST AI Initiative','تدعم البحث العلمي وتدريب الكفاءات في الذكاء الاصطناعي.','Supports AI research and talent training.']]},
        {id:'apps',n:['تطبيقات الذكاء الاصطناعي','Applications'],s:['كيف يخدم الذكاء الاصطناعي القطاعات الحيوية؟','How AI serves key sectors.'],c:[
        ['🏥','الصحة','Healthcare','تشخيص الأشعة مبكرًا، والتنبؤ بالأمراض، وتخصيص العلاج.','Early scan diagnosis, disease prediction, personalised treatment.'],
        ['🎓','التعليم','Education','مناهج تتكيف مع مستوى الطالب، ومساعد تعليمي على مدار الساعة.','Learning adapted to each student, with a 24/7 tutor.'],
        ['🛡️','الأمن السيبراني','Cybersecurity','كشف الهجمات والسلوك المشبوه في ثوانٍ.','Detects attacks and suspicious behaviour in seconds.'],
        ['🏭','الصناعة','Industry','صيانة تنبؤية ومراقبة جودة آلية وخطوط إنتاج أذكى.','Predictive maintenance, automated quality control, smarter production lines.'],
        ['🚆','النقل','Transport','إدارة الازدحام وتحسين المسارات واللوجستيات.','Traffic management, route optimisation and logistics.'],
        ['⚡','الطاقة','Energy','توقع الطلب وتحسين الشبكات ورفع كفاءة الطاقة المتجددة.','Demand forecasting, grid optimisation and better renewable efficiency.']]},
        {id:'future',n:['ابتكارات المستقبل','Innovations'],s:['تقنيات تعيد تشكيل الحياة.','Technologies reshaping life.'],c:[
        ['🤖','الروبوتات','Robotics','روبوتات للمصانع والمستشفيات والخدمات تعمل إلى جانب الإنسان.','Robots for factories, hospitals and services working alongside people.'],
        ['🏙️','المدن الذكية','Smart Cities','مدن تستخدم الحساسات والبيانات لإدارة الطاقة والمرور والخدمات، كما في مشاريع نيوم.','Cities using sensors and data to manage energy, traffic and services, as in NEOM projects.'],
        ['🚗','المركبات ذاتية القيادة','Autonomous Vehicles','مركبات تقود نفسها بالكاميرات والرادار والذكاء الاصطناعي لزيادة السلامة.','Vehicles that drive themselves using cameras, radar and AI to improve safety.']]},
        {id:'tech',n:['تقنيات الذكاء الاصطناعي','Technologies'],s:['العلاقة بين المفاهيم الأربعة.','How the four concepts relate.'],table:[
        ['المفهوم','الفكرة','مثال','Concept','Idea','Example'],
        ['الذكاء الاصطناعي','المظلة الكبرى لكل أنظمة المحاكاة الذكية','مساعد صوتي','AI','The broad umbrella of smart systems','Voice assistant'],
        ['تعلم الآلة','تتعلم من البيانات دون برمجة كل قاعدة','كشف الاحتيال','Machine Learning','Learns from data without explicit rules','Fraud detection'],
        ['التعلم العميق','شبكات عصبية متعددة الطبقات','التعرف على الصور','Deep Learning','Multi-layer neural networks','Image recognition'],
        ['الذكاء التوليدي','ينشئ نصوصًا وصورًا وأكوادًا جديدة','كتابة نص أو رسم صورة','Generative AI','Creates new text, images and code','Writing text, drawing images']]},
        {id:'jobs',n:['وظائف المستقبل','Careers'],s:['التخصصات والمهارات المطلوبة.','In-demand roles and skills.'],c:[
        ['📊','عالم بيانات','Data Scientist','يحلل البيانات ويبني نماذج تنبؤ.','Analyses data and builds predictive models.'],
        ['⚙️','مهندس تعلم آلة','ML Engineer','يطوّر النماذج وينشرها في الأنظمة الحقيقية.','Builds models and deploys them to real systems.'],
        ['✍️','مهندس أوامر','Prompt Engineer','يصمم التعليمات التي توجه النماذج التوليدية.','Designs instructions that guide generative models.'],
        ['⚖️','أخصائي أخلاقيات الذكاء','AI Ethics Specialist','يضمن العدالة والشفافية والامتثال للأنظمة.','Ensures fairness, transparency and regulatory compliance.'],
        ['🔐','أخصائي أمن الذكاء','AI Security Analyst','يحمي النماذج والبيانات من الاختراق والتلاعب.','Protects models and data from attacks and manipulation.'],
        ['🧩','المهارات','Key Skills','بايثون، إحصاء، تحليل بيانات، تفكير نقدي، تواصل، وتعلم مستمر.','Python, statistics, data analysis, critical thinking, communication, lifelong learning.']]},
        {id:'ethics',n:['أخلاقيات الذكاء الاصطناعي','AI Ethics'],s:['تقنية قوية تحتاج مسؤولية.','Powerful technology needs responsibility.'],c:[
        ['🔒','الخصوصية','Privacy','جمع أقل قدر ضروري من البيانات واحترام موافقة صاحبها.','Collect only the data needed and respect consent.'],
        ['🗄️','حماية البيانات','Data Protection','نظام حماية البيانات الشخصية في المملكة ينظم جمع البيانات ومعالجتها.','Saudi’s Personal Data Protection Law regulates how data is collected and processed.'],
        ['🧭','المسؤولية الرقمية','Digital Responsibility','التحقق من المعلومات، وعدم نشر المحتوى المضلل، وذكر استخدام الذكاء الاصطناعي.','Verify information, avoid misleading content, and disclose AI use.'],
        ['⚖️','العدالة والشفافية','Fairness & Transparency','تجنب التحيز في البيانات وتفسير قرارات النماذج.','Avoid data bias and make model decisions explainable.']]},
        {id:'tools',n:['أدوات الذكاء الاصطناعي','AI Tools'],s:['أدوات شائعة وكيف تستخدمها.','Popular tools and what they do.'],c:[
        ['💬','Claude','Claude','مساعد للكتابة والتحليل والبرمجة وتلخيص المستندات الطويلة.','Assistant for writing, analysis, coding and long-document summaries.'],
        ['🗨️','ChatGPT','ChatGPT','محادثة وكتابة وأفكار وتعلم من OpenAI.','Chat, writing, ideas and learning from OpenAI.'],
        ['🔎','Gemini','Gemini','مساعد من جوجل يتكامل مع البحث وخدماتها.','Google’s assistant, integrated with Search and Google services.'],
        ['🧑‍💻','Copilot','Copilot','مساعد برمجة وأعمال مكتبية من مايكروسوفت.','Coding and office assistant from Microsoft.'],
        ['🎨','Midjourney','Midjourney','توليد صور فنية من وصف نصي.','Generates artistic images from text prompts.'],
        ['🇸🇦','علّام','ALLaM','نموذج لغوي عربي من سدايا.','Arabic language model from SDAIA.']]},
        {id:'facts',n:['هل تعلم؟','Did You Know?'],s:['حقائق مميزة.','Fascinating facts.'],fact:1,c:[
        ['📅','1956','1956','صيغ مصطلح «الذكاء الاصطناعي» في مؤتمر دارتموث عام 1956.','The term “artificial intelligence” was coined at the 1956 Dartmouth workshop.'],
        ['♟️','ديب بلو','Deep Blue','هزم الحاسوب ديب بلو بطل الشطرنج كاسباروف عام 1997.','Deep Blue beat chess champion Kasparov in 1997.'],
        ['⚫','ألفاجو','AlphaGo','هزم ألفاجو بطل لعبة «غو» لي سيدول عام 2016.','AlphaGo defeated Go champion Lee Sedol in 2016.'],
        ['🧬','المحوّلات','Transformers','بنية «المحوّل» (2017) هي أساس معظم النماذج اللغوية الحديثة.','The 2017 “Transformer” architecture underlies most modern language models.'],
        ['🇸🇦','سدايا','SDAIA','أُنشئت سدايا عام 2019 لقيادة البيانات والذكاء الاصطناعي في المملكة.','SDAIA was created in 2019 to lead data and AI in the Kingdom.']]},
        {id:'dict',n:['قاموس الذكاء الاصطناعي','Glossary'],s:['مصطلحات أساسية.','Core terms.'],dict:[
        ['Algorithm','خوارزمية','خطوات محددة لحل مسألة.','A defined set of steps to solve a problem.'],
        ['Dataset','مجموعة بيانات','بيانات تُستخدم لتدريب النموذج واختباره.','Data used to train and test a model.'],
        ['Neural Network','شبكة عصبية','نموذج مستوحى من الدماغ يتكون من طبقات من العقد.','A brain-inspired model made of layers of nodes.'],
        ['LLM','نموذج لغوي كبير','نموذج مدرّب على كميات ضخمة من النصوص لفهم اللغة وتوليدها.','A model trained on huge text corpora to understand and generate language.'],
        ['Prompt','أمر / موجّه','التعليمات التي تعطيها للنموذج.','The instruction you give a model.'],
        ['Hallucination','هلوسة','إجابة تبدو واثقة لكنها غير صحيحة.','A confident-sounding but incorrect answer.'],
        ['Bias','تحيز','ميل غير عادل في النتائج ناتج عن البيانات أو التصميم.','Unfair skew in results caused by data or design.'],
        ['NLP','معالجة اللغة الطبيعية','تمكين الحاسوب من فهم اللغة البشرية.','Enabling computers to understand human language.'],
        ['Computer Vision','الرؤية الحاسوبية','تمكين الحاسوب من فهم الصور والفيديو.','Enabling computers to understand images and video.'],
        ['Training','التدريب','عملية تعليم النموذج من البيانات.','The process of teaching a model from data.']]}
        ];
        const ALL=[];
        let h='',nv='';
        S.forEach(s=>{
        nv+=`<a href="#${s.id}">${b(s.n[0],s.n[1])}</a>`;
        h+=`<section id="${s.id}"><h2>${b(...s.n)}</h2><p class="sub">${b(...s.s)}</p>`;
        if(s.id=='ai')h+=`<div class="flow">${s.flow.map((f,i)=>(i?'<i>◂</i>':'')+`<div>${b(...f)}</div>`).join('')}</div>`;
        if(s.stats)h+=`<div class="stats">${s.stats.map(x=>`<div class="stat"><b>${x[0]}</b>${b(x[1],x[2])}</div>`).join('')}</div>`;
        if(s.fact)h+=`<div class="fact" id="ft2"></div><button class="btn" id="nf"><span class="ar">حقيقة أخرى 🎲</span><span class="en">Another fact 🎲</span></button><br><br>`;
        if(s.table)h+=`<div class="tw"><table>${s.table.map((r,i)=>`<tr>${[0,1,2].map(k=>`<t${i?'d':'h'}>${b(r[k],r[k+3])}</t${i?'d':'h'}>`).join('')}</tr>`).join('')}</table></div>`;
        if(s.dict)h+='<p class="sub">'+b('اضغط على البطاقة لقلبها','Tap a card to flip it')+'</p><div class="grid">'+s.dict.map(d=>`<div class="fl"><div><div class="f"><h3>${d[0]}</h3><small class="ar">${d[1]}</small></div><div class="k">${b(d[2],d[3])}</div></div></div>`).join('')+'</div>';
        if(s.c){h+='<div class="grid">';s.c.forEach(c=>{const i=ALL.push({s:s.n,c})-1;
        h+=`<article class="card"><button class="fav" data-i="${i}" aria-label="favorite">☆</button><div class="ic">${c[0]}</div><h3>${b(c[1],c[2])}</h3><p>${b(c[3],c[4])}</p></article>`});h+='</div>'}
        h+='</section>';
        });
        nv+=['sim|المحاكي|Simulator','map|الخريطة|Map','quiz|التحدي|Quiz','favs|المفضلة|Favorites','summary|الملخص|Summary','feedback|رأيك|Feedback','refs|المصادر|Sources'].map(x=>{x=x.split('|');return`<a href="#${x[0]}">${b(x[1],x[2])}</a>`}).join('');
        $('#dyn').innerHTML=h;$('#nav').innerHTML=nv;

        /* Favorites */
        let F=[];try{F=JSON.parse(ld('fav')||'[]')}catch(e){}
        function rf(){
        document.querySelectorAll('#dyn .fav').forEach(x=>x.textContent=F.includes(+x.dataset.i)?'★':'☆');
        $('#fg').innerHTML=F.length?F.map(i=>{const c=ALL[i].c;return`<article class="card"><button class="fav" data-i="${i}">★</button><div class="ic">${c[0]}</div><h3>${b(c[1],c[2])}</h3><p>${b(c[3],c[4])}</p></article>`}).join(''):`<p class="sub">${b('لا توجد عناصر محفوظة بعد.','Nothing saved yet.')}</p>`;
        sv('fav',JSON.stringify(F));
        }
        document.addEventListener('click',e=>{const f=e.target.closest('.fav');if(!f)return;const i=+f.dataset.i;F=F.includes(i)?F.filter(x=>x!=i):[...F,i];rf()});

        /* Facts */
        const FC=ALL.filter(x=>x.s[1]=='Did You Know?');
        function nf(){const c=FC[Math.floor(Math.random()*FC.length)].c;$('#ft2').innerHTML=c[0]+' '+b(c[3],c[4])}
        $('#nf').onclick=nf;nf();

        /* Language & theme */
        function setL(l){R.lang=l;R.dir=l=='ar'?'rtl':'ltr';$('#lg').textContent=l=='ar'?'EN':'عربي';sv('lang',l);sm()}
        $('#lg').onclick=()=>setL(R.lang=='ar'?'en':'ar');
        function setT(t){R.dataset.theme=t;$('#th').textContent=t=='dark'?'☀️':'🌙';sv('theme',t)}
        $('#th').onclick=()=>setT(R.dataset.theme=='dark'?'light':'dark');

        /* Search */
        $('#q').oninput=e=>{const v=e.target.value.trim().toLowerCase();let first=null;
        document.querySelectorAll('#dyn .card,#dyn .term,#dyn .fl').forEach(x=>{const m=!v||x.textContent.toLowerCase().includes(v);x.hidden=!m;if(m&&v&&!first)first=x});
        if(first)first.scrollIntoView({behavior:'smooth',block:'center'})};

        /* Quiz */
        const Q=[
        [['ما الجهة السعودية المسؤولة عن البيانات والذكاء الاصطناعي؟','Which Saudi authority leads data and AI?'],[['سدايا','SDAIA'],['وزارة الحج','Ministry of Hajj'],['هيئة الطيران','Aviation Authority'],['هيئة الترفيه','Entertainment Authority']],0],
        [['أي نوع من الذكاء الاصطناعي موجود فعليًا اليوم؟','Which type of AI exists today?'],[['الذكاء الفائق','Superintelligence'],['الذكاء الضيق','Narrow AI'],['الذكاء العام','AGI'],['لا شيء','None']],1],
        [['أي مفهوم يعتمد على شبكات عصبية متعددة الطبقات؟','Which concept relies on multi-layer neural networks?'],[['التعلم العميق','Deep Learning'],['قواعد البيانات','Databases'],['الشبكات اللاسلكية','Wireless networks'],['التخزين','Storage']],0],
        [['ماذا يفعل الذكاء الاصطناعي التوليدي؟','What does generative AI do?'],[['يطفئ الأجهزة','Turns devices off'],['ينشئ محتوى جديدًا','Creates new content'],['يمسح الملفات فقط','Only deletes files'],['يشحن البطاريات','Charges batteries']],1],
        [['ما الهلوسة في النماذج اللغوية؟','What is a hallucination in language models?'],[['إجابة واثقة لكنها خاطئة','A confident but wrong answer'],['خلل في الشاشة','A screen glitch'],['فيروس','A virus'],['تحديث للنظام','A system update']],0],
        [['ما العام الذي أُسست فيه سدايا؟','When was SDAIA established?'],[['2010','2010'],['2015','2015'],['2019','2019'],['2025','2025']],2]
        ];
        let qi=0,sc=0,lock=false;
        function rq(){const box=$('#qb');
        if(qi>=Q.length){const p=Math.round(sc/Q.length*100);box.innerHTML=`<h3>${b('نتيجتك','Your score')}: ${sc}/${Q.length} (${p}%)</h3><p class="sub">${p>=80?b('ممتاز! أنت جاهز للمستقبل 🌟','Excellent! You’re future-ready 🌟'):p>=50?b('جيد، راجع الأقسام وحاول مجددًا.','Good. Review the sections and try again.'):b('راجع الأقسام وأعد المحاولة.','Review the sections and retry.')}</p><button class="btn" onclick="qi=0;sc=0;rq()">${b('إعادة الاختبار','Retry')}</button>${p>=80?`<hr style="margin:14px 0;border-color:var(--bd)"><p>${b('🎉 حصلت على شهادة! اكتب اسمك:','🎉 You earned a certificate! Enter your name:')}</p><input id="cn" style="padding:8px;border:1.5px solid var(--bd);border-radius:8px;background:var(--bg)"> <button class="btn" onclick="cert()">${b('عرض الشهادة','View certificate')}</button>`:''}`;return}
        const q=Q[qi];lock=false;
        box.innerHTML=`<div class="prog"><div style="width:${qi/Q.length*100}%"></div></div><p class="sub">${b('السؤال','Question')} ${qi+1}/${Q.length}</p><h3>${b(...q[0])}</h3>${q[1].map((o,i)=>`<button class="opt" data-k="${i}">${b(...o)}</button>`).join('')}<div id="nx"></div>`;
        box.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{if(lock)return;lock=true;const k=+o.dataset.k;
        box.querySelectorAll('.opt')[q[2]].classList.add('ok');if(k==q[2])sc++;else o.classList.add('no');
        $('#nx').innerHTML=`<button class="btn" id="nb">${b(qi==Q.length-1?'النتيجة':'التالي','Next')}</button>`;$('#nb').onclick=()=>{qi++;rq()}})}
        rq();

        /* Summary */
        function sm(){const l=R.lang=='ar'?0:1;let t=l?'Saudi Horizon AI – Study Summary\n':'أُفُق السعودية – الملخص التعليمي\n';
        S.forEach(s=>{t+=`\n■ ${s.n[l]}\n`;(s.c||[]).forEach(c=>t+=`• ${c[1+l]}: ${c[3+l]}\n`);(s.dict||[]).forEach(d=>t+=`• ${d[0]} (${d[1]}): ${d[2+l]}\n`);if(s.table)s.table.slice(1).forEach(r=>t+=`• ${r[l*3]}: ${r[1+l*3]}\n`)});
        $('#sm').textContent=t}
        $('#cp').onclick=()=>{const t=$('#sm').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>alert(R.lang=='ar'?'تم النسخ ✔':'Copied ✔')).catch(()=>{const r=document.createRange();r.selectNode($('#sm'));getSelection().removeAllRanges();getSelection().addRange(r)})};
        $('#pd').onclick=()=>{document.body.classList.add('pr');window.print();setTimeout(()=>document.body.classList.remove('pr'),500)};

        /* Feedback (saved locally in the browser) */
        $('#fm').onsubmit=e=>{e.preventDefault();let a=[];try{a=JSON.parse(ld('fb')||'[]')}catch(x){}
        a.push({n:$('#fn').value,r:$('#fr').value,m:$('#ft').value,d:new Date().toISOString()});sv('fb',JSON.stringify(a));
        $('#fo').textContent=R.lang=='ar'?'شكرًا لك! تم استلام رأيك 💚':'Thank you! Your feedback was received 💚';e.target.reset()};

        /* Helpers */
        const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

        /* Flip cards, back-to-top */
        document.addEventListener('click',e=>{const f=e.target.closest('.fl');if(f)f.classList.toggle('on')});
        addEventListener('scroll',()=>{$('#up').hidden=scrollY<400});
        $('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});

        /* Certificate */
        function cert(){const n=($('#cn').value||'').trim()||(R.lang=='ar'?'المتفوّق':'Achiever');
        const d=new Date().toLocaleDateString(R.lang=='ar'?'ar-SA':'en-GB');
        $('#cert').innerHTML=`<div class="cp"><div style="font-size:3rem"></div><h1>${b('شهادة إتمام','Certificate of Completion')}</h1><p>${b('تشهد منصة أُفُق السعودية بأن','Saudi Horizon AI certifies that')}</p><h2>${esc(n)}</h2><p>${b('اجتاز تحدي أُفُق بنتيجة','completed the Horizon Challenge with a score of')} <b>${Math.round(sc/Q.length*100)}%</b></p><p>${d}</p><div class="btns"><button class="btn" onclick="print()">${b('طباعة / PDF','Print / PDF')}</button> <button class="btn o" onclick="document.body.classList.remove('pc')">${b('إغلاق','Close')}</button></div></div>`;
        document.body.classList.add('pc')}

        /* Learning simulator */
        const seed=n=>{let s=n*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}};
        function sim(n){n=+n;const acc=Math.round(50+48*(1-Math.exp(-n/30)));let p='';const r=seed(7);
        for(let i=0;i<n;i++){const x=10+r()*280,y=10+r()*180,up=y<200-x*2/3;p+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" fill="${up?'#c9a227':'#2fb36b'}"/>`}
        const ln=(deg,c,d)=>{const a=deg*Math.PI/180,dx=Math.cos(a)*250,dy=Math.sin(a)*250;return`<line x1="${150-dx}" y1="${100-dy}" x2="${150+dx}" y2="${100+dy}" stroke="${c}" stroke-width="2.5" ${d?'stroke-dasharray="6 5"':''}/>`};
        p=ln(-33.7,'#888',1)+p+ln(-33.7+(98-acc)/48*40,'#c0392b');
        $('#ss').innerHTML=p;$('#sn').textContent=n;$('#sacc').textContent=acc+'%';$('#sb').style.width=acc+'%';
        $('#st').innerHTML=acc<65?b('بيانات قليلة: النموذج يخمّن تقريبًا','Little data: the model is mostly guessing'):acc<90?b('يتحسن مع زيادة البيانات','Improving as data grows'):b('دقة عالية: الخط الأحمر قريب من الحد الحقيقي','High accuracy: the red line is near the true boundary')}
        $('#sr').oninput=e=>sim(e.target.value);
        let tm;$('#sgo').onclick=()=>{clearInterval(tm);let v=0;tm=setInterval(()=>{v+=2;$('#sr').value=v;sim(v);if(v>=100)clearInterval(tm)},60)};
        sim(5);

        /* Map */
        const M=[[232,142,'الرياض','Riyadh','العاصمة ومقر سدايا ومركز رئيس للأعمال والتقنية.','The capital, SDAIA’s headquarters and a major business and tech hub.'],
        [89,202,'جدة','Jeddah','بوابة الحرمين على البحر الأحمر، ومركز للخدمات اللوجستية والخدمات الرقمية.','Gateway to the Two Holy Mosques on the Red Sea, and a hub for logistics and digital services.'],
        [21,79,'نيوم','NEOM','مشروع مستقبلي في شمال غرب المملكة يرتكز على المدن الذكية والتقنيات المتقدمة.','A future project in the northwest built around smart cities and advanced technology.'],
        [295,111,'الظهران','Dhahran','في المنطقة الشرقية، قلب قطاع الطاقة، وفيها جامعة الملك فهد للبترول والمعادن.','In the Eastern Province, the heart of the energy sector, home to KFUPM.'],
        [64,106,'العلا','AlUla','وجهة تراثية وسياحية تستفيد من التقنية الرقمية في توثيق التراث وتجربة الزوار.','A heritage and tourism destination using digital technology to document heritage and enhance visits.']];
        $('#pts').innerHTML=M.map((m,i)=>`<g class="pt" data-i="${i}" style="cursor:pointer"><circle cx="${m[0]}" cy="${m[1]}" r="7" fill="#c9a227" stroke="#fff" stroke-width="2"/><text x="${m[0]+11}" y="${m[1]+4}" font-size="11"><tspan class="ar">${m[2]}</tspan><tspan class="en">${m[3]}</tspan></text></g>`).join('');
        function mp(i){const m=M[i];$('#mi').innerHTML=`<h3>${b(m[2],m[3])}</h3><p>${b(m[4],m[5])}</p>`;document.querySelectorAll('#pts circle').forEach((c,j)=>c.setAttribute('r',j==i?10:7))}
        $('#pts').onclick=e=>{const g=e.target.closest('.pt');if(g)mp(+g.dataset.i)};mp(0);

        /* Assistant (keyword matching over the site's own content) */
        const norm=t=>t.toLowerCase().replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
        const ST=['ما','هو','هي','ماهي','ماهو','ماذا','في','من','عن','هل','كيف','what','is','the','are','of','in','an','how','does','do','about','tell','me'];
        const DOC=ALL.map(o=>({t:[o.c[1],o.c[2]],x:[o.c[3],o.c[4]]})).concat(S.filter(s=>s.dict).flatMap(s=>s.dict.map(d=>({t:[d[1]+' – '+d[0],d[0]+' – '+d[1]],x:[d[2],d[3]]}))));
        function say(t,w){$('#am').insertAdjacentHTML('beforeend',`<div class="m ${w}">${t}</div>`);$('#am').scrollTop=1e5}
        function chips(){const q=R.lang=='ar'?['ما هي سدايا؟','ما هو التعلم العميق؟','ما الخصوصية؟']:['What is SDAIA?','What is deep learning?','What is privacy?'];$('#ac').innerHTML=q.map(x=>`<button>${x}</button>`).join('')}
        function ask(q){say(esc(q),'u');const l=R.lang=='ar'?0:1;
        const tk=norm(q).split(/[^a-z\u0621-\u064a0-9]+/).map(w=>w.replace(/^ال/,'')).filter(w=>w.length>1&&!ST.includes(w));
        const r=DOC.map(d=>{const t=norm(d.t.join(' ')),x=norm(d.x.join(' '));return{d,s:tk.reduce((a,w)=>a+(t.includes(w)?3:x.includes(w)?1:0),0)}}).filter(o=>o.s>0).sort((p,q)=>q.s-p.s).slice(0,2);
        say(r.length?r.map(o=>`<b>${o.d.t[l]}</b><br>${o.d.x[l]}`).join('<hr>'):(l?'I couldn’t find that. Try: SDAIA, machine learning, privacy, jobs.':'لم أجد إجابة مباشرة. جرّب: سدايا، تعلم الآلة، الخصوصية، الوظائف.'),'a')}
        $('#ab').onclick=()=>{const p=$('#ap');p.hidden=!p.hidden;if(!p.hidden&&!$('#am').children.length)say(R.lang=='ar'?'مرحبًا! اسألني عن أي موضوع في الموقع 🌅':'Hi! Ask me about any topic on this site 🌅','a');chips()};
        $('#ax').onclick=()=>{$('#ap').hidden=true};
        $('#ac').onclick=e=>{if(e.target.tagName=='BUTTON')ask(e.target.textContent)};
        $('#af').onsubmit=e=>{e.preventDefault();const v=$('#ai').value.trim();if(v){ask(v);$('#ai').value=''}};
        $('#lg').addEventListener('click',()=>setTimeout(chips,0));

        setT(ld('theme')||'light');rf();setL(ld('lang')||'ar');