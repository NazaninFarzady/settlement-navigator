'use strict';

const DATA = {
  cities: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Tromsø'],
  situations: [
    { id: 'student', label: 'Student', icon: '🎓' },
    { id: 'worker', label: 'Worker', icon: '💼' },
    { id: 'family', label: 'Family', icon: '👨‍👩‍👧' },
    { id: 'jobseeker', label: 'Job seeker', icon: '🔎' }
  ],
  pathway: [
    {
      id: 'residence', order: 1, title: 'Confirm your residence rights', icon: '🛂', priority: 'High', time: 'Varies by case',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'Make sure your permit, registration or other legal basis for staying in Norway is correct.',
      why: 'Your residence status affects work, study, family rights and access to public services.',
      how: ['Check the decision or registration information you received.', 'Read the instructions for your citizenship and situation.', 'Book an appointment when the official guidance tells you to do so.'],
      needs: ['Passport or national ID card', 'Decision letter or registration documents', 'Work, study or family documentation'],
      warning: 'Rules differ for Nordic, EU/EEA and non-EU/EEA citizens. Always use the guidance that matches your citizenship.',
      source: 'Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/', next: 'identity-number'
    },
    {
      id: 'identity-number', order: 2, title: 'Get a Norwegian identification number', icon: '🪪', priority: 'High', time: 'Processing time varies',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'You may receive a national identity number or a D number depending on your stay and registration.',
      why: 'The number is widely used for tax, banking, healthcare, employment and digital services.',
      how: ['Check whether registration happens through the Tax Administration, police or another authority.', 'Attend an identity check when required.', 'Keep the letter confirming your number.'],
      needs: ['Valid identity document', 'Proof of your reason for staying', 'Norwegian address when available'],
      warning: 'A D number and a national identity number are not the same. The authority decides which one applies.',
      source: 'Norwegian Tax Administration', url: 'https://www.skatteetaten.no/en/person/foreign/norwegian-identification-number/', next: 'address'
    },
    {
      id: 'address', order: 3, title: 'Register your address', icon: '🏠', priority: 'High', time: 'Usually a few minutes online',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'Keep your registered address updated when you move to or within Norway.',
      why: 'Authorities use your address for official communication and several services depend on correct registration.',
      how: ['Check whether your move must be reported.', 'Submit the move notification through the official service.', 'Update private services such as your bank, university and employer separately.'],
      needs: ['Identification number when available', 'New address', 'Moving date'],
      warning: 'Changing your address with one private company does not automatically update the National Population Register.',
      source: 'Norwegian Tax Administration — Moving', url: 'https://www.skatteetaten.no/en/person/national-registry/moving/', next: 'bank-account'
    },
    {
      id: 'bank-account', order: 4, title: 'Open a Norwegian bank account', icon: '🏦', priority: 'High', time: 'From days to several weeks',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'A Norwegian bank account makes it easier to receive salary, pay bills and use local payment services.',
      why: 'Employers and many Norwegian services expect a local account. It is commonly needed before getting BankID.',
      how: ['Compare banks and their requirements.', 'Apply online or arrange an appointment.', 'Complete the bank’s identity and customer-control process.'],
      needs: ['Passport or accepted ID', 'Norwegian identification number when required', 'Proof of address or purpose of stay'],
      warning: 'Requirements and processing times differ between banks. Contact the bank directly before visiting.',
      source: 'Finance Norway — Banking in Norway', url: 'https://www.finansnorge.no/en/', next: 'bankid'
    },
    {
      id: 'bankid', order: 5, title: 'Get BankID', icon: '🔐', priority: 'High', time: 'Depends on your bank',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'BankID is a widely used electronic identity and digital-signature solution in Norway.',
      why: 'It is used to access banking, public services, health services and many private digital services.',
      how: ['Open an account with a bank that issues BankID.', 'Ask the bank about its eligibility and identification requirements.', 'Activate and protect your BankID credentials.'],
      needs: ['Norwegian bank relationship', 'Accepted identification', 'Requirements set by your bank'],
      warning: 'Never share your BankID password, code or approval request with anyone.',
      source: 'BankID', url: 'https://bankid.no/en', next: 'tax-card'
    },
    {
      id: 'tax-card', order: 6, title: 'Check your tax card', icon: '🧾', priority: 'High', time: 'Often available digitally after registration',
      profiles: ['worker', 'jobseeker'],
      what: 'A tax deduction card tells an employer how much tax to deduct from your salary.',
      why: 'Without the correct tax information, your employer may have to deduct a higher percentage.',
      how: ['Register the necessary employment and income information.', 'Check your tax card online when you have access.', 'Update expected income or deductions when your situation changes.'],
      needs: ['Employment details', 'Expected annual income', 'Identification number'],
      warning: 'The tax card is not a final tax calculation. You remain responsible for checking that the information is reasonable.',
      source: 'Norwegian Tax Administration — Tax deduction cards', url: 'https://www.skatteetaten.no/en/person/taxes/tax-deduction-card-and-advance-tax/', next: 'healthcare'
    },
    {
      id: 'semester', order: 6, title: 'Complete semester registration', icon: '📚', priority: 'High', time: 'About 10–20 minutes',
      profiles: ['student'],
      what: 'Universities normally require semester registration, course registration and payment of any applicable semester fee.',
      why: 'This can be necessary to keep student status, access learning systems and receive a student ID.',
      how: ['Follow your institution’s registration instructions.', 'Register for courses and examinations.', 'Pay the semester fee when applicable and activate your student ID.'],
      needs: ['Student account', 'Admission information', 'Course plan'],
      warning: 'Deadlines differ by institution and programme. Use your university’s official information.',
      source: 'Study in Norway', url: 'https://studyinnorway.no/', next: 'healthcare'
    },
    {
      id: 'kindergarten-school', order: 6, title: 'Arrange kindergarten or school', icon: '🧒', priority: 'High', time: 'Application periods vary',
      profiles: ['family'],
      what: 'Families may need to apply for kindergarten or contact the municipality about school placement.',
      why: 'Applications can have deadlines, documentation requirements and waiting periods.',
      how: ['Read your municipality’s rules.', 'Apply for kindergarten or contact the school service.', 'Provide requested documents and respond to offers.'],
      needs: ['Child and guardian details', 'Address', 'Relevant documentation'],
      warning: 'Kindergarten admission and school placement are municipal services, so local procedures matter.',
      source: 'Oslo Municipality — Kindergarten and school', url: 'https://www.oslo.kommune.no/english/', next: 'healthcare'
    },
    {
      id: 'healthcare', order: 7, title: 'Understand healthcare access', icon: '🩺', priority: 'Medium', time: 'Read in 10 minutes',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'Learn how general practitioners, out-of-hours medical services, emergency care and digital health services work.',
      why: 'Knowing the correct service can save time and help you act appropriately when health problems occur.',
      how: ['Check your rights and GP status.', 'Save important health phone numbers.', 'Use Helsenorge for available digital services.'],
      needs: ['Identification number for some digital services', 'Contact information', 'Information about your rights'],
      warning: 'Call 113 for life-threatening emergencies. For urgent but non-life-threatening care, call 116 117.',
      source: 'Helsenorge', url: 'https://www.helsenorge.no/en/', next: 'digital-mailbox'
    },
    {
      id: 'digital-mailbox', order: 8, title: 'Set up digital public communication', icon: '📬', priority: 'Medium', time: 'Around 10 minutes',
      profiles: ['student', 'worker', 'family', 'jobseeker'],
      what: 'Public authorities often send important letters digitally through approved services.',
      why: 'A digital mailbox can help you receive official documents faster and keep them organised.',
      how: ['Read the official comparison of digital mailbox providers.', 'Choose a provider.', 'Activate notifications and keep your contact details updated.'],
      needs: ['Electronic ID such as BankID', 'Email address', 'Mobile number'],
      warning: 'Check notifications regularly. Important deadlines may be included in official letters.',
      source: 'Norge.no — Digital mailbox', url: 'https://www.norge.no/en/digital-citizen/digital-mailbox', next: null
    }
  ],
  daily: [
    { id: 'transport', title: 'Transport', icon: '🚌', summary: 'Tickets, travel planning and local transport.', what: 'Oslo public transport includes metro, tram, bus, local train and ferry services.', why: 'Using the correct ticket and checking service updates makes daily travel easier.', options: ['Single ticket', '24-hour and 7-day tickets', '30-day ticket', 'Student or youth discounts when eligible'], how: ['Use the Ruter app or official website to plan a trip.', 'Buy a valid ticket before travelling.', 'Check zones and disruption messages.'], links: [['Ruter', 'https://ruter.no/en/'], ['Vy', 'https://www.vy.no/en']] },
    { id: 'emergency', title: 'Emergency', icon: '🚨', summary: 'Who to call and what to do in urgent situations.', what: 'Norway uses different numbers for police, fire and medical emergencies.', why: 'Choosing the correct number helps emergency services respond effectively.', options: ['113 — medical emergency', '112 — police emergency', '110 — fire', '116 117 — out-of-hours medical service'], how: ['State where you are.', 'Explain what happened.', 'Follow the operator’s instructions and do not end the call too early.'], links: [['Helsenorge emergency information', 'https://www.helsenorge.no/en/help-services-in-the-municipalities/out-of-hours-medical-service/'], ['Police in Norway', 'https://www.politiet.no/en/']] },
    { id: 'healthcare-daily', title: 'Healthcare', icon: '🩺', summary: 'GP, pharmacy, urgent care and Helsenorge.', what: 'Healthcare services include general practitioners, pharmacies, municipal urgent care and hospitals.', why: 'The right entry point depends on how urgent the health problem is.', options: ['General practitioner', 'Pharmacy', 'Out-of-hours medical service', 'Emergency department'], how: ['Use your GP for ordinary health concerns.', 'Call 116 117 when help cannot wait but the situation is not life-threatening.', 'Call 113 for life-threatening emergencies.'], links: [['Helsenorge', 'https://www.helsenorge.no/en/']] },
    { id: 'grocery', title: 'Grocery and shopping', icon: '🛒', summary: 'Shops, opening hours, deposits and payment.', what: 'Norwegian grocery shopping includes supermarket chains, smaller shops and international food stores.', why: 'Opening hours, Sunday rules and bottle-deposit systems may differ from what newcomers expect.', options: ['Supermarkets', 'Discount grocery stores', 'International shops', 'Online grocery delivery'], how: ['Compare unit prices, not only package prices.', 'Return bottles and cans marked with a deposit symbol.', 'Check Sunday opening before travelling.'], links: [['Visit Oslo practical information', 'https://www.visitoslo.com/en/']] },
    { id: 'waste', title: 'Waste and recycling', icon: '♻️', summary: 'Sort food, plastic, paper, glass and residual waste.', what: 'Waste sorting rules are set locally and may differ by municipality and housing association.', why: 'Correct sorting reduces waste and helps you avoid problems in shared housing.', options: ['Food waste', 'Plastic packaging', 'Paper and cardboard', 'Glass and metal', 'Residual waste', 'Hazardous and electronic waste'], how: ['Check the bins available where you live.', 'Use the municipality’s sorting guide.', 'Take hazardous and electronic waste to approved collection points.'], links: [['Oslo Municipality — Waste and recycling', 'https://www.oslo.kommune.no/english/waste-and-recycling/']] },
    { id: 'housing', title: 'Housing', icon: '🏠', summary: 'Renting, deposit accounts, utilities and moving.', what: 'Housing tasks include understanding the contract, paying deposit safely and arranging electricity or internet.', why: 'A written contract and correct deposit arrangement protect both tenant and landlord.', options: ['Private rental', 'Student housing', 'Cooperative or owned housing', 'Temporary accommodation'], how: ['Read the full contract before signing.', 'Use a legal deposit account rather than paying deposit directly to a landlord.', 'Photograph the home when moving in and report defects in writing.'], links: [['Consumer Council — Renting a home', 'https://www.forbrukerradet.no/forside/house-and-home/renting/'], ['Tenancy Act information', 'https://www.regjeringen.no/en/topics/housing-and-property/innsikt/the-tenancy-act/id270390/']] },
    { id: 'phone', title: 'Phone and internet', icon: '📱', summary: 'Mobile subscriptions, prepaid plans and broadband.', what: 'Mobile and internet services are sold by several providers with different coverage and identification requirements.', why: 'A Norwegian number is useful for appointments, services and identity verification.', options: ['Prepaid mobile plan', 'Monthly mobile subscription', 'Home broadband', 'Mobile broadband'], how: ['Compare coverage and total monthly cost.', 'Check binding periods and activation fees.', 'Use secure Wi-Fi and protect account credentials.'], links: [['Norwegian Communications Authority', 'https://www.nkom.no/english']] },
    { id: 'banking', title: 'Banking and payments', icon: '💳', summary: 'Cards, invoices, Vipps and safe digital payments.', what: 'Card payments and digital banking are common. Invoices often include account and reference information.', why: 'Understanding payment methods helps avoid late fees and fraud.', options: ['Bank card', 'Online bank', 'Vipps when eligible', 'Electronic invoices and direct debit'], how: ['Check invoice due dates.', 'Verify recipients before approving payments.', 'Never share BankID credentials.'], links: [['BankID security', 'https://bankid.no/en']] },
    { id: 'winter', title: 'Winter', icon: '❄️', summary: 'Clothing, icy streets, darkness and home safety.', what: 'Norwegian winter can involve snow, ice, short daylight hours and rapid weather changes.', why: 'Suitable clothing and planning reduce injuries and make travel more comfortable.', options: ['Layered clothing', 'Reflective items', 'Ice grips', 'Weather and road alerts'], how: ['Check the forecast before travelling.', 'Wear visible reflectors in darkness.', 'Use shoes with good grip and consider removable ice grips.'], links: [['Norwegian weather service', 'https://www.yr.no/en']] },
    { id: 'community', title: 'Community and events', icon: '🤝', summary: 'Libraries, volunteering, sports and local activities.', what: 'Libraries, volunteer centres, clubs and neighbourhood events can help newcomers build local connections.', why: 'Social participation supports language learning, wellbeing and a sense of belonging.', options: ['Public libraries', 'Volunteer work', 'Sports clubs', 'Language cafés', 'Local cultural events'], how: ['Check municipal event calendars.', 'Ask your local library about activities.', 'Join one recurring activity rather than trying many at once.'], links: [['Oslo Municipality English pages', 'https://www.oslo.kommune.no/english/'], ['Volunteer Norway', 'https://www.frivillighetnorge.no/english']] }
  ],
  news: [
    { id: 'n1', city: 'Oslo', date: 'Today', source: 'Ruter', title: 'Check planned public transport changes', summary: 'Review local route updates before travelling during maintenance periods.', topics: ['transport', 'city'], audience: ['student', 'worker', 'family', 'jobseeker'], important: true, url: 'https://ruter.no/en/service-disruptions/' },
    { id: 'n2', city: 'All cities', date: 'This week', source: 'UDI', title: 'Review immigration information that matches your case', summary: 'Permit and registration guidance depends on citizenship and reason for staying.', topics: ['immigration'], audience: ['student', 'worker', 'family', 'jobseeker'], important: true, url: 'https://www.udi.no/en/' },
    { id: 'n3', city: 'All cities', date: 'This month', source: 'Study in Norway', title: 'Students: check institutional deadlines', summary: 'Semester registration, course registration and examination deadlines vary by institution.', topics: ['student', 'university'], audience: ['student'], important: false, url: 'https://studyinnorway.no/' },
    { id: 'n4', city: 'All cities', date: 'This month', source: 'Norwegian Tax Administration', title: 'Workers: review tax information after changes', summary: 'Income changes may affect the information used in your tax deduction card.', topics: ['work', 'immigration'], audience: ['worker', 'jobseeker'], important: false, url: 'https://www.skatteetaten.no/en/person/taxes/tax-deduction-card-and-advance-tax/' },
    { id: 'n5', city: 'Oslo', date: 'This week', source: 'Oslo Municipality', title: 'Find local services and city announcements', summary: 'Municipal pages contain information about waste, schools, health, culture and local services.', topics: ['city', 'daily-life'], audience: ['student', 'worker', 'family', 'jobseeker'], important: false, url: 'https://www.oslo.kommune.no/english/' },
    { id: 'n6', city: 'All cities', date: 'Seasonal', source: 'Helsenorge', title: 'Save urgent healthcare numbers', summary: 'Use 113 for life-threatening emergencies and 116 117 for urgent out-of-hours medical help.', topics: ['health', 'daily-life'], audience: ['student', 'worker', 'family', 'jobseeker'], important: true, url: 'https://www.helsenorge.no/en/' }
  ]
};

