// patient-account.js - Part 1: Patient Account Login, Registration & Sync
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-patient');
  if (btn) btn.addEventListener('click', renderPatientAccountTab);
});

function getLoggedPatient() {
  return JSON.parse(sessionStorage.getItem('vet_active_patient') || 'null');
}

function renderPatientAccountTab() {
  const user = getLoggedPatient();
  if (!user) {
    document.getElementById('app-root').innerHTML = `
      <div class="max-w-md mx-auto space-y-3 py-2">
        <div class="text-center border-b pb-2">
          <h2 class="text-lg font-bold text-teal-900">👤 রোগী ও খামারি অ্যাকাউন্ট</h2>
          <p class="text-xs text-slate-500">আপনার সব প্রেসক্রিপশন, ল্যাব রিপোর্ট এবং ডাক্তার ভিজিটের ইতিহাস দেখুন</p>
        </div>
        <div class="bg-teal-50 border border-teal-200 rounded-xl p-3.5 space-y-2.5 text-xs">
          <input id="pa-name" placeholder="আপনার নাম (নতুন অ্যাকাউন্টের জন্য)" class="w-full p-2 border rounded-lg bg-white">
          <input id="pa-phone" type="tel" placeholder="মোবাইল নম্বর (যেমন: 017...) *" class="w-full p-2 border rounded-lg bg-white">
          <input id="pa-pin" type="password" placeholder="৪ সংখ্যার গোপন পিন (PIN) *" class="w-full p-2 border rounded-lg bg-white">
          <button onclick="loginOrRegisterPatient()" class="w-full bg-teal-700 text-white py-2.5 rounded-lg font-bold shadow">🔐 অ্যাকাউন্টে প্রবেশ করুন</button>
          <p class="text-[10px] text-slate-500 text-center">নতুন হলে নাম, মোবাইল ও পিন দিয়ে প্রথমবার প্রবেশ করলেই অ্যাকাউন্ট তৈরি হয়ে যাবে।</p>
        </div>
      </div>`;
    return;
  }
  renderPatientDashboard(user);
}
// patient-account.js - Part 2: Authentication & Unified Health Timeline
function loginOrRegisterPatient() {
  const name = document.getElementById('pa-name').value.trim();
  const phone = document.getElementById('pa-phone').value.trim();
  const pin = document.getElementById('pa-pin').value.trim();
  if (phone.length < 6 || pin.length < 4) return alert('সঠিক মোবাইল নম্বর এবং কমপক্ষে ৪ সংখ্যার পিন দিন!');

  const accounts = JSON.parse(localStorage.getItem('vet_patient_accounts') || '{}');
  if (accounts[phone]) {
    if (accounts[phone].pin !== pin) return alert('❌ ভুল পিন! সঠিক পিন দিন।');
  } else {
    accounts[phone] = { name: name || 'সম্মানিত খামারি', phone, pin, created: new Date().toLocaleDateString('bn-BD') };
    localStorage.setItem('vet_patient_accounts', JSON.stringify(accounts));
  }
  sessionStorage.setItem('vet_active_patient', JSON.stringify(accounts[phone]));
  renderPatientAccountTab();
}

function logoutPatient() {
  sessionStorage.removeItem('vet_active_patient');
  renderPatientAccountTab();
}

