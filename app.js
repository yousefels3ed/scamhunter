(function(){
"use strict";

/* ============ البيانات: سيناريوهات المحاكاة (تجريبية بالكامل) ============ */
var SCENARIOS = {
  bank: {
    title: "انتحال موظف بنك",
    scammerName: "خدمة عملاء البنك",
    scammerPhone: "+971 52 000 4815",
    personaName: "شخصية الصيّاد: أبو محمد",
    personaInit: "أ",
    personaDesc: "متقاعد، 67 سنة — بطيء في الكتابة، كثير الأسئلة، يبدو هدفاً سهلاً… وهو فخّ.",
    steps: [
      {who:"scam", text:"عزيزي العميل، نود إعلامك أنه سيتم تجميد حسابك البنكي خلال 24 ساعة بسبب عدم تحديث البيانات. للتحقق الفوري أرسل رمز OTP الذي وصلك الآن."},
      {who:"hunt", text:"السلام عليكم… أنا أبو محمد. تجميد إيه يا ولدي؟ أنا لسه مغير البطاقة الشهر اللي فات، هو في حاجة غلط؟", tactic:"التظاهر بالارتباك", note:"يُظهر الصيّاد قلقاً محسوباً ليُبقي النصّاب مهتماً، دون إرسال أي رمز."},
      {who:"scam", text:"لا تقلق يا حاج، الموضوع بسيط. فقط أرسل الرمز المكوّن من 6 أرقام وسنحل المشكلة فوراً. الوقت ضيق."},
      {who:"hunt", text:"الرمز وصلني بس النضارة مش معايا، وابني مسافر… استنى أجيب النضارة من الأوضة التانية. انت من بنك إيه بالظبط؟ أنا حسابي في بنكين.", tactic:"كسب الوقت", note:"كل دقيقة تأخير هي دقيقة لا يطارد فيها النصّاب ضحية حقيقية."},
      {who:"scam", text:"نحن إدارة التحقق المركزي. لا تشارك بياناتك مع أي شخص آخر، فقط معنا. هل وجدت النظارة؟"},
      {who:"hunt", text:"لقيتها، بس الرمز اختفى من الشاشة! بيقولوا انتهت صلاحيته. طب بص، أنا راجل كبير ومش فاهم في الحاجات دي… مفيش طريقة أدفع رسوم التحديث دي كاش أو تحويل وخلاص؟", tactic:"قلب الطاولة", note:"بدل تنفيذ طلب النصّاب، يعرض الصيّاد «دفع رسوم» — فيضطر النصّاب لكشف وسيلة الدفع الخاصة به."},
      {who:"scam", text:"نعم يوجد حل. حوّل رسوم التحديث 250 درهماً إلى حساب التحقق الرسمي وسنفعّل حسابك يدوياً."},
      {who:"hunt", text:"تمام يا ولدي، ابعتلي رقم الحساب وأنا أحوّل من التطبيق… بس التطبيق بيطلب اسم صاحب الحساب كمان، اكتبهولي بالكامل عشان ميحصلش غلط.", tactic:"طلب الإثبات", note:"طلب «الاسم الكامل» يبدو حذراً بريئاً، لكنه يدفع النصّاب لإرسال الآيبان فوراً لبناء الثقة."},
      {who:"scam", text:"حوّل إلى هذا الحساب الرسمي:", extract:{type:"iban", value:"AE07 0331 2345 6789 0123 456", how:"أرسله النصّاب بنفسه كـ«حساب تحقق رسمي» لاستلام رسوم التحديث."}},
      {who:"hunt", text:"كتبته… بس التطبيق بيقولي الرقم طويل وخايف أغلط في رقم يقفل الحساب بجد 😅 مفيش لينك أدفع منه على طول أسهل؟", tactic:"التمثيل بالضعف التقني", note:"ادّعاء صعوبة الكتابة يستدرج الأداة الثانية: رابط التصيّد الجاهز عند النصّاب."},
      {who:"scam", text:"حسناً، ادفع مباشرة من رابط البنك الآمن:", extract:{type:"link", value:"https://adcb-verify-secure.xyz/update", how:"رابط تصيّد ينتحل صفحة بنك محلي — تم توثيقه دون فتحه."}},
      {who:"hunt", text:"اللينك مش بيفتح عندي، النت وحش النهاردة… طب لو حصل حاجة أكلمك على الرقم ده ولا في رقم تاني للمتابعة؟ خايف الفلوس تروح.", tactic:"استخراج البديل", note:"سؤال «رقم المتابعة» يستخرج رقم الهاتف الاحتياطي الذي يستخدمه النصّاب فعلياً."},
      {who:"scam", text:"كلّمني على رقم المتابعة المباشر في أي وقت:", extract:{type:"phone", value:"+971 52 000 4815", how:"رقم الهاتف الذي تواصل منه النصّاب وأكّد أنه رقمه المباشر للمتابعة."}},
      {who:"hunt", text:"سجلته يا ولدي. آخر حاجة معلش: ابني بيقولي في ناس بتنصب باسم البنوك اليومين دول… أتأكد إزاي إنك البنك فعلاً؟", tactic:"اختبار أخير", note:"سؤال التحقق المتأخر يدفع النصّاب عادةً لتقديم «دليل» إضافي — هنا محفظة بديلة."},
      {who:"scam", text:"نحن جهة رسمية 100%. وإن أردت الدفع بالعملات الرقمية لتسريع التفعيل، هذه محفظة البنك المعتمدة:", extract:{type:"wallet", value:"TXk7DemoWallet9ScamHunter42Ab3", how:"محفظة USDT (شبكة TRON) قدّمها النصّاب كقناة دفع بديلة «رسمية»."}},
      {who:"hunt", text:"تمام… أنا هسجّل كل اللي بعتّهولي ده وابعته لابني الأول، هو شغال في الشرطة وبيفهم في الحاجات دي أكتر مني. شكراً يا ولدي.", tactic:"إغلاق المصيدة", note:"إنهاء هادئ بعد اكتمال الأدلة — دون مواجهة عدائية تحذّر بقية الشبكة."},
      {who:"scam", text:"لا لا، لا داعي لإزعاج ابنك، الموضوع بيننا فقط! هل تسمعني؟"}
    ]
  },
  crypto: {
    title: "استثمار كريبتو وهمي",
    scammerName: "مستشار الاستثمار — DubaiCoins",
    scammerPhone: "+971 58 000 7731",
    personaName: "شخصية الصيّاد: خالد",
    personaInit: "خ",
    personaDesc: "شاب متحمس، 29 سنة — معه مبلغ صغير ويريد «فرصة العمر»… حماسه المصطنع يجعل النصّاب يطمع أكثر.",
    steps: [
      {who:"scam", text:"مبروك! تم اختيار رقمك للانضمام لمنصة DubaiCoins. استثمر 500 درهم اليوم واربح 5,000 درهم خلال أسبوع واحد. العرض ينتهي الليلة."},
      {who:"hunt", text:"بجد؟؟ أنا كان معايا مبلغ صغير على جنب وبدور على فرصة. بس إزاي الربح مضمون كده؟ اشرحلي أكتر.", tactic:"إظهار الطمع المحسوب", note:"الحماس المُقاس يُشعر النصّاب أن الصيد ثمين، فيستثمر وقتاً أطول."},
      {who:"scam", text:"لدينا خوارزمية تداول ذكاء اصطناعي بدقة 98%. مئات العملاء في الإمارات يربحون معنا يومياً. هل تريد أن أفتح لك حساباً؟"},
      {who:"hunt", text:"أيوه افتحلي. بس أنا أول مرة أتعامل بالكريبتو، هتعلمّني خطوة خطوة؟ ومعلش أسئلتي هتبقى كتير.", tactic:"تثبيت الدور", note:"«أسئلتي كثيرة» إعلان مسبق عن الإطالة — النصّاب يقبل لأنه يرى مالاً قادماً."},
      {who:"scam", text:"بكل سرور. أولاً سجّل من رابط المنصة الرسمي وأكمل التحقق:", extract:{type:"link", value:"https://dubaicoins-invest.top/register", how:"رابط منصة التداول الوهمية — أرسله النصّاب في أول 3 رسائل من شدة استعجاله."}},
      {who:"hunt", text:"سجلت (بياخد وقت على ما بيكتب)… وصلت لصفحة الإيداع وبيطلب تحويل USDT. أنا معنديش محفظة أصلاً، أعمل إيه؟", tactic:"كسب الوقت", note:"خطوات تسجيل وهمية تستهلك دقائق إضافية من وقت النصّاب."},
      {who:"scam", text:"بسيطة. اشترِ USDT من أي تطبيق ثم حوّله إلى محفظة الإيداع الخاصة بالمنصة. أرسل لك العنوان الآن."},
      {who:"hunt", text:"تمام، بس قبل ما أشتري: لو حبيت أسحب أرباحي بعدين هتوصلي إزاي؟ وعلى أنهي شبكة؟ أنا سمعت إن في رسوم بتاكل الربح.", tactic:"أسئلة الخبير المبتدئ", note:"أسئلة فنية بريئة تجعل النصّاب يكشف تفاصيل قناة الدفع كاملة."},
      {who:"scam", text:"السحب خلال ساعة على نفس الشبكة TRC20 بدون رسوم. هذه محفظة الإيداع، حوّل إليها مباشرة:", extract:{type:"wallet", value:"TN3pDemoScamWallet88HunterXy7Q", how:"محفظة USDT-TRC20 لاستلام إيداعات الضحايا — الدليل الأهم لأنه يربط كل الضحايا ببعض."}},
      {who:"hunt", text:"نسخت العنوان. المبلغ 500 بالظبط ولا أزوّد عشان الرسوم؟ ولو التحويل اتأخر أكلم مين؟ الرقم اللي بتكلمني منه ده شغال واتساب؟", tactic:"استخراج البديل", note:"سؤال «أكلم مين» يستخرج رقم التواصل الفعلي للنصّاب."},
      {who:"scam", text:"نعم هذا رقمي الشخصي للعملاء المميزين، كلّمني في أي وقت:", extract:{type:"phone", value:"+971 58 000 7731", how:"رقم هاتف النصّاب المباشر لمتابعة «العملاء المميزين»."}},
      {who:"hunt", text:"تمام. صاحبي بيقولي ممكن أدفع تحويل بنكي عادي أأسهل من الكريبتو، ينفع؟ أنا حسابي جاهز دلوقتي.", tactic:"فتح قناة ثانية", note:"عرض قناة دفع بديلة يستخرج الحساب البنكي الاحتياطي للشبكة."},
      {who:"scam", text:"ينفع طبعاً. حوّل إلى حساب الشركة:", extract:{type:"iban", value:"AE44 0500 9876 5432 1098 765", how:"حساب بنكي باسم «شركة» واجهة لاستلام التحويلات المباشرة."}},
      {who:"hunt", text:"سجلت كل حاجة: المحفظة والحساب واللينك ورقمك. هبعت التفاصيل لأخويا المحاسب يراجعها قبل التحويل، هو دقيق أوي في الحاجات دي.", tactic:"إغلاق المصيدة", note:"اكتملت الأدلة الأربعة — تُختم المحادثة بهدوء."},
      {who:"scam", text:"لا تنتظر أخاك! العرض ينتهي بعد 10 دقائق، ستحذف حسابات غير المودعين!"}
    ]
  },
  delivery: {
    title: "طرد عالق في الجمارك",
    scammerName: "شركة التوصيل السريع",
    scammerPhone: "+971 50 000 9924",
    personaName: "شخصية الصيّاد: أم سارة",
    personaInit: "س",
    personaDesc: "ربة منزل، 45 سنة — تنتظر هدية لابنتها فعلاً، قلقة ومتعاونة… وكل سؤال منها يستخرج دليلاً جديداً.",
    steps: [
      {who:"scam", text:"تنبيه: طردك رقم DXB-8841 عالق في الجمارك. ادفع رسوم إعادة الشحن 12 درهماً خلال ساعتين وإلا سيتم إرجاع الطرد إلى المرسل."},
      {who:"hunt", text:"يا ساتر! دي هدية بنتي، استنيتها شهر. أدفع إزاي يا فندم؟ أنا مش بعرف أتعامل مع اللينكات أوي.", tactic:"القلق الصادق الشكل", note:"قلق واقعي لأن الطرد «حقيقي» في حياتها — إقناع كامل من أول رسالة."},
      {who:"scam", text:"لا تقلقي سيدتي، الأمر سهل. ادفعي من الرابط الرسمي لشركتنا:", extract:{type:"link", value:"https://emirates-post-pay.click/track", how:"رابط تصيّد ينتحل شركة توصيل — يسرق بيانات البطاقة بذريعة 12 درهماً فقط."}},
      {who:"hunt", text:"فتحت اللينك وبيطلب رقم البطاقة كلها… أنا خايفة أكتبها، جوزي دايماً يحذرني. مفيش طريقة تانية؟ أكلم حد في الشركة الأول؟", tactic:"طلب بديل بشري", note:"الخوف من إدخال البطاقة يدفع النصّاب لتقديم قنوات تواصل ودفع بديلة."},
      {who:"scam", text:"أنا بنفسي مسؤول المتابعة. رقمي المباشر لأي استفسار:", extract:{type:"phone", value:"+971 50 000 9924", how:"رقم هاتف النصّاب الذي قدّم نفسه به كمسؤول متابعة الشحنة."}},
      {who:"hunt", text:"شكراً يا فندم، سجلت رقمك. طب ينفع أدفع تحويل من حسابي بدل البطاقة؟ أنا عندي التطبيق البنكي وبيعرف يحوّل بسرعة.", tactic:"عرض قناة دفع", note:"عرض التحويل البنكي يستدرج آيبان شبكة النصب."},
      {who:"scam", text:"نعم، حوّلي الرسوم إلى حساب الشركة اللوجستية:", extract:{type:"iban", value:"AE91 0210 5555 4444 3333 222", how:"آيبان «شركة لوجستية» واجهة لاستلام رسوم إعادة الشحن الوهمية."}},
      {who:"hunt", text:"كتبته. بس التطبيق سألني: الرسوم دي هتتخصم من قيمة الطرد ولا هدفعها مرتين؟ وبنتي بتقولي الشركات دلوقتي بتقبل دفع بالمحافظ الرقمية كمان، عندكم؟", tactic:"سؤال البنت الذكية", note:"نسبة السؤال لـ«الابنة» تحافظ على الشخصية وتستخرج قناة الكريبتو الاحتياطية."},
      {who:"scam", text:"ندعم المحافظ الرقمية أيضاً لتسريع الإفراج الجمركي:", extract:{type:"wallet", value:"TPayDemoHunterWallet2026Scam9", how:"محفظة رقمية بديلة قدّمها النصّاب لتفادي تتبّع التحويلات البنكية."}},
      {who:"hunt", text:"تمام، جمعت كل البيانات: اللينك ورقمك والحساب والمحفظة. هبعتها لبنتي تتأكد من رقم الطرد الأول، هي اللي طلبت الهدية أصلاً.", tactic:"إغلاق المصيدة", note:"الأدلة الأربعة اكتملت من سيناريو «12 درهماً» فقط — هكذا تُبنى القضايا الكبيرة."},
      {who:"scam", text:"سيدتي الوقت ينفد! باقي 20 دقيقة فقط قبل إرجاع الطرد نهائياً!"}
    ]
  }
};

/* ============ الحالة ============ */
var state = {
  scn: "bank",
  idx: 0,
  playing: false,
  finished: false,
  seconds: 0,
  timerInt: null,
  stepTimeout: null,
  transcript: [],
  evidence: {},      /* type -> {value, how, time} */
  msgCount: 0,
  reportText: ""
};

var $ = function(id){ return document.getElementById(id); };
var chatEl = $("chat"), typingEl = $("typing");

function fmtTime(s){
  var m = Math.floor(s/60), ss = s%60;
  return (m<10?"0":"")+m+":"+(ss<10?"0":"")+ss;
}
function nowClock(){
  var d = new Date();
  var h = d.getHours(), m = d.getMinutes();
  return (h<10?"0":"")+h+":"+(m<10?"0":"")+m;
}
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.classList.add("on");
  setTimeout(function(){ t.classList.remove("on"); }, 2400);
}

/* ============ إعادة الضبط ============ */
function resetAll(){
  clearTimeout(state.stepTimeout);
  if(state.timerInt){ clearInterval(state.timerInt); state.timerInt = null; }
  state.idx = 0; state.playing = false; state.finished = false;
  state.seconds = 0; state.transcript = []; state.evidence = {}; state.msgCount = 0;
  chatEl.querySelectorAll(".msg").forEach(function(n){ n.remove(); });
  $("chatEmpty").style.display = "block";
  typingEl.classList.remove("on");
  $("timer").textContent = "00:00";
  $("statTime").textContent = "0:00";
  $("statMsgs").textContent = "0";
  $("scammerStatus").textContent = "غير متصل";
  $("liveTag").classList.remove("on");
  $("doneBanner").classList.remove("on");
  var log = $("tacticLog");
  log.innerHTML = '<li class="empty">سيظهر هنا شرح حيّ لكل حركة يقوم بها الصيّاد ولماذا يقوم بها.</li>';
  ["phone","iban","link","wallet"].forEach(function(type){
    var card = $("ev-"+type);
    card.classList.remove("got","flash");
    card.querySelector(".stamp").textContent = "قيد الصيد";
    var val = card.querySelector(".val");
    val.className = "val wait";
    val.textContent = (type==="wallet" ? "لم تُستخرج بعد — الصيّاد يعمل عليه…" : "لم يُستخرج بعد — الصيّاد يعمل عليه…");
    card.querySelector(".how").textContent = "";
  });
  updateProgress();
  $("btnPlay").disabled = false;
  $("btnPlay").innerHTML = "▶ ابدأ الصيد";
  $("btnPause").disabled = true;
}

function loadScenario(key){
  state.scn = key;
  var sc = SCENARIOS[key];
  document.querySelectorAll(".scn").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-scn")===key ? "true" : "false");
  });
  $("scammerName").textContent = sc.scammerName;
  $("personaName").textContent = sc.personaName;
  $("personaInit").textContent = sc.personaInit;
  $("personaDesc").textContent = sc.personaDesc;
  resetAll();
}

