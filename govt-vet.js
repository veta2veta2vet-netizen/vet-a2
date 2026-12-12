// govt-vet.js (Part 1/3 - Data & Storage)
(function() {
  const STORAGE_KEY = 'vet_govt_doctors_v1';
  const defaultDoctors = [
    {
      id: 'GV-01', div: 'ঢাকা', dist: 'নারায়ণগঞ্জ', upz: 'সদর (ফতুল্লা)', union: 'ফতুল্লা',
      name: 'ডা. মো. আরিফুল ইসলাম', desig: 'উপজেলা প্রাণিসম্পদ কর্মকর্তা (ULO)',
      office: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, ফতুল্লা',
      phone: '01711000001', bvc: 'BVC-4521', status: 'অন-ডিউটি'
    },
    {
      id: 'GV-02', div: 'ঢাকা', dist: 'ঢাকা', upz: 'সাভার', union: 'সাভার সদর',
      name: 'ডা. তানজিলা আক্তার', desig: 'ভেটেরিনারি সার্জন (VS)',
      office: 'উপজেলা ভেটেরিনারি হাসপাতাল, সাভার',
      phone: '01711000002', bvc: 'BVC-5109', status: 'অন-ডিউটি'
    },
    {
      id: 'GV-03', div: 'চট্টগ্রাম', dist: 'কুমিল্লা', upz: 'দাউদকান্দি', union: 'গৌরীপুর',
      name: 'ডা. সাইফুল্লাহ মাহমুদ', desig: 'ভেটেরিনারি সার্জন (VS)',
      office: 'উপজেলা প্রাণিসম্পদ দপ্তর, দাউদকান্দি',
      phone: '01811000003', bvc: 'BVC-3890', status: 'ফিল্ড ভিজিট'
    },
    {
      id: 'GV-04', div: 'রাজশাহী', dist: 'বগুড়া', upz: 'শেরপুর', union: 'গাড়ীদহ',
      name: 'ডা. ফারহানা ইয়াসমিন', desig: 'উপজেলা প্রাণিসম্পদ কর্মকর্তা (ULO)',
      office: 'উপজেলা ভেটেরিনারি হাসপাতাল, শেরপুর',
      phone: '01911000004', bvc: 'BVC-4120', status: 'অন-ডিউটি'
    }
  ];

  window.getGovtDoctors = function() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDoctors));
      return defaultDoctors;
    }
    return JSON.parse(saved);
  };

  window.saveGovtDoctor = function(docObj) {
    const list = window.getGovtDoctors();
    list.unshift(docObj);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };
  // govt-vet.js (Part 2/3 - Render & Cascading Filters)
  window.renderGovtVetTab = function(containerId = 'app-root') {
    const root = document.getElementById(containerId);
    if (!root) return;
    const docs = window.getGovtDoctors();
    const divs = [...new Set(docs.map(d => d.div))];

    root.innerHTML = `
      <div class="p-3 max-w-2xl mx-auto space-y-3">
        <div class="bg-emerald-800 text-white p-4 rounded-xl shadow flex justify-between items-center">
          <div>
            <h2 class="text-lg font-bold">সরকারি ভেটেরিনারি চিকিৎসক</h2>
            <p class="text-xs text-emerald-200">বিভাগ, জেলা, উপজেলা ও ইউনিয়ন পর্যায়</p>
          </div>
          <button onclick="window.openAddGovtDocModal()" class="bg-white text-emerald-900 px-3 py-1.5 rounded-lg text-xs font-bold shadow">
            + ডাক্তার যুক্ত করুন
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl shadow-sm border">
          <select id="gv-div" onchange="window.filterGovtDocs('div')" class="border p-2 rounded text-xs">
            <option value="">সকল বিভাগ</option>
            ${divs.map(v => `<option value="${v}">${v}</option>`).join('')}
          </select>
          <select id="gv-dist" onchange="window.filterGovtDocs('dist')" class="border p-2 rounded text-xs">
            <option value="">সকল জেলা</option>
          </select>
          <select id="gv-upz" onchange="window.filterGovtDocs('upz')" class="border p-2 rounded text-xs">
            <option value="">সকল উপজেলা</option>
          </select>
          <select id="gv-union" onchange="window.filterGovtDocs('union')" class="border p-2 rounded text-xs">
            <option value="">সকল ইউনিয়ন</option>
          </select>
          <input id="gv-search" onkeyup="window.filterGovtDocs('search')" type="text" placeholder="নাম, পদবী বা BVC নং খুঁজুন..." class="col-span-2 border p-2 rounded text-xs">
        </div>

        <div id="gv-list" class="space-y-2"></div>
      </div>
    `;
    window.filterGovtDocs('init');
  };
  // govt-vet.js (Part 3/3 - Filter Logic & Admin Add)
  window.filterGovtDocs = function(trigger) {
    const docs = window.getGovtDoctors();
    const divEl = document.getElementById('gv-div');
    const distEl = document.getElementById('gv-dist');
    const upzEl = document.getElementById('gv-upz');
    const unionEl = document.getElementById('gv-union');
    const q = (document.getElementById('gv-search')?.value || '').toLowerCase();

    if (trigger === 'div') {
      const dists = [...new Set(docs.filter(d => !divEl.value || d.div === divEl.value).map(d => d.dist))];
      distEl.innerHTML = '<option value="">সকল জেলা</option>' + dists.map(v => `<option value="${v}">${v}</option>`).join('');
      upzEl.innerHTML = '<option value="">সকল উপজেলা</option>';
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>';
    } else if (trigger === 'dist') {
      const upzs = [...new Set(docs.filter(d => (!divEl.value || d.div === divEl.value) && (!distEl.value || d.dist === distEl.value)).map(d => d.upz))];
      upzEl.innerHTML = '<option value="">সকল উপজেলা</option>' + upzs.map(v => `<option value="${v}">${v}</option>`).join('');
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>';
    } else if (trigger === 'upz') {
      const unions = [...new Set(docs.filter(d => (!distEl.value || d.dist === distEl.value) && (!upzEl.value || d.upz === upzEl.value)).map(d => d.union))];
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>' + unions.map(v => `<option value="${v}">${v}</option>`).join('');
    }

    const filtered = docs.filter(d => {
      return (!divEl.value || d.div === divEl.value) &&
             (!distEl.value || d.dist === distEl.value) &&
             (!upzEl.value || d.upz === upzEl.value) &&
             (!unionEl.value || d.union === unionEl.value) &&
             (!q || d.name.toLowerCase().includes(q) || d.desig.toLowerCase().includes(q) || d.bvc.toLowerCase().includes(q));
    });

    const listEl = document.getElementById('gv-list');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="text-center p-6 bg-white rounded-xl text-xs text-gray-500">কোনো সরকারি চিকিৎসকের তথ্য পাওয়া যায়নি।</div>`;
      return;
    }
    listEl.innerHTML = filtered.map(d => `
      <div class="bg-white p-3 rounded-xl shadow-sm border border-emerald-100 flex justify-between items-start">
        <div class="space-y-1">
          <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">${d.div} > ${d.dist} > ${d.upz} > ${d.union}</span>
          <h3 class="font-bold text-sm text-gray-800">${d.name} <span class="text-[11px] font-normal text-gray-500">(${d.bvc})</span></h3>
          <p class="text-xs font-medium text-emerald-700">${d.desig}</p>
          <p class="text-[11px] text-gray-600">${d.office}</p>
        </div>
        <div class="flex flex-col items-end gap-2">
          <span class="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">${d.status}</span>
          <a href="tel:${d.phone}" class="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">কল করুন</a>
        </div>
      </div>
    `).join('');
  };

  window.openAddGovtDocModal = function() {
    const pass = localStorage.getItem('vet_doc_passcode') || 'VET2026';
    const input = prompt('নতুন সরকারি ডাক্তার যুক্ত করতে ডক্টর/অ্যাডমিন পাসকোড দিন:');
    if (input !== pass) return alert('ভুল পাসকোড!');
    const div = prompt('বিভাগের নাম (যেমন: ঢাকা):'); if (!div) return;
    const dist = prompt('জেলার নাম:'); if (!dist) return;
    const upz = prompt('উপজেলার নাম:'); if (!upz) return;
    const union = prompt('ইউনিয়নের নাম:'); if (!union) return;
    const name = prompt('ডাক্তারের নাম (যেমন: ডা. ...):'); if (!name) return;
    const desig = prompt('পদবী (যেমন: ভেটেরিনারি সার্জন - VS):') || 'ভেটেরিনারি সার্জন';
    const office = prompt('কর্মস্থল / হাসপাতালের নাম:') || 'উপজেলা প্রাণিসম্পদ দপ্তর';
    const phone = prompt('সরকারি/ব্যক্তিগত মোবাইল নম্বর:'); if (!phone) return;
    const bvc = prompt('BVC রেজিস্ট্রেশন নম্বর (ঐচ্ছিক):') || 'N/A';

    window.saveGovtDoctor({ id: 'GV-' + Date.now(), div, dist, upz, union, name, desig, office, phone, bvc, status: 'অন-ডিউটি' });
    window.renderGovtVetTab();
    alert('সরকারি চিকিৎসকের তথ্য সফলভাবে যুক্ত হয়েছে!');
  };
})();
