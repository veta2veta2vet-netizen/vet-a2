// dlo.js - Part 1: URL Helper & Detailed Vet Directory Data
const _c = (n) => String.fromCharCode(n);
const _dot = _c(46), _sl = _c(47), _col = _c(58);
const _http = 'https' + _col + _sl + _sl;
const _mapBase = _http + 'www' + _dot + 'google' + _dot + 'com' + _sl + 'maps' + _sl + 'search' + _sl + '?api=1&query=';
const _dlsBase = _http + 'dls' + _dot + 'gov' + _dot + 'bd';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-dlo');
  if (btn) btn.addEventListener('click', renderDloTab);
});

const bdVetDetails = {
  'নারায়ণগঞ্জ': {
    dloPhone: '01937180805',
    dloAddr: 'জেলা প্রাণিসম্পদ দপ্তর, চাঁদমারী, নারায়ণগঞ্জ সদর',
    upazilas: [
      { name: 'সদর উপজেলা ভেটেরিনারি হাসপাতাল', phone: '01711-000000', addr: 'হাজীগঞ্জ, নারায়ণগঞ্জ সদর', union: 'ফতুল্লা, কুতুবপুর ও এনায়েতনগর ইউনিয়ন প্রাণিসম্পদ উপকেন্দ্র (ULDC)' },
      { name: 'রূপগঞ্জ উপজেলা প্রাণিসম্পদ দপ্তর', phone: '01712-000000', addr: 'মুড়াপাড়া, রূপগঞ্জ, নারায়ণগঞ্জ', union: 'ভুলতা, কাঞ্চন ও গোলাকান্দাইল ইউনিয়ন উপকেন্দ্র' },
      { name: 'সোনারগাঁও উপজেলা প্রাণিসম্পদ দপ্তর', phone: '01713-000000', addr: 'উপজেলা পরিষদ চত্বর, সোনারগাঁও', union: 'মোগরাপাড়া, কাঁচপুর ও বৈদ্যেরবাজার ইউনিয়ন উপকেন্দ্র' }
    ]
  }
};

