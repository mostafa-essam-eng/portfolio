/* Mostafa Essam portfolio — "Ask me anything" assistant.
   Self-contained: injects its own styles and markup, answers only from the
   profile facts below, in the first person, and never invents an answer.
   No network calls, no keys, no external service. */
(function () {
  'use strict';

  /* ---------- styles ---------- */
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
  var st = document.createElement('style');
  st.id = 'ai-assistant-styles';
  st.textContent = AI_CSS;
  document.head.appendChild(st);

  /* ---------- markup: replaces the old canned "Portfolio Guide" bubble ---------- */
  var oldFab = document.getElementById('guideButton');
  if (oldFab) {
    var oldWrap = oldFab.closest('div.fixed');
    if (oldWrap) oldWrap.remove(); else oldFab.remove();
  }

  var mount = document.createElement('div');
  mount.innerHTML = `  <!-- Ask me anything: assistant that answers from Mostafa's profile, in-page, no external service -->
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
      <p class="ai-note">An AI assistant, not Mostafa typing live. It answers only from his profile — for anything else, email him.</p>
    </section>

    <button id="aiLauncher" class="ai-fab" aria-expanded="false" aria-controls="aiPanel" aria-label="Ask me anything — opens Mostafa's AI assistant">
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.7 4.7 1.9-4.7 1.9L12 16.2l-1.9-4.7L5.4 9.6l4.7-1.9z"/><path d="M18.6 15.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>
      <span class="ai-fab-label">Ask me anything</span>
    </button>
  </div>
`;
  var shell = mount.firstElementChild;
  document.body.appendChild(shell);

  /* ---------- knowledge core ---------- */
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
    a:{ en:"I'm Mostafa Essam — a preparatory engineering student at Pharos University in Alexandria, Egypt. I work on robotics, mechatronics and software, and I build websites and web apps for small businesses through my studio, Bildisha.",
        ar:"أنا مصطفى عصام، طالب هندسة إعدادي في جامعة فاروس بالإسكندرية. بشتغل على الروبوتات والميكاترونكس والبرمجيات، وبعمل مواقع وتطبيقات ويب للشركات الصغيرة من خلال استوديو Bildisha." } },

  { id:'education', k:['study','studying','student','university','college','school','pharos','faculty','major','degree','education','what are you studying','بدرس','جامعه','جامعة','فاروس','كلية','تعليم'],
    a:{ en:"I'm in the preparatory year of engineering at Pharos University in Alexandria. That year is the foundation — mathematics, mechanics, physics, drawing and computer — before I specialise. I'm heading towards mechatronics and robotics.",
        ar:"أنا في السنة الإعدادية في كلية الهندسة بجامعة فاروس بالإسكندرية. السنة دي أساسية — رياضة، ميكانيكا، فيزياء، رسم، وكومبيوتر — قبل ما أتخصص. ومتجه ناحية الميكاترونكس والروبوتات." },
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

  { id:'lifeloop', k:['lifeloop','life loop','mars','nasa','space apps','novaloop','nova loop','simulator','settlement','مسابقة ناسا','المريخ','ناسا'],
    a:{ en:"LIFELOOP is a 3D Mars settlement simulator I built with team NovaLoop for NASA Space Apps 2026. I was core developer: the 3D simulation, the game mechanics, and part of the research behind it. It's Three.js, and the science references came from NASA material. Selin Hamdy led the team.",
        ar:"LIFELOOP محاكي بالـ3D لمستوطنة على المريخ، عملته مع فريق NovaLoop في NASA Space Apps 2026. كنت المطوّر الأساسي: المحاكاة ثلاثية الأبعاد، ميكانيكا اللعبة، وجزء من البحث. مبني بـThree.js والمراجع العلمية من مواد ناسا. وقائدة الفريق سيلين حمدي." },
    links:[{t:'Play LIFELOOP',u:'https://mostafa-essam-eng.github.io/Lifeloop-game/'}] },

  { id:'nexus', k:['nexus','blind','visually impaired','accessibility','ocr','describe a scene','visual assistant','read text','نيكسوس','المكفوفين','اعاقة','قراءة'],
    a:{ en:"NEXUS is an accessibility app: point a camera or upload a photo and it describes the scene out loud, reads text in Arabic and English, and answers spoken questions about the picture. It's built for blind and low-vision users, and the whole interface works right-to-left in Arabic.",
        ar:"NEXUS تطبيق إتاحة: توجّه الكاميرا أو ترفع صورة، فيوصف المشهد بصوت عالي، ويقرأ النص بالعربي والإنجليزي، ويجاوب على أسئلة منطوقة عن الصورة. معمول للمكفوفين وضعاف البصر، والواجهة كلها من اليمين للشمال بالعربي." },
    links:[{t:'Open NEXUS',u:'https://mostafaessamdev.github.io/nexus/'},{t:'Source',u:'https://github.com/mostafaessamdev/nexus'}] },

  { id:'dlb', k:["don't look back",'dont look back','horror','scary','game','torch','flashlight','levels','لعبة','رعب','العبة','جيم'],
    a:{ en:"DON'T LOOK BACK is a first-person horror game that runs in the browser: five levels, an enemy that hunts you, a torch whose battery you have to manage, full settings, and touch controls so it plays on a phone. It's Three.js with no art assets — every texture and model is generated in code.",
        ar:"DON'T LOOK BACK لعبة رعب من منظور الشخص الأول بتشتغل في المتصفح: خمس مراحل، عدو بيطاردك، كشاف لازم تدير بطاريته، إعدادات كاملة، وتحكم باللمس عشان تشتغل على الموبايل. بـThree.js من غير أي أصول فنية — كل التكستشر والموديلات متولّدة بالكود." },
    links:[{t:'Play in browser',u:'https://mostafaessamdev.github.io/dont-look-back/'}] },

  { id:'robot', k:['robot project','robot','delivery robot','autonomous','obstacle','robotic arm','3d printing','hardware project','روبو','روبوت','درون','توصيل'],
    a:{ en:"The autonomous delivery robot is a student engineering project: a chassis that moves on its own, avoids obstacles, and carries a robotic arm, with parts 3D printed. It's still in development, so I show it as in progress rather than finished.",
        ar:"روبوت التوصيل المستقل مشروع هندسي طلابي: شاسيه بيتحرك لوحده، بيتفادى العوائق، وشايل ذراع روبوتية، وبعض أجزائه مطبوعة 3D. لسه تحت التطوير، وعشان كده بعرضه كشغل جاري مش مكتمل." } },

  { id:'pharosdrive', k:['pharos drive','campus game','gta','university game','driving game','لعبة الجامعة','جامعتي'],
    a:{ en:"Pharos Drive is a 3D driving game I built on a map of my own campus, with missions and a car shop. It's the project where I learned the most about game dev, and it's still being worked on.",
        ar:"Pharos Drive لعبة سواقة بالـ3D عملتها على خريطة جامعتي، فيها مهام ومحل عربيات. المشروع ده اللي اتعلمت منه أكتر حاجة في تطوير الألعاب، ولسه شغال عليه." },
    links:[{t:'Play Pharos Drive',u:'https://mostafaessamdev.github.io/pharos-drive/'}] },

  { id:'bildisha', k:['bildisha','company','studio','agency','business','founder','owner','your company','شركة','استوديو','مؤسس','شركتك'],
    a:{ en:"Bildisha is a web and AI studio I founded in 2026 and own. It builds websites, web apps and AI assistants for small businesses that sell across borders — fixed price, fixed date, and the person you talk to is the person who builds it.",
        ar:"Bildisha استوديو ويب وذكاء اصطناعي أسسته في 2026 وبملكه. بيعمل مواقع وتطبيقات ويب ومساعدين بالذكاء الاصطناعي للشركات الصغيرة اللي بتبيع عبر الحدود — سعر ثابت وميعاد ثابت، واللي بتكلمه هو اللي بيبني." },
    links:[{t:'Visit Bildisha',u:'https://mostafaessamdev.github.io/bildisha/'}] },

  { id:'hire', k:['hire','freelance','work with you','build me','quote','available','open to work','services','can you build','project for me','internship','collaborate on','اشتغل معاك','فريلانس','خدمات','شغل','تدريب','تعملي موقع','هتعمللي','تبنيلي','ويب سايت'],
    a:{ en:"I take on website and web app work through Bildisha, and I'm open to internships and student collaborations. Tell me what you need and I'll come back with a scope and a fixed price. Email is the fastest route: mostafaessamm55@gmail.com.",
        ar:"بشتغل على مواقع وتطبيقات ويب من خلال Bildisha، ومنفتح للتدريب والتعاون الطلابي. قولي محتاج إيه وأنا أرجعللك بالنطاق وسعر ثابت. الإيميل أسرع طريق: mostafaessamm55@gmail.com." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'price', k:['price','cost','rate','how much','budget','fees','pricing','charge','what do you charge','site cost','سعر','تكلفة','بكام','فلوس'],
    a:{ en:"I don't publish rates, because they depend on scope — a one-page site and a web app aren't the same job. Send me what you need and you'll get a fixed price before any work starts.",
        ar:"مش بنشر أسعار، لأنها بتعتمد على حجم الشغل — صفحة واحدة مش زي تطبيق ويب. ابعتلي اللي محتاجه، وهتاخد سعر ثابت قبل أي شغل يبدأ." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'contact', k:['contact','email','reach you','talk to you','linkedin','github','get in touch','write to you','ايميل','اميل','كلمك','اكلمك','ازاي اكلمك','ازاي اتواصل','لينكدان','تواصل'],
    a:{ en:"Email is best: mostafaessamm55@gmail.com. LinkedIn and GitHub are linked below and I answer messages myself.",
        ar:"الإيميل أفضل حاجة: mostafaessamm55@gmail.com. ولينكد إن وجيت هاب تحت في اللينكات، وأنا اللي برد على الرسايل بنفسي." },
    links:[{t:'Email',u:'mailto:mostafaessamm55@gmail.com'},{t:'LinkedIn',u:'https://www.linkedin.com/in/mostafa-essam-801929439/'},{t:'GitHub',u:'https://github.com/mostafa-essam-eng'}] },

  { id:'phone', k:['phone','number','whatsapp','call you','mobile','text you','تليفون','رقم','واتساب','موبايل'],
    a:{ en:"I keep my phone off the page — email is the way to reach me: mostafaessamm55@gmail.com. I answer it myself.",
        ar:"بسيب تليفوني بره الصفحة — الإيميل هو طريق التواصل: mostafaessamm55@gmail.com. وأنا اللي بجاوب عليه." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'code', k:['code','source code','github repo','open source','see the code','الكود','سورس','جيت هاب'],
    a:{ en:"All of it is public on GitHub — mostafa-essam-eng for this site, mostafaessamdev for NEXUS, DON'T LOOK BACK and Bildisha. You can read exactly how anything on this page works.",
        ar:"كله متاح على جيت هاب — mostafa-essam-eng للموقع ده، وmostafaessamdev لـNEXUS وDON'T LOOK BACK وBildisha. تقدر تقرا إزاي أي حاجة في الصفحة دي شغالة." },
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

  { id:'location', k:['where','location','alexandria','egypt','city','based','remote','live','فين','اسكندرية','مصر','مكان'],
    a:{ en:"I'm in Alexandria, Egypt, and I work remotely — most of Bildisha's clients are outside Egypt.",
        ar:"أنا في الإسكندرية، مصر، وبشتغل ريموت — معظم عملاء Bildisha بره مصر." } },

  { id:'goals', k:['goal','future','dream','plans','ambition','why engineering','why robotics','aim','هدف','مستقبل','طموح','ليه هندسة'],
    a:{ en:"I want to build machines that do something useful in the real world — that's why mechatronics, where the mechanical part and the code have to agree. Long term I want my own engineering and software company.",
        ar:"عايز أبني مكن بيعمل حاجة مفيدة في الواقع — وعشان كده الميكاترونكس، لأن فيه الجزء الميكانيكي والكود لازم يتفقوا. وعلى المدى الطويل عايز شركة هندسة وبرمجيات بتاعتي." } },

  { id:'learning', k:['learning','what are you learning','currently learning','next','improve','studying now','بتعلم','بتدرس دلوقتي','جاي'],
    a:{ en:"Right now: the preparatory-year mathematics and mechanics, plus more Three.js and the model APIs behind NEXUS. Next I want to get properly good at CAD, so what I design can actually be manufactured.",
        ar:"دلوقتي: رياضة وميكانيكا الإعدادي، وكمان Three.js وواجهات الموديلات اللي ورا NEXUS. وبعدها عايز أتقن CAD عشان اللي أصممه يبقى قابل للتصنيع فعلاً." } },

  { id:'site', k:['this site','this website','portfolio site','who made this','built this page','your website','الموقع ده','الموقع'],
    a:{ en:"I coded this site by hand — HTML, CSS and JavaScript on GitHub Pages, no template. The assistant you're talking to runs inside the page, so it answers instantly and costs nothing to run.",
        ar:"الموقع ده كاتبه بإيدي — HTML وCSS وJavaScript على GitHub Pages، من غير قوالب. والمساعد اللي بتكلمه شغال جوه الصفحة، عشان يجاوب فورًا ومن غير أي تكلفة." } },

  { id:'cv', k:['cv','resume','download','pdf','document','سيرة ذاتية','سي في'],
    a:{ en:"There's no separate CV file — this page is the CV. If a process needs a document version, email me and I'll send one.",
        ar:"مفيش ملف سيرة ذاتية منفصل — الصفحة دي هي السيرة. لو محتاج نسخة ورقية لإجراء معين، ابعتلي إيميل وأنا أبعتها." },
    links:[{t:'Email Mostafa',u:'mailto:mostafaessamm55@gmail.com'}] },

  { id:'grades', k:['gpa','grades','marks','results','score','درجات','معدل','نتايج'],
    a:{ en:"I don't publish grades. What I can show you is the work: the projects on this page and the NASA Space Apps certificate.",
        ar:"مش بنشر الدرجات. اللي أقدر أوريه هو الشغل: المشاريع اللي في الصفحة وشهادة NASA Space Apps." } },

  { id:'clients', k:['clients','customers','revenue','how many projects','how many clients','portfolio size','عملاء','مبيعات'],
    a:{ en:"I don't publish client numbers or revenue. Bildisha is new — founded in 2026 — and the work speaks on its own page.",
        ar:"مش بنشر أرقام عملاء أو إيرادات. Bildisha لسه جديدة — اتأسست 2026 — والشغل بيتكلم عن نفسه في صفحتها." } },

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
  en:"I don't have that on my profile, and I'd rather say so than guess. Email Mostafa directly at mostafaessamm55@gmail.com — or ask me about his studies, his projects, Bildisha, or how to reach him.",
  ar:"الحاجة دي مش موجودة في بياناته، وأفضل أقول كده بدل ما أخمّن. ابعتله على mostafaessamm55@gmail.com — أو اسألني عن دراسته أو مشاريعه أو Bildisha أو إزاي تكلمه."
};

var AI_CHIPS = {
  en:['What have you built?','What are you studying?','What is Bildisha?','How can I reach you?'],
  ar:['عملت إيه؟','بتدرس إيه؟','إيه هي Bildisha؟','إزاي أكلمك؟']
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
    return { id:'fallback', text: AI_FALLBACK[lang], links:[{t: lang==='ar'?'ابعت إيميل':'Email Mostafa', u:'mailto:mostafaessamm55@gmail.com'}] };
  }

  var out = { id: best.id, text: best.a[lang] || best.a.en, links: best.links || [] };

  // Two clear intents in one question ("what do you study and what have you built")
  var multi = / and | also | plus | كمان | و /.test(' ' + q + ' ');
  if (multi && second && secondScore >= bestScore * 0.8 && secondScore >= 2.6 && second.id !== best.id){
    out.text = (best.a[lang] || best.a.en) + '\n\n' + (second.a[lang] || second.a.en);
    out.links = (best.links || []).concat(second.links || []);
    out.id = best.id + '+' + second.id;
  }
  return out;
}

var AI_CORE = { answer: aiAnswer, kb: AI_KB, chips: AI_CHIPS, norm: aiNorm };


  /* ---------- chat UI ---------- */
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
  localize();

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
    window.setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
      addBot(AI_CORE.answer(text));
      busy = false;
    }, 380);
  }

  function localize() {
    if (chipLang() !== 'ar') return;
    var set = function (sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; };
    set('.ai-fab-label', 'اسألني أي حاجة');
    set('#aiPanel h2', 'المساعد الذكي لمصطفى');
    set('.ai-head p', 'بيجاوب من بياناته هو');
    set('.ai-note', 'مساعد ذكاء اصطناعي، مش مصطفى اللي بيكتب دلوقتي. بيجاوب من بياناته بس — ولو محتاج حاجة تانية، ابعتله إيميل.');
    var launcher = document.getElementById('aiLauncher');
    if (launcher) launcher.setAttribute('aria-label', 'اسألني أي حاجة — يفتح المساعد الذكي لمصطفى');
    if (input) input.setAttribute('placeholder', 'اسألني أي حاجة…');
  }

  function chipLang() {
    var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    return lang.indexOf('ar') === 0 ? 'ar' : 'en';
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
        ? 'أهلاً — أنا المساعد الذكي بتاع مصطفى. بجاوب من بياناته هو، فاسألني عن مشاريعه أو دراسته أو Bildisha أو إزاي تكلمه.'
        : "Hi — I'm Mostafa's AI assistant. I answer from his own profile, so ask about his projects, his studies, Bildisha, or how to reach him.",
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
