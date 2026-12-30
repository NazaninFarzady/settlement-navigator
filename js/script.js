/* Settlement Navigator — client-side educational prototype. No personal data is submitted. */
const languages = {
  English: { code: 'en', label: 'English' },
  Norwegian: null,
  Persian: { code: 'fa', label: 'فارسی' },
  Arabic: { code: 'ar', label: 'العربية' },
  Spanish: { code: 'es', label: 'Español' },
  Turkish: { code: 'tr', label: 'Türkçe' },
  Swahili: { code: 'sw', label: 'Kiswahili' }
};
delete languages.Norwegian;
const uiKeys = ['prototype','language','start','back','profile','municipality','plan','progress','done','undo','open','official','help','close','search','noResults','notice','privacy','steps','choose','guide','about','local','notRequired','reset'];
const uiRows = {
  English: ['Prototype','Language','Start','Back','Profile','Municipality','Your plan','Progress','Mark as done','Mark as not done','View guide','Official information','Key terms','Close','Search terms','No matching terms.','This is a general guide. Requirements depend on your situation. Check the official sources.','This demo does not collect personal data. Progress lasts only while the page is open.','Steps','Choose','Guide','About this demo','Local services','Suggested order only','Start again'],
  Persian: ['نمونه اولیه','زبان','شروع','بازگشت','پروفایل','شهرداری','برنامه شما','پیشرفت','علامت‌گذاری به‌عنوان انجام‌شده','لغو علامت انجام‌شده','مشاهده راهنما','اطلاعات رسمی','اصطلاحات مهم','بستن','جستجوی اصطلاحات','اصطلاحی یافت نشد.','این راهنمای عمومی است. شرایط به وضعیت شما بستگی دارد. منابع رسمی را بررسی کنید.','این نسخه اطلاعات شخصی جمع‌آوری نمی‌کند. پیشرفت فقط تا زمان باز بودن صفحه حفظ می‌شود.','مراحل','انتخاب','راهنما','درباره نمونه','خدمات محلی','ترتیب پیشنهادی','شروع دوباره'],
  Arabic: ['نموذج أولي','اللغة','ابدأ','رجوع','الملف الشخصي','البلدية','خطتك','التقدم','وضع علامة مكتمل','إلغاء علامة الاكتمال','عرض الدليل','معلومات رسمية','مصطلحات مهمة','إغلاق','ابحث عن مصطلح','لا توجد نتائج.','هذا دليل عام. تعتمد المتطلبات على وضعك. راجع المصادر الرسمية.','لا يجمع هذا النموذج بيانات شخصية. يبقى التقدم ما دامت الصفحة مفتوحة.','الخطوات','اختر','دليل','عن النموذج','الخدمات المحلية','ترتيب مقترح فقط','ابدأ من جديد'],
  Spanish: ['Prototipo','Idioma','Empezar','Atrás','Perfil','Municipio','Tu plan','Progreso','Marcar como hecho','Desmarcar','Ver guía','Información oficial','Términos clave','Cerrar','Buscar términos','No hay resultados.','Esta es una guía general. Los requisitos dependen de tu situación. Consulta las fuentes oficiales.','Esta demo no recoge datos personales. El progreso solo dura mientras la página está abierta.','Pasos','Elegir','Guía','Sobre la demo','Servicios locales','Orden sugerido','Empezar de nuevo'],
  Turkish: ['Prototip','Dil','Başla','Geri','Profil','Belediye','Planın','İlerleme','Tamamlandı olarak işaretle','İşareti kaldır','Rehberi aç','Resmî bilgi','Temel terimler','Terim ara','Sonuç bulunamadı.','Bu genel bir rehberdir. Gereklilikler durumunuza bağlıdır. Resmî kaynakları kontrol edin.','Bu demo kişisel veri toplamaz. İlerleme yalnızca sayfa açıkken saklanır.','Adımlar','Adımlar','Seç','Rehber','Demo hakkında','Yerel hizmetler','Önerilen sıra','Yeniden başla'],
  Swahili: ['Mfano wa awali','Lugha','Anza','Rudi','Wasifu','Manispaa','Mpango wako','Maendeleo','Weka alama ya kukamilika','Ondoa alama','Fungua mwongozo','Taarifa rasmi','Maneno muhimu','Funga','Tafuta maneno','Hakuna matokeo.','Huu ni mwongozo wa jumla. Mahitaji yanategemea hali yako. Angalia vyanzo rasmi.','Mfano huu haukusanyi taarifa binafsi. Maendeleo yanabaki wakati ukurasa umefunguliwa tu.','Hatua','Chagua','Mwongozo','Kuhusu mfano','Huduma za eneo','Mpangilio unaopendekezwa','Anza tena']
};
const taskKeys = ['police','nationalId','healthcare','bank','bankid','municipalityServices'];
const descriptions = {
  English: ['Check UDI for registration and residence rules that apply to your citizenship and situation.','Read how to report a move and obtain an identification number from the Tax Administration.','Check your rights to a regular GP and how to find or change one on Helsenorge.','Ask a bank about opening an account and which documents it requires.','Compare electronic ID options and ask your bank about BankID.','Explore local services and contact your municipality for advice.'],
  Persian: ['قوانین ثبت‌نام و اقامت متناسب با وضعیت و تابعیت خود را در UDI بررسی کنید.','درباره اعلام نقل مکان و دریافت شماره شناسایی از اداره مالیات بخوانید.','حقوق خود درباره پزشک خانواده و روش یافتن یا تغییر آن را در Helsenorge بررسی کنید.','درباره افتتاح حساب و مدارک لازم از بانک بپرسید.','گزینه‌های شناسه الکترونیکی را مقایسه کنید و درباره BankID از بانک بپرسید.','خدمات محلی را بررسی کنید و برای راهنمایی با شهرداری تماس بگیرید.'],
  Arabic: ['تحقق من قواعد التسجيل والإقامة التي تنطبق على جنسيتك ووضعك لدى UDI.','اقرأ عن الإبلاغ عن الانتقال والحصول على رقم تعريف من إدارة الضرائب.','تحقق من حقك في طبيب عام وكيفية العثور عليه أو تغييره في Helsenorge.','اسأل البنك عن فتح حساب والوثائق المطلوبة.','قارن خيارات الهوية الإلكترونية واسأل البنك عن BankID.','استكشف الخدمات المحلية واتصل بالبلدية للحصول على إرشاد.'],
  Spanish: ['Consulta en UDI las normas de registro y residencia según tu situación y nacionalidad.','Consulta cómo notificar una mudanza y obtener un número de identificación.','Comprueba tus derechos a un médico de cabecera y cómo encontrarlo o cambiarlo.','Pregunta al banco cómo abrir una cuenta y qué documentos necesita.','Compara las opciones de identificación electrónica y pregunta al banco por BankID.','Explora los servicios locales y consulta al municipio.'],
  Turkish: ['Vatandaşlığınıza ve durumunuza uygun kayıt ve ikamet kurallarını UDI üzerinden kontrol edin.','Taşınmayı bildirme ve kimlik numarası alma hakkında bilgi edinin.','Aile hekimi hakkınızı ve hekim bulma veya değiştirme yollarını Helsenorge üzerinden kontrol edin.','Hesap açmak ve gerekli belgeler için bankaya danışın.','Elektronik kimlik seçeneklerini karşılaştırın ve BankID için bankaya danışın.','Yerel hizmetleri inceleyin ve belediyeden bilgi alın.'],
  Swahili: ['Angalia sheria za usajili na ukaazi zinazokuhusu kwenye UDI.','Soma jinsi ya kuripoti kuhama na kupata nambari ya utambulisho.','Angalia haki yako ya daktari wa familia na jinsi ya kumpata au kumbadilisha.','Uliza benki jinsi ya kufungua akaunti na nyaraka zinazohitajika.','Linganisha vitambulisho vya kielektroniki na uulize benki kuhusu BankID.','Chunguza huduma za eneo na uulize manispaa kwa mwongozo.']
};
const officialLinks = {
  police: 'https://www.udi.no/en/',
  nationalId: 'https://www.skatteetaten.no/en/person/national-registry/moving/to-norway/',
  healthcare: 'https://www.helsenorge.no/en/change-doctor-gp/about/',
  bank: 'https://www.finansnorge.no/en/tema/new-in-norway/opening-a-bank-account-in-norway/',
  bankid: 'https://www.norge.no/en/logging-public-services/46',
  municipalityServices: null
};
const municipalities = {
  Oslo: 'https://www.oslo.kommune.no/',
  Trondheim: 'https://www.trondheim.kommune.no/',
  Bergen: 'https://www.bergen.kommune.no/'
};
const profileKeys = ['student','worker','family','refugee','other'];
// This is a suggested reading order, never an eligibility decision.
const priorities = {
  student: ['nationalId','police','healthcare'],
  worker: ['police','nationalId','bank'],
  family: ['police','nationalId','municipalityServices'],
  refugee: ['municipalityServices','healthcare','police'],
  other: []
};
function getOrder(profile) {
  const first = priorities[profile] || [];
  return [...first, ...taskKeys.filter(key => !first.includes(key))];
}
function getUi(language) {
  const row = uiRows[language] || uiRows.English;
  return Object.fromEntries(uiKeys.map((key, i) => [key, row[i]]));
}
function getProgress(done) {
  return taskKeys.filter(key => done.has(key)).length;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
if (typeof module !== 'undefined') {
  module.exports = { languages, uiRows, uiKeys, descriptions, taskKeys, officialLinks, municipalities, getOrder, getUi, getProgress, escapeHtml };
}

if (typeof document !== 'undefined') {
  const app = document.getElementById('app');
  const state = { language: 'English', page: 'welcome', profile: null, municipality: 'Oslo', done: new Set(), task: null, history: [] };
  const e = escapeHtml;
  const ui = () => getUi(state.language);
  const intro = () => translations.text[state.language];
  const plan = () => translations.planText[state.language];
  const glossary = () => translations.glossary[state.language];
  const direction = () => ['Persian','Arabic'].includes(state.language) ? 'rtl' : 'ltr';
  const profileLabel = key => intro()[key] || key;
  const taskLink = key => officialLinks[key] || municipalities[state.municipality];
  const button = (label, action, value = '', cls = 'primary') =>
    `<button type="button" class="${cls}" data-action="${action}" data-value="${e(value)}">${e(label)}</button>`;
  function navigate(page, task = null) {
    state.history.push({ page: state.page, task: state.task });
    state.page = page;
    state.task = task;
    render(true);
  }
  function back() {
    const previous = state.history.pop();
    if (previous) { Object.assign(state, previous); render(true); }
  }
  function toolbar() {
    return `<div class="toolbar"><label for="language">${e(ui().language)}</label>
      <select id="language" data-change="language">${Object.entries(languages).map(([key, info]) =>
        `<option value="${key}" ${key === state.language ? 'selected' : ''}>${e(info.label)}</option>`).join('')}</select></div>`;
  }
  function welcome() {
    const t = intro(), u = ui();
    return `<section class="hero">
      <div class="hero-copy"><p class="eyebrow">NORWAY · SETTLEMENT GUIDE</p>
      <h1>${e(t.title)}</h1><p class="lead">${e(t.subtitle)}</p>
      <div class="actions">${button(t.button, 'start')}</div></div>
      <aside class="hero-panel"><span class="flag" aria-hidden="true">🇳🇴</span>
      <h2>${e(u.steps)}</h2><ul class="feature-list">
      ${taskKeys.map(key => `<li>${e(plan()[key])}</li>`).join('')}</ul></aside>
      </section><p class="notice">${e(u.notice)}</p>`;
  }
  function profile() {
    const t = intro(), u = ui();
    return `${button(u.back, 'back', '', 'secondary')}<section class="content">
      <p class="eyebrow">01 / 02</p><h1>${e(t.profileTitle)}</h1><p class="lead">${e(t.profileSubtitle)}</p>
      <div class="profile-grid">${profileKeys.map(key =>
        `<button type="button" class="profile-option ${state.profile === key ? 'selected' : ''}" data-action="profile" data-value="${key}" aria-pressed="${state.profile === key}">${e(t[key])}</button>`).join('')}</div>
      <div class="field"><label for="municipality">${e(u.municipality)}</label>
      <select id="municipality" data-change="municipality">${Object.keys(municipalities).map(city =>
        `<option ${city === state.municipality ? 'selected' : ''}>${e(city)}</option>`).join('')}</select></div>
      <button type="button" class="primary" data-action="plan" ${state.profile ? '' : 'disabled'}>${e(t.continue)}</button>
      </section>`;
  }
  function dashboard() {
    const p = plan(), u = ui(), count = getProgress(state.done);
    return `${button(u.back, 'back', '', 'secondary')}<section class="content">
      <p class="eyebrow">02 / 02</p><h1>${e(u.plan)}</h1>
      <p class="lead">${e(u.profile)}: <strong>${e(profileLabel(state.profile))}</strong> · ${e(state.municipality)}</p>
      <div class="progress-label">${e(u.progress)} <strong>${count} / ${taskKeys.length}</strong></div>
      <progress value="${count}" max="${taskKeys.length}" aria-label="${e(u.progress)}"></progress>
      <p class="muted">${e(u.notRequired)}</p>
      <div class="task-list">${getOrder(state.profile).map((key, i) =>
        `<button type="button" class="task-card ${state.done.has(key) ? 'completed' : ''}" data-action="task" data-value="${key}">
        <span class="number">${state.done.has(key) ? '✓' : i + 1}</span><span><strong>${e(p[key])}</strong><small>${e(u.open)}</small></span></button>`).join('')}</div>
      <div class="actions">${button(u.help, 'help', '', 'secondary')}${button(u.reset, 'reset', '', 'secondary')}</div>
      </section>`;
  }
  function task() {
    const key = state.task, u = ui(), index = taskKeys.indexOf(key);
    if (index < 0) return dashboard();
    const done = state.done.has(key);
    return `${button(u.back, 'back', '', 'secondary')}<section class="content">
      <p class="eyebrow">${e(u.guide)}</p><h1>${e(plan()[key])}</h1>
      <p class="lead">${e(descriptions[state.language][index])}</p>
      <div class="info"><h2>${e(u.official)}</h2><p>${e(u.notice)}</p>
      <a class="primary link" href="${e(taskLink(key))}" target="_blank" rel="noopener noreferrer">${e(u.official)} ↗</a></div>
      ${key === 'healthcare' ? `<div class="info"><h2>${e(translations.healthcareText[state.language].keyTerms)}</h2>
        ${button(u.help, 'help', '', 'secondary')}</div>` : ''}
      <div class="actions">${button(done ? u.undo : u.done, 'toggle', key, 'secondary')}</div>
      </section>`;
  }
  function help() {
    const u = ui(), g = glossary();
    return `${button(u.back, 'back', '', 'secondary')}<section class="content"><h1>${e(u.help)}</h1>
      <label for="term-search">${e(u.search)}</label><input id="term-search" type="search" placeholder="${e(u.search)}">
      <div id="terms">${['nationalId','dNumber','fastlege','bankId'].map(key =>
        `<details class="term"><summary>${e(g[key+'Title'])}</summary><p>${e(g[key+'Desc'])}</p></details>`).join('')}</div>
      <p id="no-results" hidden>${e(u.noResults)}</p></section>`;
  }
  function render(focus = false) {
    document.documentElement.lang = languages[state.language].code;
    document.documentElement.dir = direction();
    document.getElementById('demo-badge').textContent = ui().prototype;
    const pages = { welcome, profile, dashboard, task, help };
    app.innerHTML = toolbar() + pages[state.page]();
    document.getElementById('footer').innerHTML = `<p>${e(ui().privacy)}</p>`;
    if (focus) { app.focus(); window.scrollTo(0, 0); }
  }
  app.addEventListener('click', event => {
    const b = event.target.closest('button[data-action]');
    if (!b || b.disabled) return;
    const { action, value } = b.dataset;
    if (action === 'start') navigate('profile');
    else if (action === 'back') back();
    else if (action === 'profile' && profileKeys.includes(value)) {
      state.profile = value;
      render();
      app.querySelector(`[data-action="profile"][data-value="${value}"]`).focus();
    }
    else if (action === 'plan' && state.profile) navigate('dashboard');
    else if (action === 'task' && taskKeys.includes(value)) navigate('task', value);
    else if (action === 'help') navigate('help');
    else if (action === 'toggle' && taskKeys.includes(value)) {
      if (state.done.has(value)) state.done.delete(value); else state.done.add(value);
      render();
      app.querySelector('[data-action="toggle"]').focus();
    }
    else if (action === 'reset') {
      state.page = 'welcome'; state.profile = null; state.task = null;
      state.done.clear(); state.history = []; state.municipality = 'Oslo'; render(true);
    }
  });
  app.addEventListener('change', event => {
    const { change } = event.target.dataset;
    if (change === 'language' && Object.hasOwn(languages, event.target.value)) {
      state.language = event.target.value; render(); document.getElementById('language').focus();
    }
    if (change === 'municipality' && Object.hasOwn(municipalities, event.target.value)) {
      state.municipality = event.target.value;
    }
  });
  app.addEventListener('input', event => {
    if (event.target.id !== 'term-search') return;
    const query = event.target.value.trim().toLocaleLowerCase();
    let matches = 0;
    app.querySelectorAll('.term').forEach(item => {
      const found = item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !found; if (found) matches++;
    });
    document.getElementById('no-results').hidden = matches > 0;
  });
  render();
}
