// tele.js - Direct Mobile-Friendly Video Call & Booking
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-tele');
  if (btn) btn.addEventListener('click', renderTeleTab);
});

function renderTeleTab() {
  const roomID = 'VETA2-' + Math.floor(1000 + Math.random() * 9000);
  const callUrl = `https://vdo.ninja{roomID}&wc&autostart`;
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-4">
      <h2 class="text-lg font-bold text-emerald-800 border-b pb-2">📹 টেলিমেডিসিন ও সরাসরি ভিডিও কল</h2>
      <div class="bg-rose-50 border border-rose-200 rounded-xl p-4 text-center space-y-2.5">
        <h3 class="font-bold text-rose-700 text-sm">🚨 জরুরি সরাসরি ভিডিও কনসালটেশন</h3>
        <p class="text-xs text-slate-600">কোনো অ্যাপ ছাড়াই সরাসরি ব্রাউজারে ভিডিও কল শুরু করতে নিচের বাটনে চাপুন</p>
        <a href="${callUrl}" target="_blank" rel="noopener" class="inline-block bg-rose-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow">🎥 এখনই ভিডিও কল শুরু করুন</a>
        <div class="pt-1">
          <button onclick="copyCallLink('${callUrl}')" class="text-xs text-rose-700 underline font-semibold">📋 খামারিকে পাঠানোর জন্য কল লিংক কপি করুন</button>
        </div>
      </div>
      <div class="bg-blue-50 border border-blue-200 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-blue-900">📅 ডাক্তারের সিরিয়াল বুকিং</h3>
        <input type="text" id="tele-name" placeholder="খামারির নাম" class="w-full border rounded-lg p-2 text-sm bg-white">
        <input type="tel" id="tele-phone" placeholder="মোবাইল নম্বর" class="w-full border rounded-lg p-2 text-sm bg-white">
        <select id="tele-animal" class="w-full border rounded-lg p-2 text-sm bg-white">
          <option value="গরু/মহিষ">গরু / মহিষ</option>
          <option value="ছাগল/ভেড়া">ছাগল / ভেড়া</option>
          <option value="হাঁস-মুরগি">হাঁস-মুরগি (পোল্ট্রি)</option>
          <option value="পোষা প্রাণী">পোষা প্রাণী</option>
        </select>
        <input type="text" id="tele-issue" placeholder="সমস্যার সংক্ষিপ্ত বিবরণ" class="w-full border rounded-lg p-2 text-sm bg-white">
        <button onclick="bookTeleSerial()" class="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-bold shadow">সিরিয়াল নিশ্চিত করুন</button>
      </div>
      <div id="tele-booking-list" class="space-y-2"></div>
    </div>`;
  loadTeleBookings();
}

function copyCallLink(url) {
  navigator.clipboard.writeText(url);
  alert('✅ ভিডিও কল লিংক কপি হয়েছে! এখন WhatsApp বা মেসেঞ্জারে খামারিকে পাঠিয়ে দিন।');
}

function bookTeleSerial() {
  const name = document.getElementById('tele-name').value.trim();
  const phone = document.getElementById('tele-phone').value.trim();
  if (!name || !phone) return alert('নাম ও মোবাইল নম্বর দিন!');
  const list = JSON.parse(localStorage.getItem('vet_tele_bookings') || '[]');
  const token = 'VET-' + Math.floor(100 + Math.random() * 900);
  list.unshift({ token, name, phone, animal: document.getElementById('tele-animal').value, issue: document.getElementById('tele-issue').value.trim(), time: new Date().toLocaleTimeString('bn-BD') });
  localStorage.setItem('vet_tele_bookings', JSON.stringify(list));
  alert(`✅ সিরিয়াল সফল! টোকেন নম্বর: ${token}`);
  renderTeleTab();
}

function loadTeleBookings() {
  const list = JSON.parse(localStorage.getItem('vet_tele_bookings') || '[]');
  document.getElementById('tele-booking-list').innerHTML = `<h4 class="font-bold text-sm text-slate-700">📋 আজকের বুকিং (${list.length})</h4>` +
    (list.length ? list.map(b => `<div class="border border-slate-200 p-2.5 rounded-xl text-xs bg-slate-50"><b>টোকেন: ${b.token}</b> | ${b.name} (${b.phone})<br><span class="text-slate-600">${b.animal} - ${b.issue || 'সাধারণ'} (${b.time})</span></div>`).join('') : '<p class="text-xs text-slate-400">কোনো বুকিং নেই।</p>');
}
