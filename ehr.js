// ehr.js - v2 Privacy-Protected Patient EHR & Lab Reports
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-ehr');
  if (btn) btn.addEventListener('click', renderEhrTab);
});

function renderEhrTab() {
  const root = document.getElementById('app-root');
  if (!root) return;
  root.innerHTML = `
    <div class="space-y-4">
      <h2 class="text-lg font-bold text-emerald-800 border-b pb-2">📂 রোগীর ডিজিটাল রেকর্ড (EHR) ও ল্যাব রিপোর্ট</h2>
      <div class="flex gap-2">
        <input type="tel" id="ehr-search-phone" placeholder="নিজের রিপোর্ট দেখতে মোবাইল নম্বর দিন..." class="flex-1 border border-emerald-300 rounded-xl p-2.5 text-sm">
        <button onclick="searchEhrRecords(false)" class="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow">সার্চ</button>
      </div>
      <div class="bg-teal-50 border border-teal-200 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-teal-900">🧪 নতুন ল্যাব টেস্ট রিপোর্ট আপলোড</h3>
        <input type="tel" id="lab-phone" placeholder="মোবাইল নম্বর" class="w-full border rounded-lg p-2 text-sm bg-white">
        <input type="text" id="lab-title" placeholder="টেস্টের নাম (যেমন: CBC, গোবর পরীক্ষা)" class="w-full border rounded-lg p-2 text-sm bg-white">
        <input type="file" id="lab-file" accept="image/*,.pdf" class="w-full text-xs bg-white p-1.5 rounded-lg border">
        <button onclick="saveLabReport()" class="w-full bg-teal-600 text-white py-2 rounded-lg text-sm font-bold shadow">রিপোর্ট সেভ করুন</button>
      </div>
      <div id="ehr-results-list" class="space-y-3">
        <p class="text-xs text-slate-500 text-center bg-slate-50 p-3 rounded-xl border">🔒 গোপনীয়তার স্বার্থে রিপোর্ট লুকানো আছে। মোবাইল নম্বর দিয়ে সার্চ করুন।</p>
      </div>
      <div class="border-t pt-3">
        <button onclick="unlockAllEhrAdmin()" class="w-full bg-slate-800 text-white py-2 rounded-xl text-xs font-bold">🔒 ডক্টর প্যানেল: সব রোগীর রেকর্ড দেখুন</button>
      </div>
    </div>`;
}
// ehr.js - Part 2: Save, Search by Exact Phone & Doctor Unlock
function saveLabReport() {
  const phone = document.getElementById('lab-phone').value.trim();
  const title = document.getElementById('lab-title').value.trim();
  const file = document.getElementById('lab-file').files[0];
  if (!phone || !title || !file) return alert('মোবাইল নম্বর, টেস্টের নাম ও ফাইল দিন!');

  const reader = new FileReader();
  reader.onload = (e) => {
    const labs = JSON.parse(localStorage.getItem('vet_lab_reports') || '[]');
    labs.unshift({ id: Date.now(), phone, title, date: new Date().toLocaleDateString('bn-BD'), fileData: e.target.result, fileName: file.name });
    localStorage.setItem('vet_lab_reports', JSON.stringify(labs));
    alert('✅ ল্যাব রিপোর্ট সেভ হয়েছে! মোবাইল নম্বর দিয়ে সার্চ করে দেখুন।');
    renderEhrTab();
  };
  reader.readAsDataURL(file);
}

function viewLabModal(index) {
  const item = JSON.parse(localStorage.getItem('vet_lab_reports') || '[]')[index];
  if (!item) return;
  const win = window.open('', '_blank');
  win.document.write(`<title>${item.title}</title><body style="margin:0;background:#111;display:flex;justify-content:center;align-items:center;min-height:100vh;"><embed src="${item.fileData}" style="width:100%;height:100vh;" /></body>`);
}

function unlockAllEhrAdmin() {
  const pass = localStorage.getItem('custom_dr_pass') || 'VET2026';
  if (prompt('ডক্টর পাসকোড দিন:') !== pass) return alert('❌ ভুল পাসকোড!');
  searchEhrRecords(true);
}

function searchEhrRecords(isAdmin) {
  const q = (document.getElementById('ehr-search-phone')?.value || '').trim();
  if (!isAdmin && q.length < 6) return alert('সঠিক মোবাইল নম্বর দিন!');
  const rx = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]').filter(r => isAdmin || (r.phone || '').includes(q));
  const labs = JSON.parse(localStorage.getItem('vet_lab_reports') || '[]').map((l, idx) => ({ ...l, idx })).filter(l => isAdmin || l.phone.includes(q));

  let html = `<h4 class="font-bold text-sm text-slate-700">💊 প্রেসক্রিপশন হিস্ট্রি (${rx.length})</h4>`;
  html += rx.length ? rx.map(r => `<div class="border border-emerald-200 bg-emerald-50/50 p-3 rounded-xl text-xs"><b>${r.ownerName || 'খামারি'}</b> (${r.phone || 'N/A'})<br><span class="text-slate-600">তারিখ: ${r.date || ''} | রোগ: ${r.diagnosis || 'উল্লেখ নেই'}</span></div>`).join('') : '<p class="text-xs text-slate-400">কোনো প্রেসক্রিপশন পাওয়া যায়নি।</p>';

  html += `<h4 class="font-bold text-sm text-slate-700 pt-2">📄 ল্যাব রিপোর্ট (${labs.length})</h4>`;
  html += labs.length ? labs.map(l => `<div class="border border-sky-200 bg-sky-50 p-3 rounded-xl text-xs flex justify-between items-center gap-2"><div><b>${l.title}</b> (${l.phone})<br><span class="text-slate-500">${l.date}</span></div><div class="flex gap-1"><button onclick="viewLabModal(${l.idx})" class="bg-emerald-600 text-white px-2.5 py-1.5 rounded-lg font-bold">👁️ দেখুন</button><a href="${l.fileData}" download="${l.fileName}" class="bg-sky-600 text-white px-2.5 py-1.5 rounded-lg font-bold">📥</a></div></div>`).join('') : '<p class="text-xs text-slate-400">কোনো ল্যাব রিপোর্ট নেই।</p>';
  document.getElementById('ehr-results-list').innerHTML = html;
}
