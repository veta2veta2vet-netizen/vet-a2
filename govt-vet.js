// govt-vet.js (Part 1/3 - Clean Data)
(function() {
  var STORAGE_KEY = 'vet_govt_doctors_v1';
  var defaultDoctors = [
    {
      id: 'GV-01', div: 'ঢাকা', dist: 'নারায়ণগঞ্জ', upz: 'সদর (ফতুল্লা)', union: 'ফতুল্লা',
      name: 'ডা. মো. আরিফুল ইসলাম', desig: 'উপজেলা প্রাণিসম্পদ কর্মকর্তা (ULO)',
      office: 'উপজেলা প্রাণিসম্পদ দপ্তর, ফতুল্লা',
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
    }
  ];

  window.getGovtDoctors = function() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDoctors));
      return defaultDoctors;
    }
    return JSON.parse(saved);
  };

  window.saveGovtDoctor = function(docObj) {
    var list = window.getGovtDoctors();
    list.unshift(docObj);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };
  // govt-vet.js (Part 2/3 - Render UI)
  window.renderGovtVetTab = function() {
    var root = document.getElementById('app-root');
    if (!root) return;
    var docs = window.getGovtDoctors();
    var divs = Array.from(new Set(docs.map(function(d) { return d.div; })));

    var divOpts = '<option value="">সকল বিভাগ</option>';
    divs.forEach(function(v) { divOpts += '<option value="' + v + '">' + v + '</option>'; });

    root.innerHTML =
      '<div class="space-y-3">' +
        '<div class="bg-emerald-800 text-white p-3.5 rounded-xl flex justify-between items-center">' +
          '<div>' +
            '<h2 class="text-base font-bold">🏛️ সরকারি ভেটেরিনারি চিকিৎসক</h2>' +
            '<p class="text-[11px] text-emerald-100">বিভাগ, জেলা, উপজেলা ও ইউনিয়ন পর্যায়</p>' +
          '</div>' +
          '<button onclick="window.openAddGovtDocModal()" class="bg-amber-400 text-slate-900 px-3 py-1.5 rounded-lg text-xs font-bold shadow">+ ডাক্তার যোগ</button>' +
        '</div>' +
        '<div class="grid grid-cols-2 gap-2 bg-emerald-50 p-3 rounded-xl border border-emerald-200">' +
          '<select id="gv-div" onchange="window.filterGovtDocs(\'div\')" class="bg-white border p-2 rounded-lg text-xs">' + divOpts + '</select>' +
          '<select id="gv-dist" onchange="window.filterGovtDocs(\'dist\')" class="bg-white border p-2 rounded-lg text-xs"><option value="">সকল জেলা</option></select>' +
          '<select id="gv-upz" onchange="window.filterGovtDocs(\'upz\')" class="bg-white border p-2 rounded-lg text-xs"><option value="">সকল উপজেলা</option></select>' +
          '<select id="gv-union" onchange="window.filterGovtDocs(\'union\')" class="bg-white border p-2 rounded-lg text-xs"><option value="">সকল ইউনিয়ন</option></select>' +
          '<input id="gv-search" onkeyup="window.filterGovtDocs(\'search\')" type="text" placeholder="নাম, পদবী বা BVC খুঁজুন..." class="col-span-2 bg-white border p-2 rounded-lg text-xs">' +
        '</div>' +
        '<div id="gv-list" class="space-y-2.5"></div>' +
      '</div>';

    window.filterGovtDocs('init');
  };
