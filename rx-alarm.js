const prevOpenTabRx = window.openTab;
window.openTab = function(t) {
  if (t === 'rx') {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('tab-btn-rx');
    if (btn) btn.classList.add('active');
    renderRxTab(document.getElementById('app-root'));
  } else {
    prevOpenTabRx(t);
  }
};

function renderRxTab(root) {
  const savedBvc = localStorage.getItem('vet_a2_bvc') || '';
  root.innerHTML = `
    <h2 style="font-size:18px;font-weight:bold;color:#065f46;margin-bottom:10px;">📄 ডিজিটাল PDF প্রেসক্রিপশন মেকার</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
      <input type="text" id="rx-doc" placeholder="ডাক্তারের নাম (যেমন: Dr. Rahat)" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
      <input type="text" id="rx-bvc" value="${savedBvc}" placeholder="BVC রেজি. নম্বর" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
      <input type="text" id="rx-farmer" placeholder="খামারির নাম ও পশুর ধরন" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
      <input type="text" id="rx-phone" placeholder="খামারির মোবাইল নম্বর (EHR সেভ)" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
    </div>
    <input type="text" id="rx-dx" placeholder="রোগ নির্ণয় / Diagnosis (যেমন: Lumpy Skin Disease)" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:8px;font-size:13px;">
    <textarea id="rx-meds" rows="4" placeholder="Rx: ওষুধের নাম, মাত্রা ও খাওয়ানোর নিয়ম লিখুন...&#10;১. Inj. Renamycin 100 - 15 ml IM দৈনিক ১ বার (৫ দিন)&#10;২. Bolus Mel-Vet - ২টি করে দৈনিক ২ বার (৩ দিন)" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:10px;font-size:13px;"></textarea>
    <div style="display:flex;gap:8px;margin-bottom:18px;">
      <button onclick="generateRxPDF()" style="background:#059669;color:white;padding:10px 16px;border:none;border-radius:6px;font-weight:bold;font-size:13px;">🖨️ PDF / প্রিন্ট প্রেসক্রিপশন</button>
      <button onclick="saveRxToEHR()" style="background:#0284c7;color:white;padding:10px 14px;border:none;border-radius:6px;font-weight:bold;font-size:13px;">💾 রোগীর রেকর্ডে সেভ</button>
    </div>

    <div style="border-top:2px solid #e2e8f0;padding-top:15px;">
      <h3 style="font-size:16px;font-weight:bold;color:#b45309;margin-bottom:8px;">⏰ ওষুধ খাওয়ানোর অ্যালার্ম (Medicine Alarm)</h3>
      <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
        <input type="text" id="alarm-med" placeholder="ওষুধের নাম (যেমন: Renamycin)" style="flex:1;min-width:140px;padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
        <input type="time" id="alarm-time" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
        <button onclick="addMedAlarm()" style="background:#d97706;color:white;padding:8px 14px;border:none;border-radius:6px;font-weight:bold;font-size:13px;">🔔 অ্যালার্ম সেট</button>
      </div>
      <div id="alarm-list" style="font-size:13px;color:#78350f;">${localStorage.getItem('vet_med_alarms') || 'কোনো অ্যালার্ম সেট করা নেই।'}</div>
    </div>`;
}
function saveRxToEHR() {
  const phone = document.getElementById('rx-phone').value.trim();
  const farmer = document.getElementById('rx-farmer').value.trim();
  const dx = document.getElementById('rx-dx').value.trim();
  const meds = document.getElementById('rx-meds').value.trim();
  const doc = document.getElementById('rx-doc').value.trim() || 'VET-A² Doctor';
  if (!phone || !meds) return alert('⚠️ খামারির মোবাইল নম্বর এবং ওষুধের তালিকা লিখুন!');

  const records = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
  records.unshift({
    date: new Date().toLocaleDateString('bn-BD'),
    phone, farmer, dx, meds, doc
  });
  localStorage.setItem('vet_ehr_records', JSON.stringify(records));
  alert('✅ প্রেসক্রিপশনটি খামারির মোবাইল নম্বরের বিপরীতে স্থায়ীভাবে সেভ হয়েছে!');
}

function generateRxPDF() {
  const doc = document.getElementById('rx-doc').value.trim() || 'Registered Veterinarian';
  const bvc = document.getElementById('rx-bvc').value.trim() || 'N/A';
  const farmer = document.getElementById('rx-farmer').value.trim() || 'General Patient';
  const dx = document.getElementById('rx-dx').value.trim() || 'Clinical Observation';
  const meds = document.getElementById('rx-meds').value.trim();
  if (!meds) return alert('⚠️ প্রেসক্রিপশনে ওষুধের নাম লিখুন!');

  saveRxToEHR();
  const win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>VET-A2 Prescription</title></head>
    <body style="font-family:sans-serif;padding:30px;color:#1e293b;">
      <div style="border-bottom:3px solid #065f46;padding-bottom:10px;margin-bottom:15px;display:flex;justify-content:space-between;">
        <div><h2 style="margin:0;color:#065f46;">🩺 VET-A² ডিজিটাল ভেটেরিনারি চেম্বার</h2><p style="margin:4px 0;font-weight:bold;">${doc} (BVC Reg: ${bvc})</p></div>
        <div style="text-align:right;font-size:13px;">তারিখ: ${new Date().toLocaleDateString('bn-BD')}</div>
      </div>
      <div style="background:#f1f5f9;padding:12px;border-radius:6px;margin-bottom:15px;font-size:14px;">
        <strong>খামারি ও পশু:</strong> ${farmer}<br><strong>রোগ নির্ণয় (Dx):</strong> ${dx}
      </div>
      <h3 style="color:#065f46;margin-bottom:8px;">Rx:</h3>
      <pre style="font-family:sans-serif;font-size:15px;line-height:1.6;white-space:pre-wrap;min-height:220px;">${meds}</pre>
      <div style="border-top:1px solid #cbd5e1;padding-top:10px;text-align:right;font-size:12px;color:#64748b;">ডিজিটাল স্বাক্ষর | VET-A² Super App Bangladesh</div>
      <script>window.print();<\/script>
    </body></html>`);
  win.document.close();
}

function addMedAlarm() {
  const med = document.getElementById('alarm-med').value.trim();
  const time = document.getElementById('alarm-time').value;
  if (!med || !time) return alert('⚠️ ওষুধের নাম ও সময় সিলেক্ট করুন!');
  const prev = localStorage.getItem('vet_med_alarms') || '';
  const cleanPrev = prev.includes('কোনো অ্যালার্ম') ? '' : prev;
  const item = `<div style="background:#fffbeb;border:1px solid #fcd34d;padding:8px;border-radius:6px;margin-bottom:6px;">⏰ <strong>${time}</strong> — ${med} খাওয়ানোর সময়</div>`;
  const updated = item + cleanPrev;
  localStorage.setItem('vet_med_alarms', updated);
  document.getElementById('alarm-list').innerHTML = updated;
  alert(`🔔 ${time} সময়ে "${med}" এর অ্যালার্ম সেট হয়েছে!`);
}

setInterval(() => {
  const now = new Date();
  const cur = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const saved = localStorage.getItem('vet_med_alarms') || '';
  if (saved.includes(`>${cur}<`) && window.lastAlertMin !== cur) {
    window.lastAlertMin = cur;
    alert(`⏰ ওষুধ খাওয়ানোর সময় হয়েছে! (${cur}) — অনুগ্রহ করে অ্যালার্ম তালিকা দেখুন।`);
  }
}, 15000);
