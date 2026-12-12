// ehr.js - Part 1: Separate Patient Report Claim & Locked Lab/Doctor Upload
let isLabDocUnlocked = false;

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-ehr');
  if (btn) btn.addEventListener('click', renderEhrTab);
});

function renderEhrTab() {
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-4">
      <div class="border-b pb-2">
        <h2 class="text-lg font-bold text-emerald-900">📂 ল্যাব রিপোর্ট ও রোগীর রেকর্ড (EHR)</h2>
        <p class="text-xs text-slate-500">রোগীদের জন্য রিপোর্ট ক্লেইম এবং ল্যাব/ডাক্তারদের জন্য রিপোর্ট আপলোড</p>
      </div>

      <div class="bg-sky-50 border-2 border-sky-300 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-sky-950">🔍 ১. রোগীর ল্যাব রিপোর্ট ক্লেইম (Patients Claim)</h3>
        <p class="text-[11px] text-slate-600">আপনার রেজিস্টার্ড মোবাইল নম্বর দিয়ে ল্যাব রিপোর্ট ও প্রেসক্রিপশন সংগ্রহ করুন:</p>
        <div class="flex gap-2">
          <input type="tel" id="claim-phone-input" placeholder="মোবাইল নম্বর লিখুন (যেমন: 017...)" class="flex-1 p-2 border border-sky-300 rounded-lg text-xs bg-white">
          <button onclick="claimPatientReports()" class="bg-sky-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow">রিপোর্ট খুঁজুন</button>
        </div>
        <div id="patient-claimed-results" class="space-y-2 pt-1"></div>
      </div>

      <div id="lab-upload-section" class="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 space-y-2"></div>
    </div>`;
  renderLabUploadSection();
}
// ehr.js - Part 2: Patient Report Claim & Secure Preview
function claimPatientReports() {
  const phone = document.getElementById('claim-phone-input').value.trim();
  const resBox = document.getElementById('patient-claimed-results');
  if (phone.length < 6) return alert('সঠিক মোবাইল নম্বর দিন!');

  const allRecords = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
  const myReports = allRecords.filter(r => r.phone && r.phone.includes(phone));

  if (!myReports.length) {
    resBox.innerHTML = `<p class="text-xs text-red-600 bg-white p-2.5 rounded-lg border text-center">❌ "${phone}" নম্বরে এখনো কোনো ল্যাব রিপোর্ট জমা হয়নি।</p>`;
    return;
  }

  resBox.innerHTML = myReports.map(r => {
    const filePreview = r.fileData
      ? (r.fileData.startsWith('data:image')
          ? `<img src="${r.fileData}" class="max-h-48 rounded-lg border mt-1.5 mx-auto">`
          : `<a href="${r.fileData}" download="${r.title || 'Lab_Report'}.pdf" class="inline-block mt-1.5 bg-emerald-600 text-white px-3 py-1 rounded text-[11px] font-bold">📥 PDF রিপোর্ট ডাউনলোড</a>`)
      : '';
    return `
      <div class="bg-white border border-sky-200 rounded-lg p-2.5 text-xs space-y-1 shadow-sm">
        <div class="flex justify-between font-bold text-sky-950">
          <span>🧪 ${r.title || r.dx || 'ভেটেরিনারি রিপোর্ট'}</span>
          <span class="text-[10px] text-slate-500">${r.date}</span>
        </div>
        <p class="text-[11px] text-slate-700"><b>রোগী/খামারি:</b> ${r.owner || 'N/A'} | <b>প্রাণী:</b> ${r.animal || 'N/A'}</p>
        ${r.meds ? `<p class="text-[11px] bg-slate-50 p-1.5 rounded border whitespace-pre-wrap">${r.meds}</p>` : ''}
        ${filePreview}
      </div>`;
  }).join('');
}
// ehr.js - Part 3: Passcode-Locked Lab & Doctor Report Submission
function renderLabUploadSection() {
  const box = document.getElementById('lab-upload-section');
  if (!isLabDocUnlocked) {
    box.innerHTML = `
      <div class="flex justify-between items-center">
        <div>
          <h3 class="font-bold text-xs text-amber-950">🔒 ২. ল্যাব রিপোর্ট জমা দিন (শুধুমাত্র ল্যাব ও ডাক্তার)</h3>
          <p class="text-[10px] text-amber-800">রোগীরা এখান থেকে রিপোর্ট আপলোড করতে পারবেন না</p>
        </div>
        <button onclick="unlockLabUploader()" class="bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow">আনলক করুন</button>
      </div>`;
    return;
  }

  box.innerHTML = `
    <div class="flex justify-between items-center border-b border-amber-300 pb-1.5">
      <h3 class="font-bold text-xs text-amber-950">🧪 ল্যাব রিপোর্ট আপলোড ফর্ম (ডক্টর/ল্যাব প্যানেল)</h3>
      <button onclick="isLabDocUnlocked=false;renderLabUploadSection()" class="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-bold">🔒 লক</button>
    </div>
    <div class="grid grid-cols-2 gap-2 text-xs pt-1">
      <input id="lab-phone" placeholder="রোগীর মোবাইল নম্বর *" class="p-2 border rounded-lg bg-white">
      <input id="lab-owner" placeholder="খামারির নাম" class="p-2 border rounded-lg bg-white">
      <input id="lab-title" placeholder="টেস্টের নাম (যেমন: রক্ত/গোবর পরীক্ষা)" class="p-2 border rounded-lg bg-white">
      <input id="lab-animal" placeholder="প্রাণী (যেমন: গাভী)" class="p-2 border rounded-lg bg-white">
    </div>
    <textarea id="lab-note" rows="2" placeholder="ল্যাব ফলাফল ও ডাক্তারের মন্তব্য..." class="w-full p-2 border rounded-lg text-xs bg-white"></textarea>
    <input type="file" id="lab-file" accept="image/*,application/pdf" class="w-full text-xs bg-white p-1.5 rounded-lg border">
    <button onclick="submitLabReport()" class="w-full bg-emerald-700 text-white py-2 rounded-lg text-xs font-bold shadow">📤 ল্যাব রিপোর্ট জমা দিন</button>`;
}

function unlockLabUploader() {
  const pass = prompt('ল্যাব রিপোর্ট জমা দিতে ডক্টর বা ল্যাব পাসকোড দিন:');
  const validPass = localStorage.getItem('vet_doc_pass') || localStorage.getItem('dr_pass') || 'VET2026';
  if (pass !== validPass) return alert('❌ ভুল পাসকোড! শুধুমাত্র ল্যাব বা ডাক্তার রিপোর্ট জমা দিতে পারবেন।');
  isLabDocUnlocked = true;
  renderLabUploadSection();
}

function submitLabReport() {
  const phone = document.getElementById('lab-phone').value.trim();
  const title = document.getElementById('lab-title').value.trim() || 'ল্যাব টেস্ট রিপোর্ট';
  if (!phone) return alert('রোগীর মোবাইল নম্বর আবশ্যক!');
  const file = document.getElementById('lab-file').files[0];

  const saveRecord = (fileData) => {
    const ehr = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
    ehr.unshift({ id: 'LAB-' + Date.now(), date: new Date().toLocaleDateString('bn-BD'), phone, owner: document.getElementById('lab-owner').value.trim(), animal: document.getElementById('lab-animal').value.trim(), title, meds: document.getElementById('lab-note').value.trim(), fileData });
    localStorage.setItem('vet_ehr_records', JSON.stringify(ehr));
    alert('✅ ল্যাব রিপোর্ট সফলভাবে জমা হয়েছে! রোগী এখন মোবাইল নম্বর দিয়ে ক্লেইম করতে পারবেন।');
    renderLabUploadSection();
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => saveRecord(e.target.result);
    reader.readAsDataURL(file);
  } else { saveRecord(''); }
}

window.renderEhrTab = renderEhrTab;
window.loadEhrTab = renderEhrTab;



