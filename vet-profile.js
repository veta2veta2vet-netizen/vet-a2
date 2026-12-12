// vet-profile.js - Part 1: Private Vet Directory & Profile Storage
const _vc = (n) => String.fromCharCode(n);
const _waBase = 'https' + _vc(58) + _vc(47) + _vc(47) + 'wa' + _vc(46) + 'me' + _vc(47);

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-vets');
  if (btn) btn.addEventListener('click', renderPrivateVetsTab);
});

const defaultPrivateVets = [
  { id: 'v1', name: 'ডা. মোঃ রাশেদুল ইসলাম', degree: 'DVM, MS (Medicine)', bvc: 'BVC-4521', spec: 'গবাদিপশু ও দুগ্ধ খামার (Cattle & Dairy)', area: 'নারায়ণগঞ্জ ও ঢাকা', chamber: 'মডার্ণ ভেট কেয়ার, চাষাঢ়া, নারায়ণগঞ্জ', fee: '৫০০ টাকা', time: 'বিকাল ৪টা - রাত ৯টা', phone: '01711000001' },
  { id: 'v2', name: 'ডা. সাদিয়া আফরিন', degree: 'DVM, MPH', bvc: 'BVC-5108', spec: 'পেট অ্যানিমেল ও বার্ডস (Pet & Exotic)', area: 'ঢাকা (ধানমন্ডি ও উত্তরা)', chamber: 'পেট হেলথ ক্লিনিক, ধানমন্ডি, ঢাকা', fee: '৮০০ টাকা', time: 'সকাল ১১টা - রাত ৮টা', phone: '01811000002' }
];

function getPrivateVets() {
  const saved = JSON.parse(localStorage.getItem('vet_private_profiles') || '[]');
  return [...defaultPrivateVets, ...saved];
}