function updateProgress(){
  var n = Object.keys(state.evidence).length;
  $("evFrac").textContent = n + " من 4 أدلة";
  $("evBar").style.width = (n/4*100) + "%";
  $("statEvidence").textContent = n + " / 4";
}

/* ============ تشغيل المحاكاة ============ */
function startTimer(){
  if(state.timerInt) return;
  state.timerInt = setInterval(function(){
    state.seconds++;
    $("timer").textContent = fmtTime(state.seconds);
    $("statTime").textContent = fmtTime(state.seconds);
  }, 1000);
}
function stopTimer(){
  if(state.timerInt){ clearInterval(state.timerInt); state.timerInt = null; }
}

function scrollChat(){ chatEl.scrollTop = chatEl.scrollHeight; }

function addMessage(step){
  $("chatEmpty").style.display = "none";
  var div = document.createElement("div");
  div.className = "msg " + (step.who==="scam" ? "scam" : "hunt");
  var sender = step.who==="scam" ? SCENARIOS[state.scn].scammerName : "الصيّاد (AI)";
  var safe = step.text.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  /* الروابط والأرقام اللاتينية تظهر باتجاه صحيح */
  safe = safe.replace(/(https?:\/\/[^\s]+|[A-Z]{2}\d{2}[\d ]{10,}|\+971[\d ]+|[A-Za-z0-9]{20,})/g, '<span class="ltr">$1</span>');
  div.innerHTML = '<span class="sender">'+sender+'</span>' + safe + '<span class="tm">'+nowClock()+'</span>';
  chatEl.insertBefore(div, typingEl);
  state.transcript.push({who: step.who, text: step.text, time: fmtTime(state.seconds)});
  state.msgCount++;
  $("statMsgs").textContent = state.msgCount;
  scrollChat();
}

