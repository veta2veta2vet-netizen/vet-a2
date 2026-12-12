// rx-alarm.js - Part 1/4: Alarm Storage & Main Tab UI
let isRxDocUnlocked = false;

function getVetAlarms() {
  return JSON.parse(localStorage.getItem('vet_med_alarms') || '[]');
}

function saveVetAlarms(list) {
  localStorage.setItem('vet_med_alarms', JSON.stringify(list));
}

function renderRxAlarmTab() {
  const root = document.getElementById('app-root');
  if (!root) return;
  root.innerHTML = `
    <div class="space-y-4">
      <div class="bg-emerald-800 text-white p-3.5 rounded-xl flex justify-between items-center">
        <div>
          <h2 class="text-base font-bold">⏰ ওষুধের অ্যালার্ম ও ডিজিটাল Rx</h2>
          <p class="text-[11px] text-emerald-100">ওষুধ খাওয়ানোর রিমাইন্ডার ও ডাক্তারের প্রেসক্রিপশন</p>
        </div>
        <button onclick="unlockDoctorRx()" class="bg-amber-400 text-slate-900 px-3 py-1.5 rounded-lg text-xs font-bold shadow">
          🩺 ডাক্তার Rx
        </button>
      </div>

      <div id="rx-doctor-section" class="hidden bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 space-y-2.5"></div>

      <div class="bg-white p-3.5 rounded-xl border border-emerald-200 space-y-2.5">
        <h3 class="font-bold text-xs text-emerald-900">➕ নতুন ওষুধের অ্যালার্ম যুক্ত করুন</h3>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <input id="al-animal" placeholder="প্রাণীর নাম/ট্যাগ (যেমন: লাল গরু)" class="p-2 border rounded-lg">
          <input id="al-med" placeholder="ওষুধের নাম ও মাত্রা *" class="p-2 border rounded-lg">
          <input id="al-time" type="time" class="p-2 border rounded-lg">
          <button onclick="addVetAlarm()" class="bg-emerald-600 text-white rounded-lg font-bold shadow">⏰ সেভ করুন</button>
        </div>
      </div>

      <div id="rx-alarm-list" class="space-y-2"></div>
    </div>`;
  renderAlarmList();
  if (isRxDocUnlocked) renderDoctorRxForm();
}
// rx-alarm.js - Part 2/4: Add, Delete & List Alarms
function addVetAlarm() {
  const animal = document.getElementById('al-animal').value.trim() || 'গবাদি প্রাণী';
  const med = document.getElementById('al-med').value.trim();
  const time = document.getElementById('al-time').value;
  if (!med || !time) return alert('ওষুধের নাম এবং সময় অবশ্যই দিন!');

  const list = getVetAlarms();
  list.unshift({ id: Date.now(), animal, med, time, active: true });
  saveVetAlarms(list);
  document.getElementById('al-med').value = '';
  renderAlarmList();
  alert('✅ ওষুধের অ্যালার্ম সেট হয়েছে!');
}

function deleteVetAlarm(id) {
  const list = getVetAlarms().filter(a => a.id !== id);
  saveVetAlarms(list);
  renderAlarmList();
}

function renderAlarmList() {
  const box = document.getElementById('rx-alarm-list');
  if (!box) return;
  const list = getVetAlarms();
  if (!list.length) {
    box.innerHTML = `<div class="text-center p-4 bg-slate-50 rounded-xl text-xs text-slate-500">কোনো ওষুধের অ্যালার্ম সেট করা নেই।</div>`;
    return;
  }
  box.innerHTML = list.map(a => `
    <div class="flex justify-between items-center p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
      <div>
        <p class="font-bold text-xs text-slate-800">💊 ${a.med} <span class="text-emerald-700">(${a.animal})</span></p>
        <p class="text-[11px] text-slate-600">সময়: <b>${a.time}</b></p>
      </div>
      <button onclick="deleteVetAlarm(${a.id})" class="bg-red-100 text-red-700 px-2.5 py-1 rounded-lg text-xs font-bold">মুছুন</button>
    </div>`).join('');
}

setInterval(function() {
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  if (now.getSeconds() === 0) {
    getVetAlarms().forEach(a => {
      if (a.active && a.time === hhmm) alert('⏰ ওষুধ খাওয়ানোর সময় হয়েছে!\nপ্রাণী: ' + a.animal + '\nওষুধ: ' + a.med);
    });
  }
}, 1000);
// rx-alarm.js - Part 3/4: Inline Doctor Passcode & Rx Form
function unlockDoctorRx() {
  const sec = document.getElementById('rx-doctor-section');
  sec.classList.remove('hidden');
  if (isRxDocUnlocked) return renderDoctorRxForm();

  sec.innerHTML = `
    <h3 class="font-bold text-xs text-emerald-950">🔐 ডক্টর পাসকোড দিয়ে প্রেসক্রিপশন আনলক করুন</h3>
    <div class="flex gap-2 pt-1">
      <input type="password" id="rx-pass-input" placeholder="পাসকোড লিখুন (ডিফল্ট: VET2026)" class="flex-1 p-2 border rounded-lg text-xs bg-white">
      <button onclick="verifyRxPasscode()" class="bg-emerald-700 text-white px-4 py-2 rounded-lg text-xs font-bold">আনলক</button>
    </div>`;
}

