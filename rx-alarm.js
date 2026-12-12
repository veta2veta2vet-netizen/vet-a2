// rx-alarm.js - Part 3: Inline Doctor Passcode & PDF Prescription Maker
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
}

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
const w = window.open('', '_blank');
  w.document.write(`<div style="font-family:sans-serif;padding:24px;border:2px solid #065f46;max-width:600px;margin:auto;">
    <h2 style="color:#065f46;margin:0;">🩺 VET-A² SUPER APP — ভেটেরিনারি প্রেসক্রিপশন</h2>
    <p style="font-size:12px;">তারিখ: ${rec.date} | ডাক্তার: ${rec.doctor}</p><hr>
    <p><b>খামারি:</b> ${rec.owner} (${rec.phone}) | <b>প্রাণী:</b> ${rec.animal}</p>
    <p><b>রোগ নির্ণয় (Dx):</b> ${rec.dx}</p>
    <pre style="background:#f8fafc;padding:12px;border-radius:8px;font-family:sans-serif;white-space:pre-wrap;">${rec.meds}</pre>
    <p style="text-align:right;margin-top:30px;font-size:12px;"><b>${rec.doctor}</b><br>রেজিস্টার্ড ভেটেরিনারি ডাক্তার</p>
  </div>`);
  w.document.close();
  w.print();
}