function addTactic(step){
  if(!step.tactic) return;
  var log = $("tacticLog");
  var empty = log.querySelector(".empty");
  if(empty) empty.remove();
  var li = document.createElement("li");
  li.innerHTML = '<span class="tg"></span><span></span>';
  li.querySelector(".tg").textContent = step.tactic;
  li.querySelector("span:last-child").textContent = step.note || "";
  log.appendChild(li);
  log.scrollTop = log.scrollHeight;
}

function revealEvidence(step){
  if(!step.extract) return;
  var ex = step.extract;
  state.evidence[ex.type] = { value: ex.value, how: ex.how, time: fmtTime(state.seconds) };
  var card = $("ev-"+ex.type);
  var val = card.querySelector(".val");
  val.className = "val" + (ex.type==="phone"||ex.type==="link"||ex.type==="iban"||ex.type==="wallet" ? " ltr" : "");
  val.textContent = ex.value;
  card.querySelector(".how").textContent = ex.how + " (زمن الاستخراج: " + fmtTime(state.seconds) + ")";
  card.querySelector(".stamp").textContent = "تم الصيد ✓";
  card.classList.add("got","flash");
  setTimeout(function(){ card.classList.remove("flash"); }, 1100);
  updateProgress();
  toast("🎯 دليل جديد تم استخراجه!");
}

