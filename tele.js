// tele.js - Telemedicine Booking & Live Video Call
document.addEventListener('DOMContentLoaded', () => {
  const teleBtn = document.getElementById('tab-btn-tele');
  if (teleBtn) teleBtn.addEventListener('click', renderTeleTab);
});

function renderTeleTab() {
  const root = document.getElementById('app-root');
  root.innerHTML = `
    <div style="padding:12px;">
      <h3>📹 টেলিমেডিসিন ও সরাসরি ভিডিও কল</h3>
      <div style="background:#eff6ff; padding:10px; border-radius:8px; margin-bottom:12px; border:1px solid #bfdbfe;">
        <h4 style="margin:0 0 8px 0;">📅 ডাক্তারের সিরিয়াল বুকিং</h4>
        <input type="text" id="tele-name" placeholder="খামারির নাম" style="width:100%; margin-bottom:6px; padding:6px;">
        <input type="tel" id="tele-phone" placeholder="মোবাইল নম্বর" style="width:100%; margin-bottom:6px; padding:6px;">
        <select id="tele-animal" style="width:100%; margin-bottom:6px; padding:6px;">
          <option value="গরু/মহিষ">গরু / মহিষ</option>
          <option value="ছাগল/ভেড়া">ছাগল / ভেড়া</option>
          <option value="হাঁস-মুরগি">হাঁস-মুরগি (পোল্ট্রি)</option>
          <option value="পোষা প্রাণী">পোষা প্রাণী (কুকুর/বিড়াল)</option>
        </select>
        <input type="text" id="tele-issue" placeholder="সমস্যার সংক্ষিপ্ত বিবরণ" style="width:100%; margin-bottom:8px; padding:6px;">
        <button onclick="bookTeleSerial()" style="width:100%; padding:8px; background:#2563eb; color:#fff; border:none; border-radius:6px;">সিরিয়াল নিশ্চিত করুন</button>
      </div>
      <div style="background:#fef2f2; padding:10px; border-radius:8px; margin-bottom:12px; border:1px solid #fecaca; text-align:center;">
        <h4 style="margin:0 0 6px 0; color:#dc2626;">🚨 জরুরি সরাসরি ভিডিও কনসালটেশন</h4>
        <p style="font-size:12px; margin:0 0 8px 0;">ডাক্তারের সাথে সরাসরি চেম্বার রুমে যুক্ত হতে নিচের বাটনে চাপুন</p>
        <button onclick="startVetVideoCall()" style="padding:10px 16px; background:#dc2626; color:#fff; border:none; border-radius:6px; font-weight:bold;">🎥 এখনই ভিডিও কল শুরু করুন</button>
      </div>
      <div id="tele-booking-list"></div>
    </div>`;
  loadTeleBookings();
}
function bookTeleSerial() {
  const name = document.getElementById('tele-name').value.trim();
  const phone = document.getElementById('tele-phone').value.trim();
  const animal = document.getElementById('tele-animal').value;
  const issue = document.getElementById('tele-issue').value.trim();
  if (!name || !phone) return alert('নাম ও মোবাইল নম্বর দিন!');

  const bookings = JSON.parse(localStorage.getItem('vet_tele_bookings') || '[]');
  const serialNo = 'VET-' + Math.floor(100 + Math.random() * 900);
  bookings.unshift({ serialNo, name, phone, animal, issue, time: new Date().toLocaleTimeString('bn-BD') });
  localStorage.setItem('vet_tele_bookings', JSON.stringify(bookings));
  alert(`সিরিয়াল সফল! আপনার টোকেন নম্বর: ${serialNo}`);
  renderTeleTab();
}

function loadTeleBookings() {
  const bookings = JSON.parse(localStorage.getItem('vet_tele_bookings') || '[]');
  const listDiv = document.getElementById('tele-booking-list');
  listDiv.innerHTML = `<h4>📋 আজকের বুকিং তালিকা (${bookings.length})</h4>` +
    (bookings.length ? bookings.map(b => `<div style="border:1px solid #ddd; padding:8px; margin-bottom:6px; border-radius:6px;"><b>টোকেন: ${b.serialNo}</b> | ${b.name} (${b.phone})<br><small>প্রাণী: ${b.animal} | সমস্যা: ${b.issue || 'সাধারণ'} (${b.time})</small></div>`).join('') : '<p><small>এখনো কোনো সিরিয়াল বুকিং নেই।</small></p>');
}

function startVetVideoCall() {
  const roomName = 'VETA2-Chamber-' + Math.floor(1000 + Math.random() * 9000);
  window.open(`https://jit.si{roomName}`, '_blank');
}