const DEFAULT_STATE = {
  profile: 'student',
  city: 'Oslo',
  language: 'English',
  completed: [],
  newsTopics: ['transport', 'city', 'immigration', 'student'],
  loggedIn: false,
  assistantOpen: false,
  messages: [{ role: 'bot', text: 'Hi! I can explain Norwegian terms, suggest your next step, search the guide, or open a page.' }]
};

let state = loadState();
const root = document.getElementById('app-root');

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('todayNorwayV6') || '{}');
    return { ...DEFAULT_STATE, ...saved, messages: DEFAULT_STATE.messages };
  } catch (error) {
    return { ...DEFAULT_STATE };
  }
}
function saveState() {
  const persisted = { ...state, assistantOpen: false, messages: undefined };
  localStorage.setItem('todayNorwayV6', JSON.stringify(persisted));
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function currentRoute() {
  const raw = location.hash.slice(1) || '/home';
  const [path, query = ''] = raw.split('?');
  return { path, params: new URLSearchParams(query) };
}
function go(path) { location.hash = path; }
function goBack(fallback = '/home') {
  if (history.length > 1) history.back();
  else go(fallback);
}
function profileInfo() { return DATA.situations.find(item => item.id === state.profile) || DATA.situations[0]; }
function pathway() { return DATA.pathway.filter(item => item.profiles.includes(state.profile)).sort((a, b) => a.order - b.order); }
function completedCount() { return pathway().filter(item => state.completed.includes(item.id)).length; }
function progressPercent() { const items = pathway(); return items.length ? Math.round(completedCount() / items.length * 100) : 0; }
function nextIncompleteStep() { return pathway().find(item => !state.completed.includes(item.id)) || null; }
function isFutureStep(index, items) {
  const firstIncomplete = items.findIndex(item => !state.completed.includes(item.id));
  return firstIncomplete >= 0 && index > firstIncomplete && !state.completed.includes(items[index].id);
}
function update(patch, shouldRender = true) {
  state = { ...state, ...patch };
  saveState();
  if (shouldRender) render();
}

function statusBar() {
  return `<div class="status-bar"><span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span><span>Today Norway</span></div>`;
}
function bottomNav(active) {
  return `<nav class="bottom-nav" aria-label="Main navigation">
    <a href="#/home" class="${active === 'home' ? 'active' : ''}"><b>⌂</b><span>Home</span></a>
    <a href="#/daily" class="${active === 'daily' ? 'active' : ''}"><b>◫</b><span>Daily Life</span></a>
    <a href="#/news" class="${active === 'news' ? 'active' : ''}"><b>▤</b><span>News</span></a>
    <a href="#/profile" class="${active === 'profile' ? 'active' : ''}"><b>◉</b><span>Profile</span></a>
  </nav>`;
}
function assistantMarkup() {
  return `<button class="chat-fab" data-action="assistant-open" aria-label="Open Ask Today">✦</button>
  <section class="assistant-panel ${state.assistantOpen ? '' : 'hidden'}" aria-label="Ask Today assistant">
    <div class="assistant-header"><div><strong>Ask Today</strong><small>Guide and navigation assistant</small></div><button data-action="assistant-close" aria-label="Close">×</button></div>
    <div class="assistant-messages" id="assistant-messages">${state.messages.map(message => `<div class="bubble ${message.role}">${message.html || escapeHtml(message.text)}</div>`).join('')}</div>
    <div class="prompt-row">
      <button data-prompt="What should I do next?">Next step</button>
      <button data-prompt="What is BankID?">What is BankID?</button>
      <button data-prompt="Show transport">Transport</button>
      <button data-prompt="Emergency numbers">Emergency</button>
    </div>
    <form class="assistant-form" id="assistant-form"><input id="assistant-input" aria-label="Ask a question" placeholder="Ask about Norway…"><button type="submit">Send</button></form>
  </section>`;
}
function shell(title, body, options = {}) {
  const { showBack = true, showNav = true, active = '' } = options;
  return `${statusBar()}<header class="topbar">${showBack ? '<button class="icon-button" data-action="back" aria-label="Back">←</button>' : '<span></span>'}<h1>${escapeHtml(title)}</h1><button class="icon-button" data-action="search" aria-label="Search">⌕</button></header>${body}${showNav ? bottomNav(active) : ''}${assistantMarkup()}`;
}
function infoCard(title, html) { return `<section class="card"><h2>${escapeHtml(title)}</h2>${html}</section>`; }
function newsCards(items) {
  if (!items.length) return '<div class="empty">No updates match the selected filters.</div>';
  return `<div class="news-list">${items.map(item => `<a class="news-card" href="#/article?id=${item.id}">${item.important ? '<span class="important">Important</span>' : ''}<small>${escapeHtml(item.date)} · ${escapeHtml(item.source)}</small><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><b>Read update →</b></a>`).join('')}</div>`;
}

function renderHome() {
  const next = nextIncompleteStep();
  const progress = progressPercent();
  const pathwayCard = next ? `<section class="card">
    <div class="row between"><div><p class="eyebrow">Settlement pathway</p><h2>${progress}% complete</h2></div><span class="round-icon">${next.icon}</span></div>
    <div class="progress"><span style="width:${progress}%"></span></div>
    <p class="muted">Next recommended step</p><h3>${escapeHtml(next.title)}</h3>
    <div class="meta"><span class="priority ${next.priority.toLowerCase()}">${next.priority} priority</span><span>${escapeHtml(next.time)}</span></div>
    <button class="primary full" data-go="/step?id=${next.id}">Continue pathway</button>
    <button class="text-button" data-go="/pathway">View all steps</button>
  </section>` : `<section class="card"><p class="eyebrow">Settlement pathway</p><h2>Completed ✓</h2><p class="muted">You can still review the steps and official sources.</p><button class="secondary full" data-go="/pathway">Review pathway</button></section>`;
  const updates = DATA.news.filter(item => (item.city === state.city || item.city === 'All cities') && item.audience.includes(state.profile)).slice(0, 2);
  root.innerHTML = shell('Today', `<section class="hero"><p class="eyebrow light">${escapeHtml(state.city)} · ${escapeHtml(profileInfo().label)}</p><h2>What matters today?</h2><p>Your practical guide to settling in and living well in Norway.</p><div class="hero-actions"><button data-action="search">⌕ Search</button><button data-action="assistant-open">✦ Ask Today</button></div></section><main class="content">${pathwayCard}<div class="section-heading"><h2>Daily life</h2><a href="#/daily">See all</a></div><div class="quick-grid">${DATA.daily.slice(0, 6).map(item => `<a href="#/daily-item?id=${item.id}"><span>${item.icon}</span><strong>${escapeHtml(item.title)}</strong></a>`).join('')}</div><div class="section-heading"><h2>Important updates</h2><a href="#/news">News feed</a></div>${newsCards(updates)}</main>`, { showBack: false, active: 'home' });
}
function renderPathway() {
  const items = pathway();
  root.innerHTML = shell('Your pathway', `<main class="content"><section class="intro-card"><p class="eyebrow">${escapeHtml(state.city)} · ${escapeHtml(profileInfo().label)}</p><h2>${progressPercent()}% complete</h2><div class="progress"><span style="width:${progressPercent()}%"></span></div><p>Every step remains open. A lock icon only shows that a step usually comes later; it does not block access.</p></section><div class="timeline">${items.map((item, index) => { const done = state.completed.includes(item.id); const future = isFutureStep(index, items); return `<a class="timeline-item ${done ? 'done' : ''}" href="#/step?id=${item.id}"><div class="marker">${done ? '✓' : future ? '🔒' : index + 1}</div><div class="timeline-copy"><div class="row between"><h3>${escapeHtml(item.title)}</h3><span class="priority ${item.priority.toLowerCase()}">${item.priority}</span></div><p>${escapeHtml(item.what)}</p><small>${escapeHtml(item.time)}</small></div><b>›</b></a>`; }).join('')}</div></main>`, { active: '' });
}
function renderStep(id) {
  const items = pathway();
  const item = items.find(step => step.id === id) || DATA.pathway.find(step => step.id === id);
  if (!item) { go('/pathway'); return; }
  const done = state.completed.includes(item.id);
  const next = item.next ? items.find(step => step.id === item.next) : null;
  root.innerHTML = shell(item.title, `<main class="content"><section class="detail-hero"><div class="large-icon">${item.icon}</div><p class="eyebrow">${item.priority} priority</p><h2>${escapeHtml(item.title)}</h2><p class="muted">${escapeHtml(item.time)}</p></section>${infoCard('What is it?', `<p>${escapeHtml(item.what)}</p>`)}${infoCard('Why is it important?', `<p>${escapeHtml(item.why)}</p>`)}${infoCard('How to get it', `<ol>${item.how.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ol>`)}${infoCard('What to prepare', `<ul class="checklist">${item.needs.map(value => `<li>✓ ${escapeHtml(value)}</li>`).join('')}</ul>`)}<section class="card"><h2>Important warning</h2><div class="warning">${escapeHtml(item.warning)}</div></section><section class="card"><p class="eyebrow">Official source</p><a class="source-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.source)} ↗</a></section><button class="${done ? 'secondary' : 'primary'} full" data-complete="${item.id}">${done ? 'Mark as not completed' : 'Mark step completed'}</button>${next ? `<section class="next-step"><div><small>Next step</small><strong>${escapeHtml(next.title)}</strong></div><button data-go="/step?id=${next.id}">Next →</button></section>` : ''}</main>`, { showNav: true, active: '' });
}
function renderDaily() {
  root.innerHTML = shell('Daily Life', `<main class="content"><section class="page-intro"><p class="eyebrow">Living in ${escapeHtml(state.city)}</p><h2>Practical city guide</h2><p>Clear information for common daily needs.</p></section><div class="category-grid">${DATA.daily.map(item => `<a class="category-card" href="#/daily-item?id=${item.id}"><span class="category-icon">${item.icon}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p></div><b>›</b></a>`).join('')}</div></main>`, { active: 'daily' });
}
function renderDailyItem(id) {
  const item = DATA.daily.find(entry => entry.id === id);
  if (!item) { go('/daily'); return; }
  root.innerHTML = shell(item.title, `<main class="content"><section class="detail-hero"><div class="large-icon">${item.icon}</div><h2>${escapeHtml(item.title)}</h2><p class="muted">${escapeHtml(item.summary)}</p></section>${infoCard('What is it?', `<p>${escapeHtml(item.what)}</p>`)}${infoCard('Why does it matter?', `<p>${escapeHtml(item.why)}</p>`)}${infoCard('Available options', `<ul>${item.options.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`)}${infoCard('How to use it', `<ol>${item.how.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ol>`)}<section class="card"><h2>Useful official links</h2>${item.links.map(([name, url]) => `<a class="source-link" href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ↗</a>`).join('')}</section></main>`, { showNav: true, active: 'daily' });
}
function renderNews() {
  const allTopics = ['transport', 'city', 'immigration', 'student', 'university', 'work', 'health', 'daily-life'];
  const items = DATA.news.filter(item => (item.city === state.city || item.city === 'All cities') && item.audience.includes(state.profile) && item.topics.some(topic => state.newsTopics.includes(topic)));
  root.innerHTML = shell('News', `<main class="content"><section class="page-intro"><p class="eyebrow">Personalized feed</p><h2>Important and relevant updates</h2><p>This prototype uses curated demonstration summaries linked to trusted sources.</p></section><label class="field">City<select data-setting="city">${DATA.cities.map(city => `<option ${city === state.city ? 'selected' : ''}>${escapeHtml(city)}</option>`).join('')}</select></label><h3>Topics</h3><div class="chips">${allTopics.map(topic => `<button class="${state.newsTopics.includes(topic) ? 'selected' : ''}" data-topic="${topic}">${escapeHtml(topic.replace('-', ' '))}</button>`).join('')}</div>${newsCards(items)}</main>`, { active: 'news' });
}
function renderArticle(id) {
  const item = DATA.news.find(entry => entry.id === id);
  if (!item) { go('/news'); return; }
  root.innerHTML = shell('News update', `<main class="content"><article class="article"><p class="eyebrow">${escapeHtml(item.date)} · ${escapeHtml(item.source)}</p><h1>${escapeHtml(item.title)}</h1><p class="lead">${escapeHtml(item.summary)}</p><div class="notice">This is a short prototype summary. Open the source for complete and current information.</div><a class="primary full" href="${item.url}" target="_blank" rel="noopener noreferrer">Open source ↗</a></article></main>`, { showNav: true, active: 'news' });
}
function renderProfile() {
  const info = profileInfo();
  root.innerHTML = shell('Profile', `<main class="content"><section class="profile-card"><div class="avatar">${info.icon}</div><h2>${escapeHtml(info.label)}</h2><p>${escapeHtml(state.city)} · ${escapeHtml(state.language)}</p></section><label class="field">Situation<select data-setting="profile">${DATA.situations.map(item => `<option value="${item.id}" ${item.id === state.profile ? 'selected' : ''}>${escapeHtml(item.label)}</option>`).join('')}</select></label><label class="field">City<select data-setting="city">${DATA.cities.map(city => `<option ${city === state.city ? 'selected' : ''}>${escapeHtml(city)}</option>`).join('')}</select></label><label class="field">Language<select data-setting="language">${['English', 'Norsk', 'فارسی', 'العربية'].map(language => `<option ${language === state.language ? 'selected' : ''}>${escapeHtml(language)}</option>`).join('')}</select></label><button class="list-button" data-go="/pathway"><span>🗺</span><div><strong>Settlement pathway</strong><small>${progressPercent()}% complete</small></div><b>›</b></button><button class="list-button" data-action="login"><span>👤</span><div><strong>${state.loggedIn ? 'Logged in locally' : 'Login'}</strong><small>${state.loggedIn ? 'Prototype profile enabled' : 'Optional prototype account'}</small></div><b>›</b></button><button class="danger-button full" data-action="reset">Reset app data</button></main>`, { active: 'profile' });
}
function renderSearch() {
  root.innerHTML = shell('Search', `<main class="content"><input class="search-input" id="search-input" autofocus placeholder="Search BankID, transport, waste…"><div class="search-results" id="search-results"><div class="empty">Search across Pathway, Daily Life and News.</div></div></main>`, { showNav: true, active: '' });
  setTimeout(() => document.getElementById('search-input')?.focus(), 30);
}
function runSearch(query) {
  const box = document.getElementById('search-results');
  if (!box) return;
  const value = query.trim().toLowerCase();
  if (!value) { box.innerHTML = '<div class="empty">Search across Pathway, Daily Life and News.</div>'; return; }
  const records = [
    ...DATA.pathway.map(item => ({ type: 'Pathway', title: item.title, text: `${item.what} ${item.why}`, icon: item.icon, url: `#/step?id=${item.id}` })),
    ...DATA.daily.map(item => ({ type: 'Daily Life', title: item.title, text: `${item.summary} ${item.what}`, icon: item.icon, url: `#/daily-item?id=${item.id}` })),
    ...DATA.news.map(item => ({ type: 'News', title: item.title, text: item.summary, icon: '▤', url: `#/article?id=${item.id}` }))
  ];
  const results = records.filter(item => `${item.title} ${item.text}`.toLowerCase().includes(value));
  box.innerHTML = results.length ? results.map(item => `<a class="search-result" href="${item.url}"><span>${item.icon}</span><div><small>${escapeHtml(item.type)}</small><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.text)}</p></div><b>›</b></a>`).join('') : '<div class="empty">No results found. Try a shorter term.</div>';
}

function assistantReply(input) {
  const text = input.toLowerCase();
  const next = nextIncompleteStep();
  if (text.includes('next')) return next ? { text: `Your next incomplete step is ${next.title}.`, html: `Your next incomplete step is <strong>${escapeHtml(next.title)}</strong>.<br><a href="#/step?id=${next.id}">Open step →</a>` } : { text: 'Your settlement pathway is complete.', html: 'Your settlement pathway is complete. <a href="#/pathway">Review it →</a>' };
  if (text.includes('bankid')) return { text: 'BankID is a digital identity used for banking, public services and digital signing.', html: 'BankID is a digital identity used for banking, public services and digital signing.<br><a href="#/step?id=bankid">Open BankID step →</a>' };
  if (text.includes('emergency') || text.includes('113') || text.includes('urgent')) return { text: 'Call 113 for a life-threatening medical emergency, 112 for police, 110 for fire, and 116 117 for urgent out-of-hours medical care.', html: 'Call <strong>113</strong> for a life-threatening medical emergency, <strong>112</strong> for police, <strong>110</strong> for fire, and <strong>116 117</strong> for urgent out-of-hours care.<br><a href="#/daily-item?id=emergency">Open emergency guide →</a>' };
  if (text.includes('transport') || text.includes('bus') || text.includes('metro') || text.includes('ruter')) return { text: 'Use Ruter for local public transport planning and tickets in Oslo.', html: 'Use Ruter for local public transport planning and tickets in Oslo.<br><a href="#/daily-item?id=transport">Open transport guide →</a>' };
  if (text.includes('waste') || text.includes('recycling')) return { text: 'Waste sorting is local. Check your building’s bins and the municipality sorting guide.', html: 'Waste sorting is local. Check your building’s bins and the municipality sorting guide.<br><a href="#/daily-item?id=waste">Open waste guide →</a>' };
  if (text.includes('search')) return { text: 'Use the app search to find pathway steps, daily-life guides and news.', html: 'Use the app search to find pathway steps, daily-life guides and news.<br><a href="#/search">Open search →</a>' };
  const matchingDaily = DATA.daily.find(item => text.includes(item.title.toLowerCase().split(' ')[0]));
  if (matchingDaily) return { text: matchingDaily.summary, html: `${escapeHtml(matchingDaily.summary)}<br><a href="#/daily-item?id=${matchingDaily.id}">Open guide →</a>` };
  return { text: 'I can help with your next pathway step, BankID, transport, emergency numbers, waste, healthcare, housing or app navigation.' };
}
function sendAssistantMessage(text) {
  const value = text.trim();
  if (!value) return;
  const reply = assistantReply(value);
  state.messages = [...state.messages, { role: 'user', text: value }, { role: 'bot', ...reply }];
  state.assistantOpen = true;
  render();
  setTimeout(() => { const box = document.getElementById('assistant-messages'); if (box) box.scrollTop = box.scrollHeight; }, 0);
}

function render() {
  const route = currentRoute();
  window.scrollTo(0, 0);
  switch (route.path) {
    case '/home': renderHome(); break;
    case '/pathway': renderPathway(); break;
    case '/step': renderStep(route.params.get('id')); break;
    case '/daily': renderDaily(); break;
    case '/daily-item': renderDailyItem(route.params.get('id')); break;
    case '/news': renderNews(); break;
    case '/article': renderArticle(route.params.get('id')); break;
    case '/profile': renderProfile(); break;
    case '/search': renderSearch(); break;
    default: go('/home');
  }
}

root.addEventListener('click', event => {
  const target = event.target.closest('button, [data-go], [data-action], [data-complete], [data-topic]');
  if (!target) return;
  if (target.dataset.go) { go(target.dataset.go); return; }
  if (target.dataset.complete) {
    const id = target.dataset.complete;
    const completed = state.completed.includes(id) ? state.completed.filter(item => item !== id) : [...state.completed, id];
    update({ completed });
    return;
  }
  if (target.dataset.topic) {
    const topic = target.dataset.topic;
    const topics = state.newsTopics.includes(topic) ? state.newsTopics.filter(item => item !== topic) : [...state.newsTopics, topic];
    update({ newsTopics: topics });
    return;
  }
  const action = target.dataset.action;
  if (action === 'back') goBack();
  if (action === 'search') go('/search');
  if (action === 'assistant-open') update({ assistantOpen: true });
  if (action === 'assistant-close') update({ assistantOpen: false });
  if (action === 'login') update({ loggedIn: !state.loggedIn });
  if (action === 'reset' && confirm('Reset all progress and preferences?')) {
    state = { ...DEFAULT_STATE, messages: DEFAULT_STATE.messages };
    saveState();
    go('/home');
    render();
  }
  if (target.dataset.prompt) sendAssistantMessage(target.dataset.prompt);
});
root.addEventListener('change', event => {
  const setting = event.target.dataset.setting;
  if (!setting) return;
  if (setting === 'profile') update({ profile: event.target.value, completed: [] });
  if (setting === 'city') update({ city: event.target.value });
  if (setting === 'language') update({ language: event.target.value });
});
root.addEventListener('input', event => {
  if (event.target.id === 'search-input') runSearch(event.target.value);
});
root.addEventListener('submit', event => {
  if (event.target.id !== 'assistant-form') return;
  event.preventDefault();
  const input = document.getElementById('assistant-input');
  if (input) sendAssistantMessage(input.value);
});
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