// govt-vet.js (Part 3/3 - Filter & Add)
  window.filterGovtDocs = function(trigger) {
    var docs = window.getGovtDoctors();
    var divEl = document.getElementById('gv-div');
    var distEl = document.getElementById('gv-dist');
    var upzEl = document.getElementById('gv-upz');
    var unionEl = document.getElementById('gv-union');
    var q = (document.getElementById('gv-search') ? document.getElementById('gv-search').value : '').toLowerCase();

    if (trigger === 'div') {
      var dists = Array.from(new Set(docs.filter(function(d) { return !divEl.value || d.div === divEl.value; }).map(function(d) { return d.dist; })));
      distEl.innerHTML = '<option value="">সকল জেলা</option>' + dists.map(function(v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
      upzEl.innerHTML = '<option value="">সকল উপজেলা</option>';
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>';
    } else if (trigger === 'dist') {
      var upzs = Array.from(new Set(docs.filter(function(d) { return (!divEl.value || d.div === divEl.value) && (!distEl.value || d.dist === distEl.value); }).map(function(d) { return d.upz; })));
      upzEl.innerHTML = '<option value="">সকল উপজেলা</option>' + upzs.map(function(v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>';
    } else if (trigger === 'upz') {
      var unions = Array.from(new Set(docs.filter(function(d) { return (!distEl.value || d.dist === distEl.value) && (!upzEl.value || d.upz === upzEl.value); }).map(function(d) { return d.union; })));
      unionEl.innerHTML = '<option value="">সকল ইউনিয়ন</option>' + unions.map(function(v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
    }

    var filtered = docs.filter(function(d) {
      return (!divEl.value || d.div === divEl.value) && (!distEl.value || d.dist === distEl.value) &&
             (!upzEl.value || d.upz === upzEl.value) && (!unionEl.value || d.union === unionEl.value) &&
             (!q || d.name.toLowerCase().indexOf(q) > -1 || d.desig.toLowerCase().indexOf(q) > -1 || d.bvc.toLowerCase().indexOf(q) > -1);
    });
var listEl = document.getElementById('gv-list');
    if (!filtered.length) {
      listEl.innerHTML = '<div class="text-center p-6 bg-slate-50 rounded-xl text-xs text-slate-500">কোনো তথ্য পাওয়া যায়নি।</div>';
      return;
    }
    listEl.innerHTML = filtered.map(function(d) {
      return '<div class="bg-white p-3 rounded-xl border border-emerald-200 shadow-sm flex justify-between items-start">' +
        '<div class="space-y-1">' +
          '<span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">' + d.div + ' > ' + d.dist + ' > ' + d.upz + ' > ' + d.union + '</span>' +
          '<h3 class="font-bold text-sm text-slate-800">' + d.name + ' <span class="text-[11px] font-normal text-slate-500">(' + d.bvc + ')</span></h3>' +
          '<p class="text-xs font-semibold text-emerald-700">' + d.desig + '</p>' +
          '<p class="text-[11px] text-slate-600">' + d.office + '</p>' +
        '</div>' +
        '<div class="flex flex-col items-end gap-2">' +
          '<span class="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">' + d.status + '</span>' +
          '<a href="tel:' + d.phone + '" class="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow">📞 কল</a>' +
        '</div>' +
      '</div>';
    }).join('');
  };
window.openAddGovtDocModal = function() {
    var passEl = document.getElementById('custom-dr-pass');
    var savedPass = (passEl && passEl.value) ? passEl.value : (localStorage.getItem('dr_passcode') || 'VET2026');
    var input = prompt('ডক্টর পাসকোড দিন:');
    if (input !== savedPass) return alert('ভুল পাসকোড!');
    var div = prompt('বিভাগের নাম:'); if (!div) return;
    var dist = prompt('জেলার নাম:'); if (!dist) return;
    var upz = prompt('উপজেলার নাম:'); if (!upz) return;
    var union = prompt('ইউনিয়নের নাম:'); if (!union) return;
    var name = prompt('ডাক্তারের নাম:'); if (!name) return;
    var desig = prompt('পদবী:') || 'ভেটেরিনারি সার্জন';
    var office = prompt('কর্মস্থল:') || 'উপজেলা প্রাণিসম্পদ দপ্তর';
    var phone = prompt('মোবাইল নম্বর:'); if (!phone) return;
    var bvc = prompt('BVC নম্বর:') || 'N/A';

    window.saveGovtDoctor({ id: 'GV-' + Date.now(), div: div, dist: dist, upz: upz, union: union, name: name, desig: desig, office: office, phone: phone, bvc: bvc, status: 'অন-ডিউটি' });
    window.renderGovtVetTab();
    alert('সফলভাবে যুক্ত হয়েছে!');
  };
})();