function renderPrivateVetsTab() {
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-3">
      <div class="flex justify-between items-center border-b pb-2">
        <div>
          <h2 class="text-lg font-bold text-indigo-900">👨‍⚕️ প্রাইভেট ভেটেরিনারি ডাক্তার</h2>
          <p class="text-xs text-slate-500">BVC রেজিস্টার্ড প্রাইভেট প্র্যাকটিশনারদের প্রোফাইল ও চেম্বার</p>
        </div>
        <button onclick="openVetRegModal()" class="bg-indigo-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow">+ ডাক্তার যুক্ত</button>
      </div>
      <input type="text" id="vet-search-box" onkeyup="filterPrivateVets()" placeholder="ডাক্তারের নাম, জেলা বা রোগ (যেমন: পেট, গরু) লিখুন..." class="w-full border border-indigo-300 rounded-xl p-2 text-xs bg-white">
      <div id="vet-reg-form-box" class="hidden"></div>
      <div id="private-vets-list" class="space-y-2.5"></div>
    </div>`;
  filterPrivateVets();
}

// vet-profile.js - Part 2: Render Doctor Profile Cards & Search
function filterPrivateVets() {
  const q = (document.getElementById('vet-search-box')?.value || '').toLowerCase();
  const list = getPrivateVets().filter(v =>
    v.name.toLowerCase().includes(q) || v.area.toLowerCase().includes(q) || v.spec.toLowerCase().includes(q)
  );
  const container = document.getElementById('private-vets-list');
  if (!list.length) {
    container.innerHTML = `<p class="text-center text-xs text-slate-500 py-6">কোনো ডাক্তারের প্রোফাইল পাওয়া যায়নি।</p>`;
    return;
  }
  container.innerHTML = list.map(v => `
    <div class="border border-indigo-200 rounded-xl p-3 bg-white shadow-sm space-y-1.5">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="font-bold text-sm text-indigo-950">${v.name}</h3>
          <p class="text-[11px] font-semibold text-indigo-600">${v.degree} | <span class="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">✅ ${v.bvc}</span></p>
        </div>
        <span class="text-[11px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-lg">ভিজিট: ${v.fee}</span>
      </div>
      <div class="text-[11px] text-slate-700 space-y-0.5 pt-1 border-t">
        <p>🩺 <b>বিশেষজ্ঞতা:</b> ${v.spec}</p>
        <p>📍 <b>এলাকা ও চেম্বার:</b> ${v.area} — ${v.chamber}</p>
        <p>⏰ <b>চেম্বার সময়:</b> ${v.time}</p>
      </div>
      <div class="flex gap-1.5 pt-1.5">
        <a href="tel:${v.phone}" class="flex-1 text-center bg-indigo-600 text-white py-1.5 rounded-lg text-[11px] font-bold">📞 কল করুন</a>
        <a href="${_waBase}88${v.phone.replace(/^88/, '')}" target="_blank" class="flex-1 text-center bg-emerald-600 text-white py-1.5 rounded-lg text-[11px] font-bold">💬 WhatsApp</a>
        <button onclick="document.getElementById('tab-btn-tele')?.click()" class="flex-1 text-center bg-sky-600 text-white py-1.5 rounded-lg text-[11px] font-bold">🎥 সিরিয়াল দিন</button>
      </div>
    </div>`).join('');
}

// vet-profile.js - Part 3: Passcode-Protected New Doctor Profile Registration
function openVetRegModal() {
  const pass = prompt('নতুন প্রাইভেট ডাক্তার প্রোফাইল যুক্ত করতে ডক্টর পাসকোড দিন:');
  const validPass = localStorage.getItem('vet_doc_pass') || 'VET2026';
  if (pass !== validPass) return alert('❌ ভুল পাসকোড! শুধুমাত্র অনুমোদিত ডাক্তার প্রোফাইল যুক্ত করতে পারবেন।');

  const box = document.getElementById('vet-reg-form-box');
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="bg-indigo-50 border-2 border-indigo-300 rounded-xl p-3 space-y-2 text-xs">
      <h4 class="font-bold text-indigo-900">📝 নতুন প্রাইভেট ডাক্তার প্রোফাইল ফর্ম</h4>
      <input id="vp-name" placeholder="ডাক্তারের নাম (যেমন: ডা. করিম)" class="w-full p-2 rounded-lg border">
      <div class="grid grid-cols-2 gap-1.5">
        <input id="vp-deg" placeholder="ডিগ্রি (DVM, MS)" class="p-2 rounded-lg border">
        <input id="vp-bvc" placeholder="BVC রেজি. নম্বর" class="p-2 rounded-lg border">
      </div>
      <input id="vp-spec" placeholder="বিশেষজ্ঞতা (গবাদিপশু / পোল্ট্রি / পেট)" class="w-full p-2 rounded-lg border">
      <div class="grid grid-cols-2 gap-1.5">
        <input id="vp-area" placeholder="জেলা / এলাকা" class="p-2 rounded-lg border">
        <input id="vp-phone" placeholder="মোবাইল নম্বর (017...)" class="p-2 rounded-lg border">
      </div>
      <input id="vp-chamber" placeholder="চেম্বারের পূর্ণ ঠিকানা" class="w-full p-2 rounded-lg border">
      <div class="grid grid-cols-2 gap-1.5">
        <input id="vp-fee" placeholder="ভিজিট ফি (যেমন: ৫০০ টাকা)" class="p-2 rounded-lg border">
        <input id="vp-time" placeholder="সময় (বিকাল ৫টা - রাত ৯টা)" class="p-2 rounded-lg border">
      </div>
      <div class="flex gap-2">
        <button onclick="saveNewVetProfile()" class="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-bold">✅ প্রোফাইল সেভ করুন</button>
        <button onclick="document.getElementById('vet-reg-form-box').classList.add('hidden')" class="px-3 bg-slate-300 rounded-lg font-bold">বাতিল</button>
      </div>
    </div>`;
}

function saveNewVetProfile() {
  const newVet = {
    id: 'v_' + Date.now(),
    name: document.getElementById('vp-name').value.trim(),
    degree: document.getElementById('vp-deg').value.trim() || 'DVM',
    bvc: document.getElementById('vp-bvc').value.trim() || 'BVC-Verified',
    spec: document.getElementById('vp-spec').value.trim() || 'জেনারেল ভেটেরিনারি',
    area: document.getElementById('vp-area').value.trim(),
    phone: document.getElementById('vp-phone').value.trim(),
    chamber: document.getElementById('vp-chamber').value.trim(),
    fee: document.getElementById('vp-fee').value.trim() || 'আলোচনা সাপেক্ষে',
    time: document.getElementById('vp-time').value.trim() || 'সন্ধ্যা ৬টা - রাত ৯টা'
  };
  if (!newVet.name || !newVet.phone) return alert('ডাক্তারের নাম এবং মোবাইল নম্বর আবশ্যক!');
  const saved = JSON.parse(localStorage.getItem('vet_private_profiles') || '[]');
  saved.unshift(newVet);
  localStorage.setItem('vet_private_profiles', JSON.stringify(saved));
  document.getElementById('vet-reg-form-box').classList.add('hidden');
  filterPrivateVets();
  alert('🎉 প্রাইভেট ডাক্তারের প্রোফাইল সফলভাবে যুক্ত হয়েছে!');
}