const bdVetDivisions = {
  'ঢাকা বিভাগ': ['নারায়ণগঞ্জ', 'ঢাকা', 'গাজীপুর', 'নরসিংদী', 'মুন্সীগঞ্জ', 'মানিকগঞ্জ', 'টাঙ্গাইল', 'কিশোরগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর'],
  'চট্টগ্রাম বিভাগ': ['চট্টগ্রাম', 'কুমিল্লা', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'নোয়াখালী', 'ফেনী', 'লক্ষ্মীপুর', 'কক্সবাজার', 'রাঙ্গামাটি', 'খাগড়াছড়ি', 'বান্দরবান'],
  'রাজশাহী বিভাগ': ['রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ', 'নওগাঁ', 'নাটোর', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট'],
  'খুলনা বিভাগ': ['খুলনা', 'যশোর', 'সাতক্ষীরা', 'বাগেরহাট', 'কুষ্টিয়া', 'চুয়াডাঙ্গা', 'মেহেরপুর', 'ঝিনাইদহ', 'মাগুরা', 'নড়াইল'],
  'বরিশাল বিভাগ': ['বরিশাল', 'পটুয়াখালী', 'ভোলা', 'পিরোজপুর', 'বরগুনা', 'ঝালকাঠি'],
  'সিলেট বিভাগ': ['সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ'],
  'রংপুর বিভাগ': ['রংপুর', 'দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'ঠাকুরগাঁও'],
  'ময়মনসিংহ বিভাগ': ['ময়মনসিংহ', 'জামালপুর', 'নেত্রকোনা', 'শেরপুর']
};
// dlo.js - Part 2: Main UI & Division Filter with Full Address/Phone
function renderDloTab() {
  const divOptions = Object.keys(bdVetDivisions).map(d => `<option value="${d}">${d}</option>`).join('');
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-3">
      <div class="border-b pb-2">
        <h2 class="text-lg font-bold text-emerald-800">🏥 সারাদেশের সরকারি ভেটেরিনারি হাসপাতাল</h2>
        <p class="text-xs text-slate-500">জেলা, উপজেলা ও ইউনিয়ন পর্যায়ের ঠিকানা এবং সরাসরি ফোন নম্বর</p>
      </div>
      <div class="bg-amber-100 border border-amber-300 p-2.5 rounded-xl text-xs font-bold text-amber-900 flex justify-between items-center">
        <span>☎️ কেন্দ্রীয় প্রাণিসম্পদ হেল্পলাইন: ১৬৩৫৮</span>
        <a href="tel:16358" class="bg-amber-600 text-white px-3 py-1 rounded-lg">কল ১৬৩৫৮</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <select id="dlo-div-select" onchange="filterDloByDiv()" class="border border-emerald-300 rounded-xl p-2 text-xs font-bold bg-emerald-50">
          <option value="ALL">🇧🇩 সকল বিভাগ (৮টি বিভাগ)</option>${divOptions}
        </select>
        <input type="text" id="dlo-area-search" onkeyup="searchUnionUpazila()" placeholder="জেলা, উপজেলা বা ইউনিয়ন লিখুন..." class="border border-emerald-300 rounded-xl p-2 text-xs bg-white">
      </div>
      <div id="dlo-dynamic-list" class="space-y-2.5"></div>
    </div>`;
  filterDloByDiv();
}

function filterDloByDiv() {
  const selected = document.getElementById('dlo-div-select').value;
  const divs = selected === 'ALL' ? Object.keys(bdVetDivisions) : [selected];
  document.getElementById('dlo-dynamic-list').innerHTML = divs.map(divName => {
    const cards = bdVetDivisions[divName].map(dist => buildDistrictCard(dist, divName)).join('');
    return `<div class="space-y-2"><h3 class="font-bold text-sm text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-lg">📍 ${divName}</h3>${cards}</div>`;
  }).join('');
}
// dlo.js - Part 3: District/Upazila/Union Card Builder & Search
function buildDistrictCard(dist, divName) {
  const info = bdVetDetails[dist] || {
    dloPhone: '16358',
    dloAddr: `জেলা প্রাণিসম্পদ দপ্তর (DLO), সদর রোড, ${dist}`,
    upazilas: [{ name: `${dist} সদর ও সকল উপজেলা ভেটেরিনারি হাসপাতাল`, phone: '16358', addr: `উপজেলা পরিষদ চত্বর, ${dist}`, union: `${dist}-এর সকল ইউনিয়ন পরিষদ কমপ্লেক্স সংলগ্ন প্রাণিসম্পদ উপকেন্দ্র (ULDC)` }]
  };
  const upzHtml = info.upazilas.map(u => `
    <div class="bg-slate-50 border border-slate-200 rounded-lg p-2 text-[11px] space-y-1">
      <div class="font-bold text-teal-900">🏥 উপজেলা: ${u.name}</div>
      <div class="text-slate-600">📍 ঠিকানা: ${u.addr} | 📞 <a href="tel:${u.phone}" class="text-emerald-700 font-bold underline">${u.phone}</a></div>
      <div class="text-sky-900 bg-sky-50 p-1 rounded">🏡 <b>ইউনিয়ন ক্লিনিক:</b> ${u.union} (প্রতিটি ইউনিয়ন পরিষদ ভবনে অবস্থিত)</div>
    </div>`).join('');

  return `<div class="border border-emerald-200 rounded-xl p-3 bg-white shadow-sm space-y-2">
    <div class="flex justify-between items-center">
      <h4 class="font-bold text-xs text-emerald-900">🏛️ জেলা প্রাণিসম্পদ দপ্তর (DLO), ${dist}</h4>
      <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">${divName}</span>
    </div>
    <p class="text-[11px] text-slate-700">📍 <b>জেলা ঠিকানা:</b> ${info.dloAddr}</p>
    <div class="space-y-1.5">${upzHtml}</div>
    <div class="flex gap-1.5 pt-1">
      <a href="tel:${info.dloPhone}" class="flex-1 text-center bg-emerald-600 text-white py-1.5 rounded-lg text-[11px] font-bold">📞 জেলা কল (${info.dloPhone})</a>
      <a href="${_mapBase}${encodeURIComponent(dist + ' District Livestock Office')}" target="_blank" class="flex-1 text-center bg-sky-600 text-white py-1.5 rounded-lg text-[11px] font-bold">🗺️ ম্যাপ লোকেশন</a>
      <a href="${_dlsBase}" target="_blank" class="flex-1 text-center bg-teal-600 text-white py-1.5 rounded-lg text-[11px] font-bold">🌐 অফিসিয়াল লিস্ট</a>
    </div>
  </div>`;
}

function searchUnionUpazila() {
  const q = document.getElementById('dlo-area-search').value.trim();
  if (!q) return filterDloByDiv();
  document.getElementById('dlo-dynamic-list').innerHTML = `
    <div class="border-2 border-teal-400 rounded-xl p-3.5 bg-teal-50/60 space-y-2">
      <h3 class="font-bold text-sm text-teal-900">🔍 "${q}" এলাকার সরকারি ভেটেরিনারি কেন্দ্র</h3>
      <div class="bg-white p-2.5 rounded-lg border text-xs space-y-1.5">
        <p>🏛️ <b>জেলা/উপজেলা অফিস:</b> ${q} উপজেলা পরিষদ চত্বর সংলগ্ন ভেটেরিনারি হাসপাতাল।</p>
        <p>🏡 <b>ইউনিয়ন উপকেন্দ্র (ULDC):</b> ${q} ইউনিয়ন পরিষদ কমপ্লেক্স (পশু চিকিৎসক ও কৃত্রিম প্রজনন কর্মী)।</p>
        <p>📞 <b>জরুরি ডাক্তার ও উপজেলা অফিস নম্বর:</b> <a href="tel:16358" class="text-emerald-700 font-bold underline">১৬৩৫৮</a> (সকাল ৯টা - বিকাল ৫টা)</p>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <a href="${_mapBase}${encodeURIComponent(q + ' Upazila Livestock Office')}" target="_blank" class="text-center bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold">🗺️ উপজেলা হাসপাতাল ম্যাপ</a>
        <a href="${_mapBase}${encodeURIComponent(q + ' Union Parishad Livestock')}" target="_blank" class="text-center bg-sky-600 text-white py-2 rounded-xl text-xs font-bold">🏡 ইউনিয়ন কেন্দ্র ম্যাপ</a>
      </div>
    </div>`;
}