function renderPatientDashboard(user) {
  const allEhr = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]').filter(r => r.phone && r.phone.includes(user.phone));
  const visits = JSON.parse(localStorage.getItem('vet_tele_serials') || '[]').filter(s => s.phone && s.phone.includes(user.phone));
  const rxList = allEhr.filter(r => !r.id?.startsWith('LAB-'));
  const labList = allEhr.filter(r => r.id?.startsWith('LAB-') || r.fileData);

  document.getElementById('app-root').innerHTML = `
    <div class="space-y-4">
      <div class="flex justify-between items-center bg-teal-800 text-white p-3 rounded-xl">
        <div>
          <h2 class="font-bold text-sm">👤 ${user.name} (${user.phone})</h2>
          <p class="text-[11px] text-teal-100">মোট ভিজিট: ${visits.length + rxList.length} | প্রেসক্রিপশন: ${rxList.length} | রিপোর্ট: ${labList.length}</p>
        </div>
        <button onclick="logoutPatient()" class="bg-white/20 px-2.5 py-1 rounded-lg text-xs font-bold">লগআউট</button>
      </div>
      <div id="pa-visits-sec" class="space-y-1.5"></div>
      <div id="pa-rx-sec" class="space-y-1.5"></div>
      <div id="pa-lab-sec" class="space-y-1.5"></div>
    </div>`;
  renderPatientSections(visits, rxList, labList);
}
// patient-account.js - Part 3: Doctor Visits, Prescriptions & Lab Reports List
function renderPatientSections(visits, rxList, labList) {
  const vHtml = [...visits.map(v => ({ date: v.date, doc: v.doctor || 'অনলাইন/চেম্বার ভেটেরিনারি ডাক্তার', issue: v.issue })),
                 ...rxList.map(r => ({ date: r.date, doc: r.doctor || 'রেজিস্টার্ড ভেট ডক্টর', issue: r.dx || r.animal }))];

  document.getElementById('pa-visits-sec').innerHTML = `
    <h3 class="font-bold text-xs text-indigo-900 bg-indigo-50 p-2 rounded-lg">🩺 ১. ডাক্তার দেখানোর ইতিহাস (${vHtml.length} বার)</h3>
    ${vHtml.length ? vHtml.map(v => `<div class="border p-2 rounded-lg text-xs flex justify-between"><span><b>${v.doc}</b> — ${v.issue}</span><span class="text-slate-500">📅 ${v.date}</span></div>`).join('') : '<p class="text-[11px] text-slate-400 px-2">কোনো ভিজিট রেকর্ড নেই।</p>'}`;

  document.getElementById('pa-rx-sec').innerHTML = `
    <h3 class="font-bold text-xs text-emerald-900 bg-emerald-50 p-2 rounded-lg">📄 ২. সংরক্ষিত সব প্রেসক্রিপশন (${rxList.length}টি)</h3>
    ${rxList.length ? rxList.map(r => `<div class="border border-emerald-200 p-2.5 rounded-lg text-xs space-y-1">
      <div class="flex justify-between font-bold"><span>🐾 ${r.animal || 'প্রাণী'} (${r.dx || 'চিকিৎসা'})</span><span>📅 ${r.date}</span></div>
      <pre class="bg-slate-50 p-1.5 rounded text-[11px] whitespace-pre-wrap font-sans">${r.meds}</pre>
    </div>`).join('') : '<p class="text-[11px] text-slate-400 px-2">কোনো প্রেসক্রিপশন জমা নেই।</p>'}`;

  document.getElementById('pa-lab-sec').innerHTML = `
    <h3 class="font-bold text-xs text-sky-900 bg-sky-50 p-2 rounded-lg">🧪 ৩. সব ল্যাব টেস্ট রিপোর্ট (${labList.length}টি)</h3>
    ${labList.length ? labList.map(l => `<div class="border border-sky-200 p-2.5 rounded-lg text-xs space-y-1">
      <div class="flex justify-between font-bold"><span>🔬 ${l.title || 'ল্যাব রিপোর্ট'}</span><span>📅 ${l.date}</span></div>
      <p class="text-[11px] text-slate-600">${l.meds || ''}</p>
      ${l.fileData ? (l.fileData.startsWith('data:image') ? `<img src="${l.fileData}" class="max-h-40 rounded border">` : `<a href="${l.fileData}" download="Report.pdf" class="inline-block bg-sky-600 text-white px-2.5 py-1 rounded text-[11px] font-bold">📥 PDF ডাউনলোড</a>`) : ''}
    </div>`).join('') : '<p class="text-[11px] text-slate-400 px-2">কোনো ল্যাব রিপোর্ট জমা নেই।</p>'}`;
}

window.renderPatientAccountTab = renderPatientAccountTab;
window.loadPatientTab = renderPatientAccountTab;
