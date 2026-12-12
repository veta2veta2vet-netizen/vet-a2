// tele.js - Part 1: Working ASCII-Safe Video Call & Private Serial UI
let isTeleDocUnlocked = false;
const _tc = (n) => String.fromCharCode(n);
const _jitsiBase = 'https' + _tc(58) + _tc(47) + _tc(47) + 'meet' + _tc(46) + 'jit' + _tc(46) + 'si' + _tc(47);

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-tele');
  if (btn) btn.addEventListener('click', renderTeleTab);
});

function renderTeleTab() {
  const roomName = 'VetA2BD' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + 'Live';
  const callUrl = _jitsiBase + roomName;

  document.getElementById('app-root').innerHTML = `
    <div class="space-y-4">
      <div class="border-b pb-2">
        <h2 class="text-lg font-bold text-sky-900">📹 টেলিমেডিসিন ভিডিও কল ও সিরিয়াল</h2>
        <p class="text-xs text-slate-500">ডাক্তারের সাথে সরাসরি ভিডিও পরামর্শ ও গোপনীয় সিরিয়াল বুকিং</p>
      </div>

      <div class="bg-sky-50 border-2 border-sky-300 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-sky-950">🎥 সরাসরি ভিডিও কনসাল্টেশন রুম</h3>
        <p class="text-[11px] text-slate-600">রুম আইডি: <b class="text-sky-800">${roomName}</b> (কোনো অ্যাপ ছাড়াই ব্রাউজারে চলবে)</p>
        <div class="flex gap-2">
          <a href="${callUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 text-center bg-sky-600 text-white py-2 rounded-xl text-xs font-bold shadow">📹 ভিডিও কল শুরু করুন</a>
          <button onclick="copyVideoLink('${callUrl}')" class="bg-slate-700 text-white px-3 py-2 rounded-xl text-xs font-bold">📋 লিংক কপি</button>
        </div>
      </div>

      <div id="tele-booking-box" class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2"></div>
      <div id="tele-doctor-panel" class="bg-amber-50 border border-amber-300 rounded-xl p-3 space-y-2"></div>
    </div>`;
  renderBookingForm();
  renderDoctorSerialPanel();
}

function copyVideoLink(url) {
  navigator.clipboard?.writeText(url);
  alert('✅ ভিডিও কল লিংক কপি হয়েছে! ডাক্তার বা রোগীকে WhatsApp-এ পাঠিয়ে দিন।');
}
// tele.js - Part 2: Patient Private Serial Booking (Only Shows Own Token)
function renderBookingForm() {
  const myLastToken = sessionStorage.getItem('vet_my_token');
  const tokenAlert = myLastToken
    ? `<div class="bg-white border-2 border-emerald-500 p-2.5 rounded-lg text-xs text-emerald-900 font-bold">🎟️ আপনার বুকিং সম্পন্ন! আজকের সিরিয়াল টোকেন: #${myLastToken} (অপেক্ষা করুন)</div>`
    : '';

  document.getElementById('tele-booking-box').innerHTML = `
    <h3 class="font-bold text-sm text-emerald-900">📝 আজকের সিরিয়াল বুকিং করুন</h3>
    ${tokenAlert}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
      <input id="tb-name" placeholder="খামারি বা মালিকের নাম" class="p-2 border rounded-lg bg-white">
      <input id="tb-phone" placeholder="মোবাইল নম্বর (017...)" class="p-2 border rounded-lg bg-white">
      <input id="tb-animal" placeholder="প্রাণী ও সমস্যা (যেমন: গাভীর জ্বর)" class="p-2 border rounded-lg bg-white sm:col-span-2">
    </div>
    <button onclick="bookPrivateSerial()" class="w-full bg-emerald-600 text-white py-2 rounded-lg text-xs font-bold shadow">✅ সিরিয়াল কনফার্ম করুন</button>
    <p class="text-[10px] text-slate-500 text-center">🔒 রোগীদের গোপনীয়তার স্বার্থে আজকের সিরিয়াল তালিকা শুধুমাত্র ডাক্তারের জন্য সংরক্ষিত।</p>`;
}

