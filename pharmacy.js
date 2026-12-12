// pharmacy.js - v2 Private Orders & Public Doctor Reviews
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-pharmacy');
  if (btn) btn.addEventListener('click', renderPharmacyTab);
});

function renderPharmacyTab() {
  const root = document.getElementById('app-root');
  if (!root) return;
  root.innerHTML = `
    <div class="space-y-4">
      <h2 class="text-lg font-bold text-emerald-800 border-b pb-2">🚚 ভেটেরিনারি ফার্মেসি ও ডাক্তার রিভিউ</h2>
      <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-emerald-900">💊 ওষুধ হোম ডেলিভারি অর্ডার</h3>
        <input type="text" id="ord-name" placeholder="খামারির নাম ও ঠিকানা (উপজেলাসহ)" class="w-full border rounded-lg p-2 text-sm bg-white">
        <input type="tel" id="ord-phone" placeholder="মোবাইল নম্বর" class="w-full border rounded-lg p-2 text-sm bg-white">
        <textarea id="ord-meds" rows="2" placeholder="প্রয়োজনীয় ওষুধের নাম ও পরিমাণ লিখুন..." class="w-full border rounded-lg p-2 text-sm bg-white"></textarea>
        <button onclick="submitMedOrder()" class="w-full bg-emerald-600 text-white py-2 rounded-lg text-sm font-bold shadow">অর্ডার কনফার্ম করুন (ক্যাশ অন ডেলিভারি)</button>
      </div>
      <div id="my-order-box"></div>
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2">
        <h3 class="font-bold text-sm text-amber-900">⭐ ডাক্তারের চিকিৎসা সম্পর্কে রিভিউ দিন</h3>
        <div class="flex gap-2">
          <input type="text" id="rev-user" placeholder="আপনার নাম" class="flex-1 border rounded-lg p-2 text-sm bg-white">
          <select id="rev-star" class="border rounded-lg p-2 text-sm bg-white font-bold">
            <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐ (৫)</option>
            <option value="⭐⭐⭐⭐">⭐⭐⭐⭐ (৪)</option>
            <option value="⭐⭐⭐">⭐⭐⭐ (৩)</option>
          </select>
        </div>
        <input type="text" id="rev-msg" placeholder="চিকিৎসা কেমন লেগেছে লিখুন..." class="w-full border rounded-lg p-2 text-sm bg-white">
        <button onclick="submitDocReview()" class="w-full bg-amber-500 text-slate-900 py-2 rounded-lg text-sm font-bold shadow">রিভিউ পোস্ট করুন</button>
      </div>
      <div id="public-reviews-list" class="space-y-2"></div>
      <div class="border-t pt-3">
        <button onclick="unlockOrdersAdmin()" class="w-full bg-slate-800 text-white py-2 rounded-xl text-xs font-bold">🔒 ফার্মেসি প্যানেল: সব ওষুধের অর্ডার দেখুন</button>
        <div id="private-orders-list" class="space-y-2 mt-2"></div>
      </div>
    </div>`;
  loadPublicReviews();
}
// pharmacy.js - Part 2: Save Orders, Show Public Reviews & Doctor Unlock
function submitMedOrder() {
  const name = document.getElementById('ord-name').value.trim();
  const phone = document.getElementById('ord-phone').value.trim();
  const meds = document.getElementById('ord-meds').value.trim();
  if (!name || !phone || !meds) return alert('সব তথ্য সঠিকভাবে পূরণ করুন!');

  const orders = JSON.parse(localStorage.getItem('vet_med_orders') || '[]');
  const id = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
  orders.unshift({ id, name, phone, meds, date: new Date().toLocaleDateString('bn-BD') });
  localStorage.setItem('vet_med_orders', JSON.stringify(orders));
  document.getElementById('my-order-box').innerHTML = `<div class="bg-emerald-100 border border-emerald-400 text-emerald-900 p-3 rounded-xl text-xs text-center">✅ অর্ডার গৃহীত হয়েছে! আপনার গোপন অর্ডার আইডি: <b class="text-sm">${id}</b></div>`;
}

function submitDocReview() {
  const user = document.getElementById('rev-user').value.trim() || 'খামারি';
  const star = document.getElementById('rev-star').value;
  const msg = document.getElementById('rev-msg').value.trim();
  if (!msg) return alert('অনুগ্রহ করে আপনার মতামত লিখুন!');

  const reviews = JSON.parse(localStorage.getItem('vet_doc_reviews') || '[]');
  reviews.unshift({ user, star, msg, date: new Date().toLocaleDateString('bn-BD') });
  localStorage.setItem('vet_doc_reviews', JSON.stringify(reviews));
  renderPharmacyTab();
}

function loadPublicReviews() {
  const reviews = JSON.parse(localStorage.getItem('vet_doc_reviews') || '[]');
  document.getElementById('public-reviews-list').innerHTML = `<h4 class="font-bold text-sm text-slate-700">💬 খামারিদের রিভিউ (${reviews.length})</h4>` +
    (reviews.map(r => `<div class="border border-amber-200 p-2.5 rounded-xl text-xs bg-amber-50/40"><b>${r.user}</b> <span>${r.star}</span><br><span class="text-slate-700">${r.msg}</span></div>`).join('') || '<p class="text-xs text-slate-400">এখনো কোনো রিভিউ নেই।</p>');
}

function unlockOrdersAdmin() {
  const pass = localStorage.getItem('custom_dr_pass') || 'VET2026';
  if (prompt('ডক্টর / ফার্মেসি পাসকোড দিন:') !== pass) return alert('❌ ভুল পাসকোড!');
  const orders = JSON.parse(localStorage.getItem('vet_med_orders') || '[]');
  document.getElementById('private-orders-list').innerHTML = `<h4 class="font-bold text-sm text-slate-700">📦 গোপন অর্ডার তালিকা (${orders.length})</h4>` +
    (orders.map(o => `<div class="border border-emerald-200 p-2.5 rounded-xl text-xs bg-slate-50"><b>${o.id}</b> | ${o.name} (${o.phone})<br><span class="text-emerald-800">ওষুধ: ${o.meds}</span></div>`).join('') || '<p class="text-xs text-slate-400">কোনো অর্ডার নেই।</p>');
}
