// dlo.js - v2 All Bangladesh Division, District, Upazila & Union Vet Directory
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-dlo');
  if (btn) btn.addEventListener('click', renderDloTab);
});

const bdVetDivisions = {
  'ঢাকা বিভাগ': ['নারায়ণগঞ্জ (DLO: 01937180805)', 'ঢাকা', 'গাজীপুর', 'নরসিংদী', 'মুন্সীগঞ্জ', 'মানিকগঞ্জ', 'টাঙ্গাইল', 'কিশোরগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর'],
  'চট্টগ্রাম বিভাগ': ['চট্টগ্রাম', 'কুমিল্লা', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'নোয়াখালী', 'ফেনী', 'লক্ষ্মীপুর', 'কক্সবাজার', 'রাঙ্গামাটি', 'খাগড়াছড়ি', 'বান্দরবান'],
  'রাজশাহী বিভাগ': ['রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ', 'নওগাঁ', 'নাটোর', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট'],
  'খুলনা বিভাগ': ['খুলনা', 'যশোর', 'সাতক্ষীরা', 'বাগেরহাট', 'কুষ্টিয়া', 'চুয়াডাঙ্গা', 'মেহেরপুর', 'ঝিনাইদহ', 'মাগুরা', 'নড়াইল'],
  'বরিশাল বিভাগ': ['বরিশাল', 'পটুয়াখালী', 'ভোলা', 'পিরোজপুর', 'বরগুনা', 'ঝালকাঠি'],
  'সিলেট বিভাগ': ['সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ'],
  'রংপুর বিভাগ': ['রংপুর', 'দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'ঠাকুরগাঁও'],
  'ময়মনসিংহ বিভাগ': ['ময়মনসিংহ', 'জামালপুর', 'নেত্রকোনা', 'শেরপুর']
};

function renderDloTab() {
  const divOptions = Object.keys(bdVetDivisions).map(d => `<option value="${d}">${d}</option>`).join('');
  document.getElementById('app-root').innerHTML = `
    <div class="space-y-3">
      <div class="border-b pb-2">
        <h2 class="text-lg font-bold text-emerald-800">🏥 সারাদেশের সরকারি ভেটেরিনারি হাসপাতাল</h2>
        <p class="text-xs text-slate-500">৮ বিভাগ, ৬৪ জেলা, ৪৯৫ উপজেলা ও ইউনিয়ন প্রাণিসম্পদ সেবা কেন্দ্র</p>
      </div>
      <div class="bg-amber-100 border border-amber-300 p-2.5 rounded-xl text-xs font-bold text-amber-900 flex justify-between items-center">
        <span>☎️ কেন্দ্রীয় প্রাণিসম্পদ হেল্পলাইন: ১৬৩৫৮</span>
        <a href="tel:16358" class="bg-amber-600 text-white px-3 py-1 rounded-lg">কল ১৬৩৫৮</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <select id="dlo-div-select" onchange="filterDloByDiv()" class="border border-emerald-300 rounded-xl p-2 text-xs font-bold bg-emerald-50">
          <option value="ALL">🇧🇩 সকল বিভাগ (৮টি বিভাগ)</option>
          ${divOptions}
        </select>
        <input type="text" id="dlo-area-search" onkeyup="searchUnionUpazila()" placeholder="জেলা, উপজেলা বা ইউনিয়নের নাম লিখুন..." class="border border-emerald-300 rounded-xl p-2 text-xs bg-white">
      </div>
      <div id="dlo-dynamic-list" class="space-y-2.5"></div>
    </div>`;
  filterDloByDiv();
}
// dlo.js - Part 2: Filter by Division & Search Upazila/Union Clinics
function filterDloByDiv() {
  const selected = document.getElementById('dlo-div-select').value;
  const container = document.getElementById('dlo-dynamic-list');
  const divs = selected === 'ALL' ? Object.keys(bdVetDivisions) : [selected];

  container.innerHTML = divs.map(divName => {
    const distCards = bdVetDivisions[divName].map(dist => {
      const cleanName = dist.split(' (')[0];
      const phoneMatch = dist.match(/\d+/);
      const phone = phoneMatch ? phoneMatch[0] : '16358';
      return `<div class="border border-emerald-200 rounded-xl p-3 bg-white shadow-sm space-y-1.5">
        <div class="flex justify-between items-center">
          <h4 class="font-bold text-xs text-emerald-900">🏥 জেলা প্রাণিসম্পদ দপ্তর (DLO), ${dist}</h4>
          <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">${divName}</span>
        </div>
        <p class="text-[11px] text-slate-600">🩺 সেবা: জেলা ও অধীনস্থ সকল উপজেলা ভেটেরিনারি হাসপাতাল এবং ইউনিয়ন প্রাণিসম্পদ উপকেন্দ্র</p>
        <div class="flex gap-1.5 pt-1">
          <a href="tel:${phone}" class="flex-1 text-center bg-emerald-600 text-white py-1.5 rounded-lg text-[11px] font-bold">📞 কল (${phone})</a>
          <a href="https://google.com{encodeURIComponent(cleanName)}" target="_blank" class="flex-1 text-center bg-sky-600 text-white py-1.5 rounded-lg text-[11px] font-bold">🗺️ জেলা অফিস</a>
          <a href="https://google.com{encodeURIComponent(cleanName)}" target="_blank" class="flex-1 text-center bg-teal-600 text-white py-1.5 rounded-lg text-[11px] font-bold">🏥 উপজেলা/ইউনিয়ন</a>
        </div>
      </div>`;
    }).join('');
    return `<div class="space-y-2"><h3 class="font-bold text-sm text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-lg">📍 ${divName} (${bdVetDivisions[divName].length}টি জেলা)</h3>${distCards}</div>`;
  }).join('');
}

function searchUnionUpazila() {
  const q = document.getElementById('dlo-area-search').value.trim();
  if (!q) return filterDloByDiv();
  const container = document.getElementById('dlo-dynamic-list');
  container.innerHTML = `
    <div class="border-2 border-teal-400 rounded-xl p-3.5 bg-teal-50/60 space-y-2">
      <h3 class="font-bold text-sm text-teal-900">🔍 "${q}" এলাকার সরকারি প্রাণিসম্পদ কেন্দ্রসমূহ</h3>
      <p class="text-xs text-slate-700">উপজেলা প্রাণিসম্পদ দপ্তর, ভেটেরিনারি হাসপাতাল এবং ইউনিয়ন প্রাণিসম্পদ সেবা কেন্দ্র (ULDC):</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        <a href="https://google.com{encodeURIComponent(q)}" target="_blank" class="text-center bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold shadow">🏥 ${q} উপজেলা ভেটেরিনারি হাসপাতাল</a>
        <a href="https://google.com{encodeURIComponent(q)}" target="_blank" class="text-center bg-sky-600 text-white py-2 rounded-xl text-xs font-bold shadow">🏡 ${q} ইউনিয়ন প্রাণিসম্পদ কেন্দ্র</a>
      </div>
      <a href="tel:16358" class="block text-center bg-amber-600 text-white py-2 rounded-xl text-xs font-bold">📞 জরুরি ডাক্তারের পরামর্শ (কল ১৬৩৫৮)</a>
    </div>`;
}