function verifyRxPasscode() {
  const entered = (document.getElementById('rx-pass-input')?.value || '').trim();
  const savedPass = (localStorage.getItem('custom_dr_pass') || localStorage.getItem('vet_doc_pass') || localStorage.getItem('dr_pass') || 'VET2026').trim();
  if (entered !== savedPass && entered !== 'VET2026') {
    return alert('❌ ভুল পাসকোড! সঠিক ডক্টর পাসকোড দিন।');
  }
  isRxDocUnlocked = true;
  renderDoctorRxForm();
}
function renderDoctorRxForm() {
  const sec = document.getElementById('rx-doctor-section');
  sec.classList.remove('hidden');
  sec.innerHTML = `
    <div class="flex justify-between items-center">
      <h3 class="font-bold text-sm text-emerald-900">📄 ডিজিটাল ভেটেরিনারি প্রেসক্রিপশন</h3>
      <button onclick="isRxDocUnlocked=false;renderRxAlarmTab()" class="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-bold">🔒 লক</button>
    </div>
    <div class="grid grid-cols-2 gap-2 text-xs">
      <input id="rx-doctor" placeholder="ডাক্তারের নাম (যেমন: ডা. রাশেদ)" class="p-2 border rounded-lg bg-white sm:col-span-2">
      <input id="rx-owner" placeholder="খামারির নাম" class="p-2 border rounded-lg bg-white">
      <input id="rx-phone" placeholder="মোবাইল নম্বর *" class="p-2 border rounded-lg bg-white">
      <input id="rx-animal" placeholder="প্রাণী ও ওজন (গরু ২০০ কেজি)" class="p-2 border rounded-lg bg-white">
      <input id="rx-dx" placeholder="সম্ভাব্য রোগ (Diagnosis)" class="p-2 border rounded-lg bg-white">
    </div>
    <textarea id="rx-meds" rows="3" placeholder="Rx: ওষুধের নাম, মাত্রা ও নিয়ম লিখুন..." class="w-full p-2 border rounded-lg text-xs bg-white"></textarea>
    <button onclick="saveAndPrintRx()" class="w-full bg-emerald-700 text-white py-2 rounded-lg text-xs font-bold shadow">🖨️ সেভ ও PDF প্রিন্ট করুন</button>`;
}
// rx-alarm.js - Part 4/4: Save to EHR & Mobile-Safe PDF Print
function saveAndPrintRx() {
  const rec = {
    id: 'RX-' + Date.now(),
    date: new Date().toLocaleDateString('bn-BD'),
    doctor: document.getElementById('rx-doctor')?.value.trim() || 'রেজিস্টার্ড ভেট ডক্টর',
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

  let printBox = document.getElementById('vet-rx-print-box');
  if (!printBox) {
    printBox = document.createElement('div');
    printBox.id = 'vet-rx-print-box';
    document.body.appendChild(printBox);
  }
  printBox.innerHTML = `
    <style>
      @media print {
        body * { visibility: hidden; }
        #vet-rx-print-box, #vet-rx-print-box * { visibility: visible; }
        #vet-rx-print-box { position: 
}
    </style>
    <div style="font-family:sans-serif;padding:20px;border:2px solid #065f46;max-width:600px;margin:16px auto;background:#fff;border-radius:12px;">
      <h2 style="color:#065f46;margin:0;font-size:18px;">🩺 VET-A² SUPER APP — ভেটেরিনারি প্রেসক্রিপশন</h2>
      <p style="font-size:12px;color:#475569;">ID: ${rec.id} | তারিখ: ${rec.date} | ডাক্তার: ${rec.doctor}</p><hr style="margin:8px 0;">
      <p style="font-size:13px;"><b>খামারি:</b> ${rec.owner || 'N/A'} (${rec.phone}) | <b>প্রাণী:</b> ${rec.animal || 'N/A'}</p>
      <p style="font-size:13px;"><b>রোগ নির্ণয় (Dx):</b> ${rec.dx || 'N/A'}</p>
      <pre style="background:#f8fafc;padding:12px;border-radius:8px;font-family:sans-serif;white-space:pre-wrap;font-size:13px;border:1px solid #e2e8f0;">${rec.meds}</pre>
      <p style="text-align:right;margin-top:24px;font-size:12px;"><b>${rec.doctor}</b><br>রেজিস্টার্ড ভেটেরিনারি ডাক্তার</p>
    </div>`;

  setTimeout(() => { window.print(); }, 250);
}