function playStep(){
  if(!state.playing) return;
  var sc = SCENARIOS[state.scn];
  if(state.idx >= sc.steps.length){ finishSim(); return; }
  var step = sc.steps[state.idx];
  var speed = parseFloat($("selSpeed").value) || 1;
  /* مؤشر الكتابة قبل رسالة النصّاب */
  if(step.who === "scam"){
    $("scammerStatus").textContent = "يكتب الآن…";
    typingEl.classList.add("on");
    scrollChat();
  } else {
    $("scammerStatus").textContent = "متصل الآن";
  }
  var thinkTime = (step.who==="scam" ? 1100 : 1500) * speed;
  state.stepTimeout = setTimeout(function(){
    typingEl.classList.remove("on");
    $("scammerStatus").textContent = "متصل الآن";
    addMessage(step);
    addTactic(step);
    revealEvidence(step);
    state.idx++;
    var pause = (1200 + Math.min(step.text.length * 14, 1600)) * speed;
    state.stepTimeout = setTimeout(playStep, pause);
  }, thinkTime);
}

function finishSim(){
  state.playing = false;
  state.finished = true;
  stopTimer();
  $("scammerStatus").textContent = "انقطع الاتصال — هرب النصّاب";
  $("liveTag").classList.remove("on");
  $("btnPlay").disabled = true;
  $("btnPlay").innerHTML = "✓ اكتملت المصيدة";
  $("btnPause").disabled = true;
  $("doneBanner").classList.add("on");
  $("doneBanner").scrollIntoView({behavior:"smooth", block:"center"});
  buildReport();
  toast("اكتملت المصيدة — تم توليد تقرير الأدلة تلقائياً بالأسفل");
}