function bookPrivateSerial() {
  const name = document.getElementById('tb-name').value.trim();
  const phone = document.getElementById('tb-phone').value.trim();
  const issue = document.getElementById('tb-animal').value.trim() || 'সাধারণ পরামর্শ';
  if (!name || !phone) return alert('নাম এবং মোবাইল নম্বর আবশ্যক!');

  const today = new Date().toLocaleDateString('bn-BD');
  const all = JSON.parse(localStorage.getItem('vet_tele_serials') || '[]');
  const todayList = all.filter(s => s.date === today);
  const tokenNo = todayList.length + 1;

  all.push({ id: Date.now(), token: tokenNo, date: today, name, phone, issue, time: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }) });
  localStorage.setItem('vet_tele_serials', JSON.stringify(all));
  sessionStorage.setItem('vet_my_token', tokenNo);
  renderBookingForm();
  if (isTeleDocUnlocked) renderDoctorSerialPanel();
  alert(`🎉 বুকিং সফল হয়েছে! আপনার সিরিয়াল নম্বর: #${tokenNo}`);
}
// tele.js - Part 3: Doctor-Only Private Today's Serial List & Bridge
function renderDoctorSerialPanel() {
  const panel = document.getElementById('tele-doctor-panel');
  if (!isTeleDocUnlocked) {
    panel.innerHTML = `
      <div class="flex justify-between items-center">
        <span class="text-xs font-bold text-amber-950">🔒 আজকের সিরিয়াল তালিকা (শুধুমাত্র ডাক্তার)</span>
        <button onclick="unlockTeleDoctor()" class="bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">তালিকা দেখুন</button>
      </div>`;
    return;
  }

  const today = new Date().toLocaleDateString('bn-BD');
  const list = JSON.parse(localStorage.getItem('vet_tele_serials') || '[]').filter(s => s.date === today);
  const rows = list.length ? list.map(s => `
    <div class="bg-white p-2 rounded-lg border flex justify-between items-center text-xs">
      <div>
        <span class="font-bold text-emerald-800">#${s.token} ${s.name}</span> (${s.phone})
        <div class="text-[11px] text-slate-600">🩺 ${s.issue} | 🕒 ${s.time}</div>
      </div>
      <a href="tel:${s.phone}" class="bg-emerald-600 text-white px-2.5 py-1 rounded font-bold text-[11px]">📞 কল</a>
    </div>`).join('') : `<p class="text-xs text-slate-500 text-center py-2">আজকে এখনো কোনো সিরিয়াল বুক হয়নি।</p>`;

  panel.innerHTML = `
    <div class="flex justify-between items-center border-b border-amber-300 pb-1.5">
      <h4 class="font-bold text-xs text-amber-950">📋 আজকের রোগীর সিরিয়াল (${list.length} জন)</h4>
      <button onclick="isTeleDocUnlocked=false;renderDoctorSerialPanel()" class="text-[11px] bg-slate-200 px-2 py-0.5 rounded font-bold">🔒 লক করুন</button>
    </div>
    <div class="space-y-1.5 pt-1">${rows}</div>`;
}

function unlockTeleDoctor() {
  const pass = prompt('আজকের সিরিয়াল তালিকা দেখতে ডক্টর পাসকোড দিন:');
  const validPass = localStorage.getItem('vet_doc_pass') || localStorage.getItem('dr_pass') || 'VET2026';
  if (pass !== validPass) return alert('❌ ভুল পাসকোড! রোগীদের জন্য সিরিয়াল তালিকা গোপনীয় রাখা হয়েছে।');
  isTeleDocUnlocked = true;
  renderDoctorSerialPanel();
}

window.renderTeleTab = renderTeleTab;
window.loadTeleTab = renderTeleTab;
