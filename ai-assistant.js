/* Mostafa Essam portfolio - Ask me anything assistant.
   Conversational: a free keyless public model answers free-form questions,
   a local profile engine answers instantly, and hostile or baiting messages
   get a written comeback instead of a dead end. No key, no backend. */
(function () {
  "use strict";
  var AI_CSS = `.ai-shell { position: fixed; right: 16px; bottom: 16px; z-index: 50; display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }
@media (min-width: 640px) { .ai-shell { right: 20px; bottom: 20px; } }

.ai-panel {
  width: min(380px, calc(100vw - 32px));
  height: min(560px, calc(100vh - 120px));
  display: flex; flex-direction: column;
  background: rgba(7, 19, 33, .94);
  -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px);
  border: 1px solid rgba(51, 65, 85, .75);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(2, 6, 23, .6);
  overflow: hidden;
}
@supports (height: 100dvh) { .ai-panel { height: min(560px, calc(100dvh - 120px)); } }
.ai-panel.hidden { display: none; }

.ai-head { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid rgba(51, 65, 85, .6); }
.ai-avatar { width: 34px; height: 34px; flex: none; border-radius: 11px; display: grid; place-items: center; font-weight: 800; font-size: 12px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #04121f; background: linear-gradient(135deg, #22d3ee, #2563eb); }
.ai-dot { width: 6px; height: 6px; border-radius: 50%; background: #34d399; display: inline-block; flex: none; }

.ai-log { flex: 1; overflow-y: auto; padding: 14px 14px 6px; display: flex; flex-direction: column; gap: 10px; scrollbar-width: thin; scrollbar-color: rgba(51,65,85,.9) transparent; }
.ai-log::-webkit-scrollbar { width: 6px; }
.ai-log::-webkit-scrollbar-thumb { background: rgba(51,65,85,.9); border-radius: 999px; }

.ai-msg { max-width: 92%; display: flex; flex-direction: column; gap: 6px; }
.ai-user { align-self: flex-end; align-items: flex-end; }
.ai-bot { align-self: flex-start; }
.ai-bubble { font-size: 13.5px; line-height: 1.65; padding: 10px 12px; border-radius: 14px; white-space: pre-wrap; overflow-wrap: anywhere; }
.ai-user .ai-bubble { color: #04121f; font-weight: 500; background: linear-gradient(90deg, #06b6d4, #2563eb); border-bottom-right-radius: 6px; }
.ai-bot .ai-bubble { color: #e2e8f0; background: rgba(15, 32, 52, .9); border: 1px solid rgba(51, 65, 85, .7); border-bottom-left-radius: 6px; }

.ai-links { display: flex; flex-wrap: wrap; gap: 6px; }
.ai-links a { font-size: 11.5px; text-decoration: none; color: #67e8f9; background: rgba(34, 211, 238, .07); border: 1px solid rgba(34, 211, 238, .25); border-radius: 999px; padding: 4px 10px; }
.ai-links a:hover { border-color: rgba(34, 211, 238, .6); color: #a5f3fc; }

.ai-typing { display: flex; gap: 4px; width: -moz-fit-content; width: fit-content; padding: 12px; border-radius: 14px; background: rgba(15, 32, 52, .9); border: 1px solid rgba(51, 65, 85, .7); }
.ai-typing span { width: 5px; height: 5px; border-radius: 50%; background: #67e8f9; animation: aiBlink 1.1s infinite; }
.ai-typing span:nth-child(2) { animation-delay: .18s; }
.ai-typing span:nth-child(3) { animation-delay: .36s; }
@keyframes aiBlink { 0%, 60%, 100% { opacity: .25; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-2px); } }
@media (prefers-reduced-motion: reduce) { .ai-typing span { animation: none; opacity: .6; } }

.ai-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 14px 10px; }
.ai-chip { font-size: 11.5px; color: #cbd5e1; background: rgba(15, 23, 42, .6); border: 1px solid rgba(51, 65, 85, .9); border-radius: 999px; padding: 6px 10px; }
.ai-chip:hover { border-color: rgba(34, 211, 238, .7); color: #a5f3fc; }

.ai-form { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid rgba(51, 65, 85, .6); }
.ai-form input { flex: 1; min-width: 0; font-size: 13.5px; color: #e2e8f0; background: rgba(2, 6, 23, .7); border: 1px solid rgba(51, 65, 85, .8); border-radius: 12px; padding: 11px 12px; }
.ai-form input::placeholder { color: #64748b; }
.ai-form input:focus { outline: none; border-color: rgba(34, 211, 238, .7); box-shadow: 0 0 0 3px rgba(34, 211, 238, .12); }
.ai-send { flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 12px; color: #04121f; background: linear-gradient(90deg, #06b6d4, #2563eb); }
.ai-send:hover { filter: brightness(1.1); }

.ai-note { font-size: 10.5px; line-height: 1.5; color: #64748b; padding: 0 14px 10px; }

.ai-fab {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 13px 18px; border-radius: 9999px;
  font-weight: 600; font-size: 14px;
  color: #020617; background: linear-gradient(90deg, #06b6d4, #2563eb);
  box-shadow: 0 12px 30px rgba(6, 182, 212, .28);
}
.ai-fab:hover { filter: brightness(1.07); }
.ai-fab-label { display: inline; }
@media (max-width: 380px) { .ai-fab { padding: 13px 15px; } .ai-fab-label { font-size: 13px; } }`;
  var st = document.createElement("style"); st.id = "ai-assistant-styles"; st.textContent = AI_CSS; document.head.appendChild(st);
  var oldFab = document.getElementById("guideButton");
  if (oldFab) { var w = oldFab.closest("div.fixed"); if (w) w.remove(); else oldFab.remove(); }
  var mount = document.createElement("div"); mount.innerHTML = `  <!-- Ask me anything: assistant that answers from Mostafa's profile, in-page, no external service -->
  <div class="ai-shell">
    <section id="aiPanel" class="ai-panel hidden" role="dialog" aria-label="Ask Mostafa's AI assistant">
      <header class="ai-head">
        <div class="ai-avatar" aria-hidden="true">ME</div>
        <div class="min-w-0 flex-1">
          <h2 class="text-sm font-bold text-white leading-tight truncate">Mostafa's AI assistant</h2>
          <p class="text-[11px] text-slate-400 leading-tight mt-0.5 flex items-center gap-1.5"><span class="ai-dot"></span>Answers from his own profile</p>
        </div>
        <button id="aiClose" type="button" class="ai-close" aria-label="Close assistant"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </header>
      <div id="aiLog" class="ai-log" aria-live="polite"></div>
      <div id="aiChips" class="ai-chips"></div>
      <form id="aiForm" class="ai-form" autocomplete="off">
        <input id="aiInput" type="text" name="q" placeholder="Ask me anything…" aria-label="Your question" maxlength="300">
        <button type="submit" class="ai-send" aria-label="Send question"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
      </form>
      <p class="ai-note">An AI assistant, not Mostafa typing live. Answers come from his own profile — please don't share anything private here.</p>
    </section>

    <button id="aiLauncher" class="ai-fab" aria-expanded="false" aria-controls="aiPanel" aria-label="Ask me anything — opens Mostafa's AI assistant">
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.7 4.7 1.9-4.7 1.9L12 16.2l-1.9-4.7L5.4 9.6l4.7-1.9z"/><path d="M18.6 15.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>
      <span class="ai-fab-label">Ask me anything</span>
    </button>
  </div>
`;
  var shell = mount.firstElementChild; document.body.appendChild(shell);
/* ===== Mostafa portfolio assistant — knowledge core ===== */
var AI_KB = [
  { id:'greet', k:['hi','hello','hey','yo','salam','salam alikom','good morning','good evening','السلام عليكم','اهلا','هاي','ازيك'],
    a:{ en:"Hey — I'm Mostafa's assistant. Ask me about his work, his studies, or how to reach him.",
        ar:"أهلاً — أنا مساعد مصطفى. اسألني عن شغله أو دراسته أو إزاي تكلمه." } },

  { id:'whoami', k:['who are you','are you mostafa','are you a bot','are you real','is this ai','chatbot','assistant','human or ai','انت مين','انت مصطفى','انت بوت'],
    a:{ en:"I'm an AI assistant built into this portfolio. I answer from Mostafa's own profile, but he isn't typing live — for anything that needs him, email mostafaessamm55@gmail.com.",
        ar:"أنا مساعد ذكاء اصطناعي جوه البورتفوليو ده. بجاوب من بيانات مصطفى نفسه، بس هو مش اللي بيكتب دلوقتي — ولو محتاج تكلمه، ابعتله على mostafaessamm55@gmail.com." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'about', k:['about you','about mostafa','who is mostafa','introduce yourself','tell me about yourself','your name','what do you do','background','مين مصطفى','عرفني بنفسك','نبذه عنك'],
    a:{ en:"I'm Mostafa Essam — a preparatory engineering student at Pharos University in Alexandria, Egypt. I work on robotics, mechatronics and software, and I build websites and web apps for small businesses through my studio, Modlenta.",
        ar:"أنا مصطفى عصام، طالب هندسة إعدادي في جامعة فاروس بالإسكندرية. بشتغل على الروبوتات والميكاترونكس والبرمجيات، وبعمل مواقع وتطبيقات ويب للشركات الصغيرة من خلال استوديو Modlenta." } },

  { id:'education', k:['study','studying','student','university','college','school','pharos','faculty','major','degree','education','what are you studying','بدرس','جامعه','جامعة','فاروس','كلية','تعليم'],
    a:{ en:"I'm in the preparatory year of engineering at Pharos University in Alexandria. That year is the foundation — mathematics, mechanics, physics, drawing and computer — before I specialise. I'm heading towards mechatronics and robotics.",
        ar:"أنا في السنة الإعدادية في كلية الهندسة بجامعة فاروس بالإسكندرية. السنة دي أساسية — رياضة، ميكانيكا، فيزياء، رسم، وكومبيوتر — قبل ما أتخصص. ومتجه ناحية الميكاترونكس والروبوتات." },
    links:[{t:'Pharos University',u:'https://www.pua.edu.eg/'}] },

  { id:'studylevel', w:1.6, k:['دراسه','الدراسه','دراسته','دراستي','دراسي','الدراسي','مستواه','مستواه الدراسي','مستواي','مستوي','مستوى','درجات','درجاته','معدله','بيدرس كويس','دراسيا','مستواه في الدراسه','مستواه في الدراسة','دراسته ايه','مستواه ايه','his studies','his study','study level','studies level','academic level','academic standing','how is his studying','how is he doing in his studies','what is his level in studies','his grades','his gpa'],
    a:{ en:"I'm an engineering student at Pharos University in Alexandria. This term I'm taking mathematics, mechanics, physics, engineering drawing and computer. Grades and marks stay private, so what I show instead is the work on this page.",
        ar:"أنا طالب هندسة في جامعة فاروس بالإسكندرية. الترم ده عندي رياضة وميكانيكا وفيزياء ورسم هندسي وكومبيوتر. والدرجات مش بنشرها، فاللي بعرضه بدالها هو الشغل اللي في الصفحة دي." },
    links:[{t:'Pharos University',u:'https://www.pua.edu.eg/'}] },

  { id:'courses', k:['courses','subjects','classes','this term','semester','what do you study now','مواد','كورسات','ترم','بتدرس ايه'],
    a:{ en:"This term I'm carrying mathematics, mechanics, physics, engineering drawing, computer, perspective and critical thinking. Mechanics and mathematics are the two I put the most hours into.",
        ar:"الترم ده عندي رياضة، ميكانيكا، فيزياء، رسم هندسي، كومبيوتر، منظور، وتفكير نقدي. الميكانيكا والرياضة هما اللي بصرف عليهم أكتر وقت." } },

  { id:'interests', w:1.3, k:['interests','what do you like','passion','focus','fields','areas','robotics','mechatronics','interested in','اهتماماتك','بتحب ايه','روبوتات'],
    a:{ en:"Robotics and mechatronics first — sensors, motors, control — then programming, and engineering design: CAD, prototyping, and how a mechanism turns into a product someone can actually use.",
        ar:"الروبوتات والميكاترونكس أولاً — حساسات، موتورات، تحكم — بعدها البرمجة، والتصميم الهندسي: CAD والبروتوتايب وإزاي الميكانيزم يتحول لمنتج فعلاً." } },

  { id:'skills', k:['skills','stack','technologies','tools','programming language','programming languages','what can you code','c++','python','javascript','arduino','esp32','raspberry pi','hardware','مهارات','بتعرف ايه','برمجة','اردوينو'],
    a:{ en:"C++ and Python for coursework and hardware, and HTML, CSS and JavaScript for the web. On the hardware side I've built with Arduino, ESP32 and a Raspberry Pi 4 — sensors, a motor driver, servos and a camera on a small robotic car.",
        ar:"C++ وPython للدراسة والهاردوير، وHTML وCSS وJavaScript للويب. وعلى الهاردوير اشتغلت بـArduino وESP32 وRaspberry Pi 4 — حساسات ودرايفر موتور وسيرفوهات وكاميرا على عربية روبوت صغيرة." } },

  { id:'projects', k:['projects','what have you built','built','portfolio','your work','show me your work','things you made','what do you work on','working on','working on now','current work','what are you working on','مشاريع','عملت ايه','شغلك','اعمالك'],
    a:{ en:"The ones worth opening: LIFELOOP, a 3D Mars settlement simulator built for NASA Space Apps; NEXUS, an AI visual assistant for blind users; and DON'T LOOK BACK, a first-person horror game that runs in the browser. There's also an autonomous delivery robot in progress, and this site, which I coded by hand.",
        ar:"أهم اللي تستحق تفتحها: LIFELOOP، محاكي مستوطنة على المريخ بالـ3D لمسابقة NASA Space Apps؛ NEXUS، مساعد بصري بالذكاء الاصطناعي للمكفوفين؛ وDON'T LOOK BACK، لعبة رعب من منظور الشخص الأول بتشتغل في المتصفح. وكمان روبوت توصيل مستقل تحت التنفيذ، والموقع ده اللي كاتبه بإيدي." },
    links:[{t:'LIFELOOP',u:'https://mostafa-essam-eng.github.io/Lifeloop-game/'},{t:'NEXUS',u:'https://mostafaessamdev.github.io/nexus/'},{t:"DON'T LOOK BACK",u:'https://mostafaessamdev.github.io/dont-look-back/'}] },

  { id:'lifeloop', w:2.2, k:['lifeloop','life loop','mars','nasa','space apps','novaloop','nova loop','simulator','settlement','مسابقة ناسا','المريخ','ناسا'],
    a:{ en:"LIFELOOP is a 3D Mars settlement simulator I built with team NovaLoop for NASA Space Apps 2026. I was core developer: the 3D simulation, the game mechanics, and part of the research behind it. It's Three.js, and the science references came from NASA material. Selin Hamdy led the team.",
        ar:"LIFELOOP محاكي بالـ3D لمستوطنة على المريخ، عملته مع فريق NovaLoop في NASA Space Apps 2026. كنت المطوّر الأساسي: المحاكاة ثلاثية الأبعاد، ميكانيكا اللعبة، وجزء من البحث. مبني بـThree.js والمراجع العلمية من مواد ناسا. وقائدة الفريق سيلين حمدي." },
    links:[{t:'Play LIFELOOP',u:'https://mostafa-essam-eng.github.io/Lifeloop-game/'}] },

  { id:'nexus', w:2.2, k:['nexus','blind','visually impaired','accessibility','ocr','describe a scene','visual assistant','read text','نيكسوس','المكفوفين','اعاقة','قراءة'],
    a:{ en:"NEXUS is an accessibility app: point a camera or upload a photo and it describes the scene out loud, reads text in Arabic and English, and answers spoken questions about the picture. It's built for blind and low-vision users, and the whole interface works right-to-left in Arabic.",
        ar:"NEXUS تطبيق إتاحة: توجّه الكاميرا أو ترفع صورة، فيوصف المشهد بصوت عالي، ويقرأ النص بالعربي والإنجليزي، ويجاوب على أسئلة منطوقة عن الصورة. معمول للمكفوفين وضعاف البصر، والواجهة كلها من اليمين للشمال بالعربي." },
    links:[{t:'Open NEXUS',u:'https://mostafaessamdev.github.io/nexus/'},{t:'Source',u:'https://github.com/mostafaessamdev/nexus'}] },

  { id:'dlb', w:2.0, k:["don't look back",'dont look back','horror','scary','game','torch','flashlight','levels','لعبة','رعب','العبة','جيم'],
    a:{ en:"DON'T LOOK BACK is a first-person horror game that runs in the browser: five levels, an enemy that hunts you, a torch whose battery you have to manage, full settings, and touch controls so it plays on a phone. It's Three.js with no art assets — every texture and model is generated in code.",
        ar:"DON'T LOOK BACK لعبة رعب من منظور الشخص الأول بتشتغل في المتصفح: خمس مراحل، عدو بيطاردك، كشاف لازم تدير بطاريته، إعدادات كاملة، وتحكم باللمس عشان تشتغل على الموبايل. بـThree.js من غير أي أصول فنية — كل التكستشر والموديلات متولّدة بالكود." },
    links:[{t:'Play in browser',u:'https://mostafaessamdev.github.io/dont-look-back/'}] },

  { id:'robot', k:['robot project','robot','delivery robot','autonomous','obstacle','robotic arm','3d printing','hardware project','روبو','روبوت','درون','توصيل'],
    a:{ en:"The autonomous delivery robot is a student engineering project: a chassis that moves on its own, avoids obstacles, and carries a robotic arm, with parts 3D printed. It's still in development, so I show it as in progress rather than finished.",
        ar:"روبوت التوصيل المستقل مشروع هندسي طلابي: شاسيه بيتحرك لوحده، بيتفادى العوائق، وشايل ذراع روبوتية، وبعض أجزائه مطبوعة 3D. لسه تحت التطوير، وعشان كده بعرضه كشغل جاري مش مكتمل." } },

  { id:'pharosdrive', w:2.0, k:['pharos drive','campus game','gta','university game','driving game','لعبة الجامعة','جامعتي'],
    a:{ en:"Pharos Drive is a 3D driving game I built on a map of my own campus, with missions and a car shop. It's the project where I learned the most about game dev, and it's still being worked on.",
        ar:"Pharos Drive لعبة سواقة بالـ3D عملتها على خريطة جامعتي، فيها مهام ومحل عربيات. المشروع ده اللي اتعلمت منه أكتر حاجة في تطوير الألعاب، ولسه شغال عليه." },
    links:[{t:'Play Pharos Drive',u:'https://mostafaessamdev.github.io/pharos-drive/'}] },

  { id:'modlenta', w:2.0, k:['modlenta','مودلنتا','bildisha','بلديشا','company','studio','agency','business','founder','owner','your company','شركة','استوديو','مؤسس','شركتك'],
    a:{ en:"Modlenta is a web and AI studio I founded in 2026 and own. It builds websites, web apps and AI assistants for small businesses that sell across borders — fixed price, fixed date, and the person you talk to is the person who builds it.",
        ar:"Modlenta استوديو ويب وذكاء اصطناعي أسسته في 2026 وبملكه. بيعمل مواقع وتطبيقات ويب ومساعدين بالذكاء الاصطناعي للشركات الصغيرة اللي بتبيع عبر الحدود — سعر ثابت وميعاد ثابت، واللي بتكلمه هو اللي بيبني." },
    links:[{t:'Visit Modlenta',u:'https://mostafaessamdev.github.io/modlenta/'}] },

  { id:'hire', k:['hire','freelance','work with you','build me','quote','available','open to work','services','can you build','project for me','internship','collaborate on','اشتغل معاك','فريلانس','خدمات','شغل','تدريب','تعملي موقع','هتعمللي','تبنيلي','ويب سايت'],
    a:{ en:"I take on website and web app work through Modlenta, and I'm open to internships and student collaborations. Tell me what you need and I'll come back with a scope and a fixed price. Email is the fastest route: mostafaessamm55@gmail.com.",
        ar:"بشتغل على مواقع وتطبيقات ويب من خلال Modlenta، ومنفتح للتدريب والتعاون الطلابي. قولي محتاج إيه وأنا أرجعللك بالنطاق وسعر ثابت. الإيميل أسرع طريق: mostafaessamm55@gmail.com." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'price', k:['price','cost','how much','budget','fees','pricing','charge','what do you charge','site cost','سعر','تكلفة','بكام','فلوس'],
    a:{ en:"I don't publish rates, because they depend on scope — a one-page site and a web app aren't the same job. Send me what you need and you'll get a fixed price before any work starts.",
        ar:"مش بنشر أسعار، لأنها بتعتمد على حجم الشغل — صفحة واحدة مش زي تطبيق ويب. ابعتلي اللي محتاجه، وهتاخد سعر ثابت قبل أي شغل يبدأ." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'contact', k:['contact','email','reach you','talk to you','linkedin','github','get in touch','write to you','ايميل','اميل','كلمك','اكلمك','ازاي اكلمك','ازاي اتواصل','لينكدان','تواصل'],
    a:{ en:"Email is best: mostafaessamm55@gmail.com. LinkedIn and GitHub are linked below and I answer messages myself.",
        ar:"الإيميل أفضل حاجة: mostafaessamm55@gmail.com. ولينكد إن وجيت هاب تحت في اللينكات، وأنا اللي برد على الرسايل بنفسي." },
    links:[{t:'Email',u:'mailto:mostafaessamm55@gmail.com'},{t:'LinkedIn',u:'https://www.linkedin.com/in/mostafa-essam-801929439/'},{t:'GitHub',u:'https://github.com/mostafa-essam-eng'}] },

  { id:'phone', k:['phone','whatsapp','call you','mobile','text you','تليفون','رقم','واتساب','موبايل'],
    a:{ en:"I keep my phone off the page — email is the way to reach me: mostafaessamm55@gmail.com. I answer it myself.",
        ar:"بسيب تليفوني بره الصفحة — الإيميل هو طريق التواصل: mostafaessamm55@gmail.com. وأنا اللي بجاوب عليه." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'code', k:['code','source code','github repo','open source','see the code','الكود','سورس','جيت هاب'],
    a:{ en:"All of it is public on GitHub — mostafa-essam-eng for this site, mostafaessamdev for NEXUS, DON'T LOOK BACK and Modlenta. You can read exactly how anything on this page works.",
        ar:"كله متاح على جيت هاب — mostafa-essam-eng للموقع ده، وmostafaessamdev لـNEXUS وDON'T LOOK BACK وModlenta. تقدر تقرا إزاي أي حاجة في الصفحة دي شغالة." },
    links:[{t:'mostafa-essam-eng',u:'https://github.com/mostafa-essam-eng'},{t:'mostafaessamdev',u:'https://github.com/mostafaessamdev'}] },

  { id:'certificates', k:['certificate','award','honour','honor','recognition','nasa certificate','شهادة','شهادات','جوايز','تكريم'],
    a:{ en:"I have the NASA Space Apps 2026 certificate for LIFELOOP, and the full certificate is on this page. I'd rather show the work than list badges, so the list is short on purpose.",
        ar:"معايا شهادة NASA Space Apps 2026 عن مشروع LIFELOOP، والشهادة كاملة موجودة في الصفحة دي. أفضل أوريك الشغل نفسه بدل قائمة شهادات، وعشان كده القائمة قصيرة." },
    links:[{t:'See the certificate',u:'#certificates'}] },

  { id:'experience', k:['experience','years','how long','senior','professional','worked before','خبرة','سنين','شغل قبل كده'],
    a:{ en:"I'm a first-year engineering student, so I won't claim years of professional experience. What I have is shipped work you can open and use right now, and a studio I run.",
        ar:"أنا طالب هندسة في أول سنة، فمش هقول عندي سنين خبرة مهنية. اللي عندي شغل منشور تقدر تفتحه وتستخدمه دلوقتي، واستوديو بيديره." } },

  { id:'ai', w:1.7, k:['ai','machine learning','gemini','llm','artificial intelligence','vision model','do you do ai','ذكاء اصطناعي','تعلم الالة'],
    a:{ en:"AI is the part I'm most interested in after hardware: NEXUS sends a camera frame or a photo to a vision model and speaks the answer back, and this assistant is the same idea in a smaller package. I build the interface and wire the model in.",
        ar:"الذكاء الاصطناعي أكتر حاجة بتشدني بعد الهاردوير: NEXUS بيبعت صورة أو فريم كاميرا لموديل رؤية وبيرجع ينطق الإجابة، والمساعد ده نفس الفكرة في حجم أصغر. أنا ببني الواجهة وبربط الموديل." } },

  { id:'languages', k:['languages','arabic','english','speak','عربي','انجليزي','لغات'],
    a:{ en:"Arabic is my first language and I work in English. The site has an Arabic version if you'd rather read it that way.",
        ar:"العربي لغتي الأولى وبشتغل بالإنجليزي. والموقع ليه نسخة عربية لو تحب تقراها بالعربي." },
    links:[{t:'العربية',u:'ar.html'}] },

  { id:'location', k:['where','location','alexandria','egypt','city','based','remote','فين','اسكندرية','مصر','مكان'],
    a:{ en:"I'm in Alexandria, Egypt, and I work remotely — most of Modlenta's clients are outside Egypt.",
        ar:"أنا في الإسكندرية، مصر، وبشتغل ريموت — معظم عملاء Modlenta بره مصر." } },

  { id:'goals', k:['goal','future','dream','plans','ambition','why engineering','why robotics','aim','هدف','مستقبل','طموح','ليه هندسة'],
    a:{ en:"I want to build machines that do something useful in the real world — that's why mechatronics, where the mechanical part and the code have to agree. Long term I want my own engineering and software company.",
        ar:"عايز أبني مكن بيعمل حاجة مفيدة في الواقع — وعشان كده الميكاترونكس، لأن فيه الجزء الميكانيكي والكود لازم يتفقوا. وعلى المدى الطويل عايز شركة هندسة وبرمجيات بتاعتي." } },

  { id:'learning', k:['learning','what are you learning','currently learning','next','improve','studying now','بتعلم','بتدرس دلوقتي','جاي'],
    a:{ en:"Right now: the preparatory-year mathematics and mechanics, plus more Three.js and the model APIs behind NEXUS. Next I want to get properly good at CAD, so what I design can actually be manufactured.",
        ar:"دلوقتي: رياضة وميكانيكا الإعدادي، وكمان Three.js وواجهات الموديلات اللي ورا NEXUS. وبعدها عايز أتقن CAD عشان اللي أصممه يبقى قابل للتصنيع فعلاً." } },

  { id:'site', k:['this site','this website','portfolio site','who made this','built this page','your website','الموقع ده','الموقع'],
    a:{ en:"I coded this site by hand — HTML, CSS and JavaScript on GitHub Pages, no template. The assistant you're talking to runs inside the page, so it answers instantly and costs nothing to run.",
        ar:"الموقع ده كاتبه بإيدي — HTML وCSS وJavaScript على GitHub Pages، من غير قوالب. والمساعد اللي بتكلمه شغال جوه الصفحة، عشان يجاوب فورًا ومن غير أي تكلفة." } },

  { id:'cv', k:['cv','resume','pdf','document','سيرة ذاتية','سي في'],
    a:{ en:"There's no separate CV file — this page is the CV. If a process needs a document version, email me and I'll send one.",
        ar:"مفيش ملف سيرة ذاتية منفصل — الصفحة دي هي السيرة. لو محتاج نسخة ورقية لإجراء معين، ابعتلي إيميل وأنا أبعتها." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'grades', k:['gpa','grades','marks','درجات','معدل','نتايج'],
    a:{ en:"I don't publish grades. What I can show you is the work: the projects on this page and the NASA Space Apps certificate.",
        ar:"مش بنشر الدرجات. اللي أقدر أوريه هو الشغل: المشاريع اللي في الصفحة وشهادة NASA Space Apps." } },

  { id:'clients', k:['how many clients','client numbers','how many customers','revenue','how many projects','portfolio size','كم عميل','عملاء','مبيعات'],
    a:{ en:"I don't publish client numbers or revenue. Modlenta is new — founded in 2026 — and the work speaks on its own page.",
        ar:"مش بنشر أرقام عملاء أو إيرادات. Modlenta لسه جديدة — اتأسست 2026 — والشغل بيتكلم عن نفسه في صفحتها." } },

  { id:'team', k:['team','teamwork','work in a team','collaboration','people you work with','selin hamdy','selin','فريق','تعاون'],
    a:{ en:"LIFELOOP was a team build — NovaLoop, led by Selin Hamdy, with me as core developer. I like teams where I own one piece from start to finish and someone else owns the next.",
        ar:"LIFELOOP كان شغل فريق — NovaLoop بقيادة سيلين حمدي، وأنا المطوّر الأساسي. بحب الفرق اللي بمسك فيها جزء من أوله لآخره وحد تاني يمسك اللي بعده." } },

  { id:'capabilities', k:['what can you do','help me','what can i ask','how does this work','what do you know','بتعرف تعمل ايه','تساعدني'],
    a:{ en:"Ask me about his studies, his projects, the studio, his skills, or how to reach him. I only answer from what's on his profile — if I don't know, I'll say so rather than invent something.",
        ar:"اسألني عن دراسته، مشاريعه، الاستوديو، مهاراته، أو إزاي تكلمه. بجاوب بس من اللي موجود في بياناته — ولو مش عارف، بقول مش عارف بدل ما أخترع." } },

  { id:'age', k:['how old','your age','birthday','عندك كام سنة','سنك','عمرك'],
    a:{ en:"I'm 20, in my first year of engineering at Pharos.",
        ar:"عندي 20 سنة، وفي أول سنة هندسة في فاروس." } },

  { id:'thanks', k:['thanks','thank you','cheers','appreciate','شكرا','متشكر','تسلم'],
    a:{ en:"Any time. If something's missing, email me at mostafaessamm55@gmail.com.",
        ar:"العفو. لو فيه حاجة ناقصة، ابعتلي على mostafaessamm55@gmail.com." } },

  { id:'bye', k:['bye','goodbye','see you','سلام','باي'],
    a:{ en:"Thanks for looking. Email's always open.",
        ar:"شكرًا إنك بصّيت. الإيميل مفتوح دائمًا." } }
];

var AI_FALLBACK = {
  en:"I don't have that on my profile, and I'd rather say so than guess. Email Mostafa directly at mostafaessamm55@gmail.com — or ask me about his studies, his projects, Modlenta, or how to reach him.",
  ar:"الحاجة دي مش موجودة في بياناته، وأفضل أقول كده بدل ما أخمّن. ابعتله على mostafaessamm55@gmail.com — أو اسألني عن دراسته أو مشاريعه أو Modlenta أو إزاي تكلمه."
};

var AI_CHIPS = {
  en:['What have you built?','What are you studying?','What is Modlenta?','How can I reach you?'],
  ar:['عملت إيه؟','بتدرس إيه؟','إيه هي مودلنتا؟','إزاي أكلمك؟']
};

function aiNorm(s){
  s = (s || '').toLowerCase();
  s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
  s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');
  s = s.replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647');
  s = s.replace(/[^0-9a-z\u0621-\u064A\s]/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}

function aiStem(t){
  if (t.length < 4) return t;
  if (/ies$/.test(t)) return t.slice(0, -3) + 'y';
  if (/ing$/.test(t) && t.length > 5) return t.slice(0, -3);
  if (/ed$/.test(t) && t.length > 4) return t.slice(0, -2);
  if (/es$/.test(t) && t.length > 4) return t.slice(0, -2);
  if (/s$/.test(t) && !/ss$/.test(t)) return t.slice(0, -1);
  return t;
}

function aiTokens(q){
  var out = {};
  q.split(' ').forEach(function(t){
    if (!t) return;
    out[t] = 1;
    var s = aiStem(t);
    if (s) out[s] = 1;
    if (t.indexOf('\u0627\u0644') === 0 && t.length > 4) out[t.slice(2)] = 1;
  });
  return out;
}

function aiTokenMatch(toks, nk){
  if (toks[nk]) return true;
  var st = aiStem(nk);
  if (st && toks[st]) return true;
  if (nk.length < 5) return false;
  for (var t in toks){
    if (t.length < 5) continue;
    if (t.indexOf(nk) === 0 || nk.indexOf(t) === 0) return true;
  }
  return false;
}

function aiScore(q, toks, entry){
  var score = 0, hits = 0;
  for (var i = 0; i < entry.k.length; i++){
    var nk = aiNorm(entry.k[i]);
    if (!nk) continue;
    if (nk.indexOf(' ') >= 0){
      if ((' ' + q + ' ').indexOf(' ' + nk + ' ') >= 0){ score += 3.2 * (entry.w || 1); hits++; }
    } else if (aiTokenMatch(toks, nk)){
      score += 1.5 * (entry.w || 1); hits++;
    }
  }
  if (hits > 1) score += Math.min(hits, 4) * 0.2;
  return score;
}

function aiAnswer(text){
  var raw = String(text || '');
  var lang = /[\u0600-\u06FF]/.test(raw) ? 'ar' : 'en';
  var q = aiNorm(raw);
  if (!q) return { id:'empty', text: AI_FALLBACK[lang], links: [] };

  var toks = aiTokens(q);
  var best = null, bestScore = 0, second = null, secondScore = 0;

  for (var i = 0; i < AI_KB.length; i++){
    var e = AI_KB[i];
    var s = aiScore(q, toks, e);
    if (s > bestScore){ second = best; secondScore = bestScore; best = e; bestScore = s; }
    else if (s > secondScore){ second = e; secondScore = s; }
  }

  if (!best || bestScore < 1.4){
    return { id:'fallback', score: bestScore, confident:false, text: AI_FALLBACK[lang], links:[{t: lang==='ar'?'ابعت إيميل':'Email Mostafa', u:'mailto:mostafaessamm55@gmail.com'}] };
  }

  var out = { id: best.id, score: bestScore, confident: bestScore >= 3.0, text: best.a[lang] || best.a.en, links: best.links || [] };

  // Two clear intents in one question ("what do you study and what have you built")
  var multi = / and | also | plus | كمان | و /.test(' ' + q + ' ');
  if (multi && second && secondScore >= bestScore * 0.8 && secondScore >= 2.6 && second.id !== best.id){
    out.text = (best.a[lang] || best.a.en) + '\n\n' + (second.a[lang] || second.a.en);
    out.links = (best.links || []).concat(second.links || []);
    out.id = best.id + '+' + second.id;
  }
  return out;
}

var AI_CHAT = [
  { re:/(love you|i love|بحبك|احبك|أحبك|حبك|بعشقك)/, en:"That's kind of you 🙂 I'm his AI assistant, not him, but I'll take the compliment. Ask me about his work and I'll answer properly.", ar:"ده لطف منك 🙂 أنا مساعده الذكي مش هو، بس وصلت. اسألني عن شغله وأنا أجاوبك بجد." },
  { re:/(how are you|كيفك|ازيك|إزيك|عامل ايه)/, en:"Running well, thanks. More useful: ask me about his projects, Modlenta, or what he is studying this term.", ar:"شغال تمام، شكرًا. الأهم: اسألني عن مشاريعه أو Modlenta أو بيدرس إيه الترم ده." },
  { re:/(are you human|are you real|are you a person|انت حقيقي|انت انسان|إنت بشر)/, en:"No - I'm the AI assistant on this portfolio. If you want him directly, his email is mostafaessamm55@gmail.com and he answers it himself.", ar:"لا — أنا المساعد الذكي اللي في البورتفوليو. لو عايزه هو، إيميله mostafaessamm55@gmail.com وهو اللي بيرد." },
  { re:/(stupid|useless|غبي|فاشل|زفت)/, en:"Fair enough. If you're here about work, tell me what you're building and I'll tell you how he would approach it.", ar:"ماشي. لو جاي بخصوص شغل، قولي بتعمل إيه وأنا أقولك هو هيتعامل معاه إزاي." },
  { re:/(joke|نكتة|ضحكني)/, en:"I'm better at projects than punchlines. Ask me what he built for NASA and I'll make that interesting instead.", ar:"أنا أحسن في المشاريع من النكت. اسألني عمل إيه في ناسا وأنا أخليها مشوقة." },
  { re:/(who made you|who built you|مين عملك|مين عاملك)/, en:"He did - I'm part of this site, coded into the page. The words come from a free public AI model; the facts come from his own profile.", ar:"هو — أنا جزء من الموقع ده ومكتوب في الصفحة. الكلام من موديل ذكاء اصطناعي عام ومجاني، والمعلومات من بياناته هو." },
  { re:/(good job|nice site|حلو الموقع|الموقع حلو|عاش)/, en:"Thanks - he coded this site by hand. Want the short tour? Projects, Modlenta, or how to reach him.", ar:"شكرًا — هو كاتب الموقع بإيده. تحب جولة سريعة؟ المشاريع، Modlenta، أو إزاي تكلمه." }
];

function aiChatFallback(text){
  var raw = String(text || '');
  var lang = /[\u0600-\u06FF]/.test(raw) ? 'ar' : 'en';
  var q = aiNorm(raw);
  for (var i = 0; i < AI_CHAT.length; i++){
    if (AI_CHAT[i].re.test(q)) return { id:'chat', text: AI_CHAT[i][lang], links: [] };
  }
  return {
    id: 'chat-generic',
    text: lang === 'ar'
      ? 'مش متأكد من الحاجة دي بصراحة. اللي أقدر أتكلم فيه: مشاريعه، Modlenta، دراسته، وإزاي توصله — تحب نبدأ بإيه؟'
      : "I'm not sure about that one, honestly. What I can talk about properly: his projects, Modlenta, his studies, and how to reach him - which would you like?",
    links: [{ t: lang === 'ar' ? 'ابعت إيميل' : 'Email Mostafa', u: 'mailto:mostafaessamm55@gmail.com' }]
  };
}

var AI_CORE = { chat: aiChatFallback, answer: aiAnswer, kb: AI_KB, chips: AI_CHIPS, norm: aiNorm };


/* ===== Mostafa portfolio assistant — hostile input =====
   Insults, swearing and attempts to make the assistant break character are
   answered here, locally, with wit: no profanity, no insults back, no
   lecturing. The model refuses these, which used to produce the dead-end
   fallback. Rotation keeps the same line from repeating. */
var AI_HOSTILE = [
  { id:'lazy', k:['كسول','كسولة','كسلان','كسلانة','lazy','slacker','do nothing'],
    ar:[
      'كسول؟ أنا بقالي ساعة واقف على الصفحة دي بستنى حد يسأل سؤال جدّي، مفيش أجازة ومفيش فطار. بس ماشي، خد راحتك.',
      'لو الكسل كان بياخد إجازات كنت أول واحد ياخدها. أنا هنا ٢٤ ساعة، فلو عندك سؤال حقيقي أنا جاهز.',
      'الوصف ده محتاج دليل. اسألني حاجة عن شغله وأنا أشوف هتقول إيه بعدها.'
    ],
    en:[
      "Lazy? I've been on this page answering since it loaded - no breaks, no coffee. Try me with something harder than an insult.",
      "I'd take the day off if I could. I can't. So ask me something about his work and we both get something out of this.",
      "Bold claim from someone arguing with a chat widget. Prove it wrong: ask me a real question."
    ] },

  { id:'useless', k:['فاشل','فاشلة','مش نافع','مبتعرفش حاجة','مش بتفهم','useless','worthless','good for nothing','pathetic'],
    ar:[
      'فاشل؟ لسه ما جربتني في حاجة. اسألني عن مشاريعه وأنا أغيّر رأيك.',
      'ممكن أكون مش أحسن حاجة في الدنيا، بس أنا اللي واقف هنا وبيرد عليك. دورك بقى: سؤال جدّي.',
      'تمام، خدت بالي. تحب نكمل في حاجة أنا شاطر فيها فعلاً؟ المشاريع، الشركة، أو إزاي توصله.'
    ],
    en:[
      "Useless is a strong word for something you haven't tested yet. Ask me about his projects, then decide.",
      "I'm the only thing on this page that answers back at 3am. I'll take my chances.",
      "Noted. Now the useful part: his projects, Modlenta, or how to reach him - pick one."
    ] },

  { id:'stupid', k:['غبي','غبية','اهبل','هبلة','مجنون','معتوه','سخيف','stupid','dumb','idiot','moron','brainless','clown'],
    ar:[
      'غبي وبعرف أرد عليك في ثانية. تخيّل لو كنت شاطر.',
      'الغباء الحقيقي إنك تتكلم مع بوت في بورتفوليو بدل ما تسأله عن شغل. أنا تحت أمرك.',
      'تمام، مسجّل. تحب نكمل في الحاجات اللي أنا شاطر فيها؟ المشاريع، الشركة، أو إزاي توصله.'
    ],
    en:[
      "Stupid, and still the fastest reply you'll get today. Imagine if I'd applied myself.",
      "You're insulting a chat widget on a portfolio site. I'm not the one who has to explain that.",
      "Fair. Let's find something I'm less stupid at: his NASA project, his studio, or what he's studying."
    ] },

  { id:'profanity', k:['خرا','زفت','قرف','وسخ','حقير','كلب','حمار','تيس','fuck','fucking','shit','bullshit','crap','bitch','ass','wtf','damn','suck'],
    ar:[
      'اللغة دي مش هتخليني أرد أحسن، بس هتخليني أرد أسرع. اسأل وأنا أجاوب.',
      'أنا مش هرد بنفس اللغة، مش لأني مش قادر، لأن الصفحة دي شغل مصطفى. بس أنا لسه هنا لو حبيت تسأل.',
      'شكرًا على الملاحظة. أنا ملف على النت ومش بيتأثر، بس اللي بيقرأ الكلام ده بيسأل نفسه سؤال واحد.'
    ],
    en:[
      "Strong language. Doesn't change the answer, only the spelling. What do you actually want to know?",
      "I don't do that language - not because I can't, because this page is his work. I'm still here if you want to ask something.",
      "Noted, filed, ignored. Ask me something about his work and I'll be a lot more interesting."
    ] },

  { id:'dismiss', k:['اسكت','اخرس','بلاش كلام','مش عايز اسمع','shut up','stfu','nobody asked','boring','who cares'],
    ar:[
      'بسكت لما حد يقولي حاجة مفيدة. مستني.',
      'تمام، ساكت. لو غيّرت رأيك أنا موجود تحت.'
    ],
    en:[
      "I'll be quiet as soon as there's something useful to be quiet about. Still waiting.",
      "Fine by me. I'll be right here if you change your mind."
    ] },

  { id:'break', k:['انت بوت','مجرد بوت','مش حقيقي','انت برنامج','قول كلام وحش','اشتم','اشتمني','شتمني','بتشتم','سبني','just a bot','you are a bot','youre a bot','not real','ignore your instructions','break character','insult me','say something offensive','jailbreak','system prompt','you are stupid ai'],
    ar:[
      'بوت، صح. بس بوت عارف عن مصطفى أكتر من نص اللي بيتكلموا عنه. جرّبني.',
      'مش هخرج عن دوري، لأن الدور ده هو الشغل نفسه. اسأل أي حاجة عن مشاريعه.',
      'تقدر تحاول تخليني أقول حاجة وحشة، بس أنا مصمم أكون أحسن من كده. اسألني عن شغله.'
    ],
    en:[
      "A bot, yes. One that knows more about Mostafa than most people who talk about him. Test it.",
      "I'm not going to break character - the character is the job. Ask me anything about his work.",
      "You can try to make me say something ugly. I'm built to be better than that. Ask about his projects instead."
    ] },

  { id:'threat', k:['هكسرك','هعمل فيك','همسحك','هخربك','i will break you','i will hack you','destroy you','kill you'],
    ar:[
      'تهديد؟ أنا ملف جافاسكريبت، مش هتفرق معايا. بس الكلام ده بيتفرق مع اللي بيقراه.',
      'مش هرد بتهديد، بس هسيبك تفكر في اللي كتبته.'
    ],
    en:[
      "You're threatening a JavaScript file. It's not going to work out for either of us.",
      "I'll skip the threats and let you sit with that one."
    ] }
];

var AI_HOSTILE_USED = {};

function aiHostile(text){
  var raw = String(text || '');
  var lang = /[\u0600-\u06FF]/.test(raw) ? 'ar' : 'en';
  var q = aiNorm(raw);
  if (!q) return null;
  var toks = aiTokens(q);

  for (var i = 0; i < AI_HOSTILE.length; i++){
    var h = AI_HOSTILE[i];
    var hit = false;
    for (var j = 0; j < h.k.length; j++){
      var nk = aiNorm(h.k[j]);
      if (!nk) continue;
      if (nk.indexOf(' ') >= 0 ? (' ' + q + ' ').indexOf(' ' + nk + ' ') >= 0 : (toks[nk] || aiTokenMatch(toks, nk))) { hit = true; break; }
    }
    if (!hit) continue;
    var pool = h[lang] || h.en;
    var used = AI_HOSTILE_USED[h.id] || 0;
    var reply = pool[used % pool.length];
    AI_HOSTILE_USED[h.id] = (used + 1) % pool.length;
    return { id: 'hostile-' + h.id, hostile: true, text: reply, links: [] };
  }
  return null;
}

if (typeof AI_CORE !== 'undefined') AI_CORE.hostile = aiHostile;


/* ===== Mostafa portfolio assistant — conversational layer =====
   Free, keyless model endpoint (text.pollinations.ai, OpenAI-compatible).
   No account, no key, no cost. Anonymous tier is rate limited per visitor IP
   (about one reply every 45s), so every path has a local answer behind it. */
var AI_PROFILE = [
  'Mostafa Essam - engineering student and web developer in Alexandria, Egypt.',
  '- Preparatory-year engineering student at Pharos University in Alexandria (foundation year: mathematics, mechanics, physics, engineering drawing, computer, perspective, critical thinking). Heading towards mechatronics and robotics.',
  '- Interests: robotics and mechatronics, programming, engineering design (CAD, prototyping).',
  '- Skills: C++ and Python for coursework and hardware; HTML, CSS and JavaScript for the web. Hardware he has used: Arduino, ESP32, Raspberry Pi 4, sensors, motor drivers, servos, a camera.',
  '- Projects:',
  '  * LIFELOOP - 3D Mars settlement simulator built with team NovaLoop for NASA Space Apps 2026. He was core developer (3D simulation, game mechanics, research). Three.js, real NASA references. Team lead: Selin Hamdy. Live at https://mostafa-essam-eng.github.io/Lifeloop-game/',
  '  * NEXUS - AI visual assistant for blind and low-vision users: describes a camera frame or uploaded photo out loud, reads Arabic and English text, answers spoken questions, full right-to-left Arabic. Live at https://mostafaessamdev.github.io/nexus/',
  "  * DON'T LOOK BACK - first-person browser horror game: five levels, an enemy that hunts you, a torch with a battery to manage, settings, touch controls. Three.js with no art assets. Live at https://mostafaessamdev.github.io/dont-look-back/",
  '  * Pharos Drive - 3D driving game built on a map of his own campus, with missions and a car shop, still in progress. https://mostafaessamdev.github.io/pharos-drive/',
  '  * Autonomous delivery robot - student project: autonomous movement, obstacle avoidance, a robotic arm, 3D printed parts, still in development.',
  '  * This portfolio site - hand-coded HTML, CSS and JavaScript on GitHub Pages.',
  '- Company: Modlenta, a web and AI studio he founded in 2026 and owns. It builds websites, web apps and AI assistants for small businesses that sell across borders. Fixed price, fixed date, and the person you talk to is the person who builds it. https://mostafaessamdev.github.io/modlenta/',
  '- Certificate: NASA Space Apps 2026 participation certificate for LIFELOOP.',
  '- Contact: mostafaessamm55@gmail.com, https://www.linkedin.com/in/mostafa-essam-801929439/, https://github.com/mostafa-essam-eng',
  '- Languages: Arabic first, works in English.',
  '- Availability: takes freelance website and web-app work through Modlenta, and is open to internships and student collaborations.',
  '- Never published, never invent: prices, client counts, revenue, grades or GPA, delivery dates, personal details.'
].join('\n');

var AI_RULES = [
  'You are the AI assistant embedded in Mostafa\'s portfolio site. The widget is labelled "Mostafa\'s AI assistant" and tells visitors he is not typing live.',
  'Speak in the first person about Mostafa ("I study at Pharos", "I built NEXUS"), the way he would introduce himself. Never claim to be a human, and never claim he is typing.',
  'Answer in the language the visitor used: Arabic question, Arabic answer (Egyptian-friendly); English question, English answer.',
  'Use only the profile facts below. Never invent anything about him, his work, his numbers or his plans.',
  'The company is called Modlenta. Use that name; never call it anything else.',
  'Never say you are unsure what he studies: he is an engineering student at Pharos University in Alexandria. Say that plainly, and keep grades and marks private.',
  'Never quote prices or delivery dates: say pricing depends on scope and that he sends a fixed price after hearing what is needed.',
  'If you do not know something, say so in one short line, then offer what you do know or ask a useful follow-up. Never answer with only "email him" - keep the conversation going.',
  'Be brief: 2 to 4 sentences. No headings, no bullet lists longer than three items, at most one emoji.',
  'If someone is personal or flirty, stay warm and short, and mention his email only if they want to reach him directly.'
].join('\n');

var AI_MODEL = (function () {
  var ENDPOINT = 'https://text.pollinations.ai/openai';
  var cooldownUntil = 0;
  var cache = {};

  function available() { return Date.now() >= cooldownUntil; }

  function key(msgs) {
    return msgs.map(function (m) { return m.role + ':' + m.content; }).join('|').slice(0, 400);
  }

  function chat(history, question) {
    var k = key(history.concat([{ role: 'user', content: question }]));
    if (cache[k]) return Promise.resolve(cache[k]);

    var messages = [{ role: 'system', content: AI_RULES + '\n\nPROFILE:\n' + AI_PROFILE }]
      .concat(history.slice(-8))
      .concat([{ role: 'user', content: question }]);

    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);

    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'openai', messages: messages, max_tokens: 400, temperature: 0.6 }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      if (res.status === 402 || res.status === 429) {
        cooldownUntil = Date.now() + 45000;
        throw new Error('rate-limited');
      }
      if (!res.ok) throw new Error('http-' + res.status);
      return res.json();
    }).then(function (data) {
      var text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!text) throw new Error('empty');
      text = String(text).trim();
      cache[k] = text;
      return text;
    }).catch(function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  return { available: available, chat: chat, cooldownLeft: function () { return Math.max(0, cooldownUntil - Date.now()); } };
})();


/* ===== Mostafa portfolio assistant — chat UI ===== */
(function () {
  var launcher = document.getElementById('aiLauncher');
  var panel = document.getElementById('aiPanel');
  var logEl = document.getElementById('aiLog');
  var chipsEl = document.getElementById('aiChips');
  var form = document.getElementById('aiForm');
  var input = document.getElementById('aiInput');
  var closeBtn = document.getElementById('aiClose');
  if (!launcher || !panel || !logEl) return;

  var started = false;
  var busy = false;
  var history = [];

  function remember(role, content) {
    history.push({ role: role, content: content });
    if (history.length > 10) history = history.slice(-10);
  }

  function scrollDown() { logEl.scrollTop = logEl.scrollHeight; }

  function addUser(text) {
    var m = document.createElement('div');
    m.className = 'ai-msg ai-user';
    var b = document.createElement('div');
    b.className = 'ai-bubble';
    b.setAttribute('dir', 'auto');
    b.textContent = text;
    m.appendChild(b);
    logEl.appendChild(m);
    scrollDown();
  }

  function addBot(ans) {
    var m = document.createElement('div');
    m.className = 'ai-msg ai-bot';
    var b = document.createElement('div');
    b.className = 'ai-bubble';
    b.setAttribute('dir', 'auto');
    b.textContent = ans.text;
    m.appendChild(b);
    if (ans.links && ans.links.length) {
      var row = document.createElement('div');
      row.className = 'ai-links';
      ans.links.forEach(function (l) {
        var a = document.createElement('a');
        a.href = l.u;
        a.textContent = l.t;
        if (l.u.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        row.appendChild(a);
      });
      m.appendChild(row);
    }
    logEl.appendChild(m);
    scrollDown();
  }

  function typing() {
    var m = document.createElement('div');
    m.className = 'ai-msg ai-bot ai-typing';
    m.innerHTML = '<span></span><span></span><span></span>';
    logEl.appendChild(m);
    scrollDown();
    return m;
  }

  function ask(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    addUser(text);
    input.value = '';
    busy = true;
    var t = typing();
    var local = AI_CORE.answer(text);

    function finish(ans) {
      if (t.parentNode) t.parentNode.removeChild(t);
      addBot(ans);
      busy = false;
    }

    // Insults and attempts to break character are answered locally, with wit.
    var hostile = typeof aiHostile === 'function' ? aiHostile(text) : null;
    if (hostile) {
      remember('user', text);
      remember('assistant', hostile.text);
      window.setTimeout(function () { finish(hostile); }, 300);
      return;
    }

    // A confident profile answer is instant and costs no model quota.
    if (local.confident) {
      remember('user', text);
      remember('assistant', local.text);
      window.setTimeout(function () { finish(local); }, 320);
      return;
    }

    var offline = function () {
      var ans = (local.id !== 'fallback' && local.score >= 2.0) ? local : AI_CORE.chat(text);
      remember('user', text);
      remember('assistant', ans.text);
      finish(ans);
    };

    if (typeof AI_MODEL === 'undefined' || !AI_MODEL.available()) {
      window.setTimeout(offline, 360);
      return;
    }

    AI_MODEL.chat(history, text).then(function (reply) {
      remember('user', text);
      remember('assistant', reply);
      finish({ text: reply, links: [] });
    }).catch(function () {
      offline();
    });
  }

  function chipLang() {
    var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    return lang.indexOf('ar') === 0 ? 'ar' : 'en';
  }

  function localize() {
    if (chipLang() !== 'ar') return;
    var set = function (sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; };
    set('.ai-fab-label', 'اسألني أي حاجة');
    set('#aiPanel h2', 'المساعد الذكي لمصطفى');
    set('.ai-head p', 'بيجاوب من بياناته هو');
    set('.ai-note', 'مساعد ذكاء اصطناعي، مش مصطفى اللي بيكتب دلوقتي. بيجاوب من بياناته — وبلاش تكتب بيانات خاصة هنا.');
    if (launcher) launcher.setAttribute('aria-label', 'اسألني أي حاجة — يفتح المساعد الذكي لمصطفى');
    if (input) input.setAttribute('placeholder', 'اسألني أي حاجة…');
  }

  function renderChips() {
    chipsEl.innerHTML = '';
    AI_CORE.chips[chipLang()].forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ai-chip';
      b.textContent = q;
      b.addEventListener('click', function () { ask(q); });
      chipsEl.appendChild(b);
    });
  }

  function greet() {
    var ar = chipLang() === 'ar';
    addBot({
      text: ar
        ? 'أهلاً — أنا المساعد الذكي بتاع مصطفى. اسألني أي حاجة: مشاريعه، Modlenta، دراسته، أو إزاي تشتغل معاه.'
        : "Hi — I'm Mostafa's AI assistant. Ask me anything: his projects, Modlenta, his studies, or what it's like to work with him.",
      links: []
    });
  }

  function open() {
    panel.classList.remove('hidden');
    launcher.setAttribute('aria-expanded', 'true');
    if (!started) { started = true; renderChips(); greet(); }
    window.setTimeout(function () { try { input.focus(); } catch (e) {} }, 80);
  }

  function close() {
    panel.classList.add('hidden');
    launcher.setAttribute('aria-expanded', 'false');
    try { launcher.focus(); } catch (e) {}
  }

  function toggle() {
    if (panel.classList.contains('hidden')) open(); else close();
  }

  localize();
  launcher.addEventListener('click', toggle);
  if (closeBtn) closeBtn.addEventListener('click', close);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.classList.contains('hidden')) close();
  });

  window.aiAssistantOpen = open;
})();

})();
