// rx-alarm.js - Part 1: Patient Alarm UI & Locked Doctor Prescription
let isRxDocUnlocked = false;

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-rx');
  if (btn) btn.addEventListener('click', renderRxAlarmTab);
});

function renderRxAlarmTab() {
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-4">
      <div class="flex justify-between items-center border-b pb-2">
        <div>
          <h2 class="text-lg font-bold text-emerald-800">⏰ ওষুধ খাওয়ানোর অ্যালার্ম ও প্রেসক্রিপশন</h2>
          <p class="text-xs text-slate-500">রোগীদের জন্য অ্যালার্ম এবং ডাক্তারদের জন্য ডিজিটাল Rx</p>
        </div>
        <button onclick="unlockDoctorRx()" class="bg-amber-500 text-slate-900 px-3 py-1.5 rounded-xl text-xs font-bold shadow">
          ${isRxDocUnlocked ? '🔓 ডক্টর Rx চালু' : '🔒 ডক্টর প্রেসক্রিপশন'}
        </button>
      </div>

      <div id="rx-doctor-section" class="${isRxDocUnlocked ? '' : 'hidden'} bg-emerald-50 border-2 border-emerald-400 rounded-xl p-3 space-y-2"></div>

      <div class="bg-sky-50 border border-sky-200 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-sky-900">⏰ রোগীর ওষুধের অ্যালার্ম সেট করুন</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="al-med-name" placeholder="ওষুধের নাম (যেমন: Renamycin)" class="p-2 border rounded-lg bg-white">
          <input id="al-med-dose" placeholder="মাত্রা (যেমন: ২টি ট্যাবলেট)" class="p-2 border rounded-lg bg-white">
          <input id="al-med-time" type="time" class="p-2 border rounded-lg bg-white">
        </div>
        <button onclick="addPatientAlarm()" class="w-full bg-sky-600 text-white py-2 rounded-lg text-xs font-bold shadow">➕ অ্যালার্ম যুক্ত করুন</button>
        <div id="patient-alarm-list" class="space-y-1.5 pt-2"></div>
      </div>
    </div>`;
  renderPatientAlarms();
  if (isRxDocUnlocked) renderDoctorRxForm();
}
// rx-alarm.js - Part 2: Patient Medicine Alarm Storage & Notification
function addPatientAlarm() {
  const med = document.getElementById('al-med-name').value.trim();
  const dose = document.getElementById('al-med-dose').value.trim() || 'নির্ধারিত মাত্রা';
  const time = document.getElementById('al-med-time').value;
  if (!med || !time) return alert('ওষুধের নাম এবং সময় দিন!');

  const alarms = JSON.parse(localStorage.getItem('vet_med_alarms') || '[]');
  alarms.push({ id: Date.now(), med, dose, time });
  localStorage.setItem('vet_med_alarms', JSON.stringify(alarms));
  document.getElementById('al-med-name').value = '';
  renderPatientAlarms();
}

function deletePatientAlarm(id) {
  const alarms = JSON.parse(localStorage.getItem('vet_med_alarms') || '[]').filter(a => a.id !== id);
  localStorage.setItem('vet_med_alarms', JSON.stringify(alarms));
  renderPatientAlarms();
}

function renderPatientAlarms() {
  const listEl = document.getElementById('patient-alarm-list');
  if (!listEl) return;
  const alarms = JSON.parse(localStorage.getItem('vet_med_alarms') || '[]');
  if (!alarms.length) {
    listEl.innerHTML = `<p class="text-[11px] text-slate-500 text-center py-2">কোনো অ্যালার্ম সেট করা নেই।</p>`;
    return;
  }
  listEl.innerHTML = alarms.map(a => `
    <div class="flex justify-between items-center bg-white p-2 rounded-lg border text-xs">
      <div>
        <span class="font-bold text-sky-950">💊 ${a.med}</span> <span class="text-slate-600">(${a.dose})</span>
        <div class="text-[11px] font-bold text-emerald-700">🕒 সময়: ${a.time}</div>
      </div>
      <button onclick="deletePatientAlarm(${a.id})" class="text-red-600 font-bold px-2 py-1 bg-red-50 rounded">মুছুন</button>
    </div>`).join('');
}

setInterval(() => {
  const now = new Date().toTimeString().slice(0, 5);
  const alarms = JSON.parse(localStorage.getItem('vet_med_alarms') || '[]');
  alarms.forEach(a => {
    if (a.time === now && window._lastAlarm !== now + a.id) {
      window._lastAlarm = now + a.id;
      alert(`⏰ ওষুধ খাওয়ানোর সময় হয়েছে!\n💊 ওষুধ: ${a.med}\n📋 মাত্রা: ${a.dose}`);
    }
  });
}, 15000);
// rx-alarm.js - Part 3: Doctor-Only PDF Prescription Maker
function unlockDoctorRx() {
  if (isRxDocUnlocked) return;
  const pass = prompt('PDF প্রেসক্রিপশন তৈরি করতে ডক্টর পাসকোড দিন:');
  const validPass = localStorage.getItem('vet_doc_pass') || localStorage.getItem('dr_pass') || 'VET2026';
  if (pass !== validPass) return alert('❌ ভুল পাসকোড! শুধুমাত্র অনুমোদিত ডাক্তার প্রেসক্রিপশন তৈরি করতে পারবেন।');
  isRxDocUnlocked = true;
  renderRxAlarmTab();
}

function renderDoctorRxForm() {
  document.getElementById('rx-doctor-section').innerHTML = `
    <h3 class="font-bold text-sm text-emerald-900">📄 ডিজিটাল ভেটেরিনারি প্রেসক্রিপশন (ডক্টর প্যানেল)</h3>
    <div class="grid grid-cols-2 gap-2 text-xs">
      <input id="rx-owner" placeholder="খামারির নাম" class="p-2 border rounded-lg bg-white">
      <input id="rx-phone" placeholder="মোবাইল নম্বর" class="p-2 border rounded-lg bg-white">
      <input id="rx-animal" placeholder="প্রাণী ও ওজন (যেমন: গরু ২০০ কেজি)" class="p-2 border rounded-lg bg-white">
      <input id="rx-dx" placeholder="সম্ভাব্য রোগ (Diagnosis)" class="p-2 border rounded-lg bg-white">
    </div>
    <textarea id="rx-meds" rows="3" placeholder="Rx: ওষুধের নাম, মাত্রা ও নিয়ম লিখুন..." class="w-full p-2 border rounded-lg text-xs bg-white"></textarea>
    <button onclick="saveAndPrintRx()" class="w-full bg-emerald-700 text-white py-2 rounded-lg text-xs font-bold shadow">🖨️ সেভ ও PDF প্রিন্ট করুন</button>`;
}

function saveAndPrintRx() {
  const rec = {
    id: 'RX-' + Date.now(),
    date: new Date().toLocaleDateString('bn-BD'),
    owner: document.getElementById('rx-owner').value.trim(),
    phone: document.getElementById('rx-phone').value.trim(),
    animal: document.getElementById('rx-animal').value.trim(),
    dx: document.getElementById('rx-dx').value.trim(),
    meds: document.getElementById('rx-meds').value.trim()
  };
  if (!rec.phone || !rec.meds) return alert('মোবাইল নম্বর এবং ওষুধের বিবরণ আবশ্যক!');
  const ehr = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
  ehr.unshift(rec);
  localStorage.setItem('vet_ehr_records', JSON.stringify(ehr));

  const w = window.open('', '_blank');
  w.document.write(`<div style="font-family:sans-serif;padding:24px;border:2px solid #065f46;max-width:600px;margin:auto;">
    <h2 style="color:#065f46;margin:0;">🩺 VET-A² SUPER APP — ভেটেরিনারি প্রেসক্রিপশন</h2>
    <p style="font-size:12px;">তারিখ: ${rec.date} | ID: ${rec.id}</p><hr>
    <p><b>খামারি:</b> ${rec.owner} (${rec.phone}) | <b>প্রাণী:</b> ${rec.animal}</p>
    <p><b>রোগ নির্ণয় (Dx):</b> ${rec.dx}</p>
    <pre style="background:#f8fafc;padding:12px;border-radius:8px;font-family:sans-serif;white-space:pre-wrap;">${rec.meds}</pre>
    <p style="text-align:right;margin-top:30px;font-size:12px;"><b>রেজিস্টার্ড ভেটেরিনারি ডাক্তারের স্বাক্ষর</b></p>
  </div>`);
  w.document.close();
  w.print();
}