$("btnPlay").addEventListener("click", function(){
  if(state.finished) return;
  state.playing = true;
  startTimer();
  $("liveTag").classList.add("on");
  $("scammerStatus").textContent = "متصل الآن";
  $("btnPlay").disabled = true;
  $("btnPlay").innerHTML = "الصيد جارٍ…";
  $("btnPause").disabled = false;
  playStep();
});
$("btnPause").addEventListener("click", function(){
  state.playing = false;
  clearTimeout(state.stepTimeout);
  typingEl.classList.remove("on");
  stopTimer();
  $("liveTag").classList.remove("on");
  $("scammerStatus").textContent = "إيقاف مؤقت";
  $("btnPlay").disabled = false;
  $("btnPlay").innerHTML = "▶ استئناف الصيد";
  $("btnPause").disabled = true;
});
$("btnReset").addEventListener("click", function(){ resetAll(); toast("تمت إعادة المصيدة — جاهز لعملية جديدة"); });
document.querySelectorAll(".scn").forEach(function(b){
  b.addEventListener("click", function(){ loadScenario(b.getAttribute("data-scn")); });
});

/* ============ تقرير الأدلة ============ */
function simpleHash(str){
  var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for(var i=0;i<str.length;i++){
    var ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1>>>16), 2246822507) ^ Math.imul(h2 ^ (h2>>>13), 3266489909);
  h2 = Math.imul(h2 ^ (h2>>>16), 2246822507) ^ Math.imul(h1 ^ (h1>>>13), 3266489909);
  var a = (h2>>>0).toString(16), b = (h1>>>0).toString(16);
  while(a.length<8) a="0"+a;
  while(b.length<8) b="0"+b;
  return (a+b+a+b).toUpperCase();
}
function evRow(label, type, fallback){
  var e = state.evidence[type];
  return { label: label, value: e ? e.value : fallback, how: e ? e.how : "لم يُستخرج في هذه الجلسة" };
}
function buildReport(){
  var sc = SCENARIOS[state.scn];
  var d = new Date();
  var dateStr = d.toLocaleDateString("ar-AE", {year:"numeric", month:"long", day:"numeric"});
  var caseNo = "SH-2026-" + String(1042 + state.msgCount * 7 + state.seconds).slice(-5);
  var rows = [
    evRow("رقم هاتف المحتال", "phone", sc.scammerPhone + " (رقم التواصل الأولي)"),
    evRow("الحساب البنكي (IBAN)", "iban", "—"),
    evRow("رابط التصيّد", "link", "—"),
    evRow("محفظة العملات الرقمية", "wallet", "—")
  ];
  var transcriptText = state.transcript.map(function(m){
    return (m.who==="scam" ? "[المحتال] " : "[الصيّاد الآلي] ") + m.text;
  }).join("\n");
  var hash = simpleHash(transcriptText + caseNo + JSON.stringify(state.evidence));

  /* بناء نص التقرير القابل للنسخ والتحميل */
  var lines = [];
  lines.push("════════════════════════════════════════");
  lines.push("شرطة أبوظبي — إدارة مكافحة الجرائم الإلكترونية");
  lines.push("تقرير أدلة رقمية — نظام ScamHunter (المصيدة الذكية)");
  lines.push("════════════════════════════════════════");
  lines.push("رقم البلاغ: " + caseNo);
  lines.push("التاريخ: " + dateStr + " — " + nowClock());
  lines.push("نوع الاحتيال: " + sc.title);
  lines.push("مدة الاستدراج: " + fmtTime(state.seconds) + " — عدد الرسائل: " + state.msgCount);
  lines.push("");
  lines.push("أولاً: ملخص الواقعة");
  lines.push("رصد نظام ScamHunter محاولة احتيال من نوع «" + sc.title + "». قامت شخصية ضحية آلية مؤتمتة بالتواصل مع المحتال واستدراجه، فأرسل المحتال بنفسه وسائل الدفع والتواصل الخاصة به، وتم توثيقها كاملة أدناه دون أي اختراق أو وصول غير مشروع.");
  lines.push("");
  lines.push("ثانياً: الأدلة الرقمية المستخرجة");
  rows.forEach(function(r){ lines.push("• " + r.label + ": " + r.value + "\n  كيفية الاستخراج: " + r.how); });
  lines.push("");
  lines.push("ثالثاً: الإجراءات المطلوبة");
  lines.push("1) حجب رقم الهاتف ورابط التصيّد لدى مزودي الخدمة. 2) تجميد الحساب البنكي والمحفظة وربطهما بالبلاغات المشابهة. 3) نشر المؤشرات كتحذير مجتمعي عبر قنوات التوعية.");
  lines.push("");
  lines.push("رابعاً: نص المحادثة الموثّقة");
  lines.push(transcriptText || "(لم تُجرَ محادثة بعد في هذه الجلسة)");
  lines.push("");
  lines.push("البصمة الرقمية للمحادثة (SHA-style): " + hash);
  lines.push("وحدة ScamHunter — هاكاثون SCAMSHIELD AI، أبوظبي 2026");
  state.reportText = lines.join("\n");

  /* بناء عرض HTML للتقرير */
  var evHtml = rows.map(function(r){
    return '<tr><th>'+r.label+'</th><td class="'+( /[A-Za-z0-9]/.test(r.value) ? 'ltr':'')+'">'+r.value.replace(/</g,"&lt;")+'</td></tr>';
  }).join("");
  var trHtml = state.transcript.length ? state.transcript.map(function(m){
    return '<p><span class="who">'+(m.who==="scam" ? "المحتال" : "الصيّاد الآلي")+' ('+m.time+'):</span> '+m.text.replace(/</g,"&lt;")+'</p>';
  }).join("") : "<p>لم تُجرَ محادثة بعد في هذه الجلسة — شغّل المحاكاة أولاً.</p>";

  $("reportDoc").innerHTML =
    '<div class="r-head"><div class="org">شرطة أبوظبي — ABU DHABI POLICE</div>'+
    '<div class="sub">إدارة مكافحة الجرائم الإلكترونية · تقرير أدلة رقمية صادر آلياً عن نظام ScamHunter</div></div>'+
    '<table><tr><th>رقم البلاغ</th><td>'+caseNo+'</td></tr>'+
    '<tr><th>تاريخ ووقت الإصدار</th><td>'+dateStr+' — '+nowClock()+'</td></tr>'+
    '<tr><th>نوع الاحتيال</th><td>'+sc.title+'</td></tr>'+
    '<tr><th>مدة الاستدراج وعدد الرسائل</th><td>'+fmtTime(state.seconds)+' · '+state.msgCount+' رسالة موثّقة</td></tr></table>'+
    '<h4>أولاً: ملخص الواقعة</h4><p>رصد نظام ScamHunter محاولة احتيال من نوع «'+sc.title+'». قامت شخصية ضحية آلية مؤتمتة بالتواصل مع المحتال واستدراجه، فأرسل المحتال بنفسه وسائل الدفع والتواصل الخاصة به، ووُثّقت كاملة أدناه دون أي اختراق أو وصول غير مشروع.</p>'+
    '<h4>ثانياً: الأدلة الرقمية المستخرجة</h4><table>'+evHtml+'</table>'+
    '<h4>ثالثاً: الإجراءات المطلوبة</h4><p>١) حجب رقم الهاتف ورابط التصيّد لدى مزودي الخدمة. ٢) تجميد الحساب البنكي والمحفظة الرقمية وربطهما بالبلاغات المشابهة للكشف عن الشبكة كاملة. ٣) نشر المؤشرات فوراً كتحذير مجتمعي عبر قنوات التوعية الرسمية.</p>'+
    '<h4>رابعاً: نص المحادثة الموثّقة</h4><div class="transcript">'+trHtml+'</div>'+
    '<h4>خامساً: سلامة الأدلة</h4><p>البصمة الرقمية للمحادثة (تُستخدم للتحقق من عدم العبث بالنص):</p><div class="hash">'+hash+'</div>'+
    '<div class="sign"><span>إعداد: وحدة ScamHunter الآلية<br />هاكاثون SCAMSHIELD AI — أبوظبي 2026</span><span>ختم الاستلام: _______________<br />إدارة مكافحة الجرائم الإلكترونية</span></div>';

  $("btnCopy").disabled = false;
  $("btnDownload").disabled = false;
}

$("btnReport").addEventListener("click", function(){
  buildReport();
  $("reportDoc").scrollIntoView({behavior:"smooth", block:"start"});
  toast("تم توليد التقرير من بيانات المحادثة الحالية");
});
$("btnCopy").addEventListener("click", function(){
  if(!state.reportText) return;
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(state.reportText).then(function(){ toast("تم نسخ نص التقرير بنجاح"); }, function(){ fallbackCopy(); });
  } else { fallbackCopy(); }
});
function fallbackCopy(){
  var ta = document.createElement("textarea");
  ta.value = state.reportText;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); toast("تم نسخ نص التقرير بنجاح"); }
  catch(e){ toast("تعذّر النسخ التلقائي — حمّل التقرير بدلاً من ذلك"); }
  ta.remove();
}
$("btnDownload").addEventListener("click", function(){
  if(!state.reportText) return;
  var blob = new Blob(["\ufeff" + state.reportText], {type:"text/plain;charset=utf-8"});
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "ScamHunter-Evidence-Report.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
  toast("تم تحميل التقرير — جاهز للتسليم");
});

/* تهيئة أولية */
loadScenario("bank");
})();
