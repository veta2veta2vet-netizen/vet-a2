// home-ui.js (Part 1/3 - Smart Dashboard & Live Stats)
(function() {
  window.renderSmartHome = function() {
    var root = document.getElementById('app-root');
    if (!root) return;

    var rxCount = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]').length;
    var alarmCount = JSON.parse(localStorage.getItem('vet_med_alarms') || '[]').length;
    var govtCount = JSON.parse(localStorage.getItem('vet_govt_doctors_v1') || '[]').length || 3;

    var oldGrid = document.querySelector('main > .grid');
    if (oldGrid) oldGrid.classList.add('hidden');

    root.innerHTML =
      '<div class="space-y-4">' +
        '<div class="bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-4 rounded-2xl shadow-md">' +
          '<div class="flex justify-between items-center mb-3">' +
            '<div>' +
              '<h2 class="text-base font-bold">স্বাগতম, VET-A² ড্যাশবোর্ড</h2>' +
              '<p class="text-[11px] text-emerald-100">আপনার খামার ও পশুচিকিৎসার সকল সেবা এক জায়গায়</p>' +
            '</div>' +
            '<button onclick="openTab(\'ai\')" class="bg-amber-400 text-slate-900 px-3 py-1.5 rounded-xl text-xs font-extrabold shadow">🤖 AI ডাক্তার</button>' +
          '</div>' +
          '<div class="grid grid-cols-3 gap-2 text-center bg-black/20 p-2.5 rounded-xl">' +
            '<div onclick="openTab(\'ehr\')" class="cursor-pointer"><p class="text-lg font-extrabold">' + rxCount + '</p><p class="text-[10px] text-emerald-100">মোট রেকর্ড</p></div>' +
            '<div onclick="openTab(\'rx\')" class="cursor-pointer border-x border-white/20"><p class="text-lg font-extrabold">' + alarmCount + '</p><p class="text-[10px] text-emerald-100">সক্রিয় অ্যালার্ম</p></div>' +
            '<div onclick="openTab(\'govt\')" class="cursor-pointer"><p class="text-lg font-extrabold">' + govtCount + '+</p><p class="text-[10px] text-emerald-100">সরকারি ডাক্তার</p></div>' +
          '</div>' +
        '</div>' +
        '<div id="smart-home-sections" class="space-y-4"></div>' +
      '</div>';

    window.renderHomeSections();
  };
  // home-ui.js (Part 2/3 - Categorized Service Cards)
  window.renderHomeSections = function() {
    var box = document.getElementById('smart-home-sections');
    if (!box) return;

    var groups = [
      {
        title: '🩺 চিকিৎসা ও AI টুলস',
        items: [
          { id: 'ai', icon: '🤖', name: 'AI রোগ নির্ণয়', desc: 'ছবি ও লক্ষণ বিশ্লেষণ', bg: 'bg-emerald-50 border-emerald-200' },
          { id: 'dict', icon: '💊', name: 'মেডিসিন গাইড', desc: 'ডক্টর ডিকশনারি', bg: 'bg-amber-50 border-amber-200' },
          { id: 'calc', icon: '⚖️', name: 'ওজন ও টিকা', desc: 'ক্যালকুলেটর ও চার্ট', bg: 'bg-teal-50 border-teal-200' }
        ]
      },
      {
        title: '🏥 ডাক্তার ও জরুরি সেবা',
        items: [
          { id: 'govt', icon: '🏛️', name: 'সরকারি ডাক্তার', desc: 'বিভাগ-ইউনিয়ন পর্যায়', bg: 'bg-green-50 border-green-300' },
          { id: 'vets', icon: '👨‍⚕️', name: 'প্রাইভেট ডাক্তার', desc: 'বিশেষজ্ঞ তালিকা', bg: 'bg-indigo-50 border-indigo-200' },
          { id: 'tele', icon: '📹', name: 'ভিডিও ও সিরিয়াল', desc: 'অনলাইন পরামর্শ', bg: 'bg-sky-50 border-sky-200' },
          { id: 'dlo', icon: '🏥', name: 'সারাদেশের DLO', desc: 'সরকারি হাসপাতাল', bg: 'bg-slate-50 border-slate-200' }
        ]
      },
      {
        title: '📋 খামার রেকর্ড ও ফার্মেসি',
        items: [
          { id: 'rx', icon: '⏰', name: 'অ্যালার্ম ও Rx', desc: 'ওষুধ ও প্রেসক্রিপশন', bg: 'bg-rose-50 border-rose-200' },
          { id: 'ehr', icon: '📂', name: 'ল্যাব রিপোর্ট', desc: 'ডিজিটাল EHR ফাইল', bg: 'bg-purple-50 border-purple-200' },
          { id: 'pharmacy', icon: '🚚', name: 'ওষুধ ও রিভিউ', desc: 'হোম ডেলিভারি', bg: 'bg-orange-50 border-orange-200' },
          { id: 'patient', icon: '👤', name: 'রোগীর অ্যাকাউন্ট', desc: 'প্রোফাইল ও হিস্ট্রি', bg: 'bg-cyan-50 border-cyan-200' }
        ]
      }
    ];

    box.innerHTML = groups.map(function(g) {
      var cards = g.items.map(function(it) {
        return '<button onclick="openTab(\'' + it.id + '\')" class="' + it.bg + ' border p-3 rounded-xl text-left shadow-sm active:scale-95 transition flex items-start gap-2.5">' +
          '<span class="text-xl">' + it.icon + '</span>' +
          '<div><p class="font-bold text-xs text-slate-800">' + it.name + '</p><p class="text-[10px] text-slate-500 leading-tight mt-0.5">' + it.desc + '</p></div>' +
        '</button>';
      }).join('');
      return '<div><h3 class="text-xs font-extrabold text-slate-700 mb-2 px-1">' + g.title + '</h3><div class="grid grid-cols-2 gap-2">' + cards + '</div></div>';
    }).join('');
  };
  // home-ui.js (Part 3/3 - Bottom Navigation Bar & Auto Init)
  function injectBottomNav() {
    if (document.getElementById('vet-bottom-nav')) return;
    var nav = document.createElement('nav');
    nav.id = 'vet-bottom-nav';
    nav.className = 'fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-200 shadow-lg z-40 px-2 py-1.5';
    nav.innerHTML =
      '<div class="max-w-4xl mx-auto grid grid-cols-5 gap-1 text-center">' +
        '<button onclick="openTab(\'home\')" class="flex flex-col items-center py-1 text-emerald-800 font-bold text-[10px]"><span class="text-base">🏠</span>হোম</button>' +
        '<button onclick="openTab(\'ai\')" class="flex flex-col items-center py-1 text-slate-600 font-bold text-[10px]"><span class="text-base">🤖</span>AI ডাক্তার</button>' +
        '<button onclick="openTab(\'govt\')" class="flex flex-col items-center py-1 text-slate-600 font-bold text-[10px]"><span class="text-base">🏛️</span>সরকারি</button>' +
        '<button onclick="openTab(\'rx\')" class="flex flex-col items-center py-1 text-slate-600 font-bold text-[10px]"><span class="text-base">⏰</span>অ্যালার্ম</button>' +
        '<button onclick="openTab(\'patient\')" class="flex flex-col items-center py-1 text-slate-600 font-bold text-[10px]"><span class="text-base">👤</span>অ্যাকাউন্ট</button>' +
      '</div>';
    document.body.appendChild(nav);
  }

  window.addEventListener('DOMContentLoaded', function() {
    injectBottomNav();
    setTimeout(function() {
      if (typeof window.openTab === 'function') window.openTab('home');
    }, 150);
  });
})();
// home-ui.js - Part 4: Replace Top Grid with Clean Header Drawer
(function() {
  function setupTopDrawer() {
    const oldGrid = document.querySelector('main > .grid');
    if (oldGrid) {
      oldGrid.className = 'hidden fixed inset-x-3 top-16 bg-white p-3 rounded-2xl shadow-2xl border border-emerald-200 z-50 grid-cols-2 gap-2 max-h-[75vh] overflow-y-auto';
      oldGrid.id = 'vet-drawer-menu';
      oldGrid.addEventListener('click', () => oldGrid.classList.add('hidden'));
    }
    const headerBtns = document.querySelector('header .flex.items-center.gap-2');
    if (headerBtns && !document.getElementById('vet-menu-toggle')) {
      const btn = document.createElement('button');
      btn.id = 'vet-menu-toggle';
      btn.className = 'bg-amber-400 text-slate-900 px-2.5 py-1.5 rounded-lg text-xs font-extrabold shadow';
      btn.innerHTML = '☰ মেনু';
      btn.onclick = () => document.getElementById('vet-drawer-menu')?.classList.toggle('hidden');
      headerBtns.prepend(btn);
    }
  }
  window.addEventListener('load', setupTopDrawer);
})();
