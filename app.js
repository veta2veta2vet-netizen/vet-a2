<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VET-A² | বাংলাদেশের ভেটেরিনারি সুপার-অ্যাপ</title>
    <script src="https://tailwindcss.com"></script>
    <link href="https://googleapis.com" rel="stylesheet">
    <link rel="stylesheet" href="https://cloudflare.com">
    <script src="https://cloudflare.com"></script>
    <script src="https://gstatic.com"></script>
    <script src="https://gstatic.com"></script>
    <style>
        body { font-family: 'Hind Siliguri', sans-serif; background-color: #f0fdf4; }
        .tab-btn.active { background-color: #047857 !important; color: white !important; }
    </style>
</head>
<body class="text-gray-800 pb-16">
    <header class="bg-emerald-800 text-white shadow-lg sticky top-0 z-50">
        <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <div class="flex items-center gap-2">
                <div class="bg-white text-emerald-800 p-2 rounded-xl text-xl"><i class="fa-solid fa-cow"></i></div>
                <div>
                    <h1 class="text-lg font-bold">VET-A² <span class="text-xs bg-amber-400 text-emerald-950 px-2 py-0.5 rounded-full">SUPER APP</span></h1>
                    <p class="text-[11px] text-emerald-200">স্মার্ট ভেটেরিনারি ও খামার ব্যবস্থাপনা</p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span id="dr-badge" class="hidden text-xs bg-blue-600 px-2 py-1 rounded-full">ডক্টর</span>
                <span id="db-status" class="text-xs bg-emerald-900 px-2 py-1 rounded-full border border-emerald-600">লোকাল</span>
                <button onclick="toggleSettings()" class="bg-amber-500 text-emerald-950 font-bold px-3 py-1.5 rounded-lg text-xs">⚙️ সেটিংস</button>
            </div>
        </div>
    </header>

    <div id="settings-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div class="flex justify-between border-b pb-2"><h3 class="font-bold text-emerald-900">API, ডক্টর পাসকোড ও Firebase</h3><button onclick="toggleSettings()" class="text-xl font-bold">&times;</button></div>
            <input type="password" id="gemini-key" placeholder="১. Gemini API Key (AQ.Ab... বা AIzaSy...)" class="w-full border rounded-lg px-3 py-2 text-sm">
            <input type="text" id="custom-dr-pass" placeholder="২. ডক্টর পাসকোড (ডিফল্ট: VET2026)" class="w-full border rounded-lg px-3 py-2 text-sm">
            <textarea id="firebase-config" rows="3" placeholder='৩. Firebase Config JSON (ঐচ্ছিক)' class="w-full border rounded-lg px-3 py-2 text-xs font-mono"></textarea>
            <div class="flex justify-end gap-2"><button onclick="toggleSettings()" class="px-4 py-1.5 border rounded-lg text-sm">বন্ধ</button><button onclick="saveSettings()" class="bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-sm font-bold">সেভ করুন</button></div>
        </div>
    </div>

    <nav class="bg-white shadow-sm border-b sticky top-[58px] z-40 overflow-x-auto">
        <div class="max-w-6xl mx-auto px-3 py-2 flex space-x-2 min-w-max text-xs font-semibold">
            <button onclick="openTab('ai')" id="tab-btn-ai" class="tab-btn active px-3 py-2 rounded-xl border">🩺 AI ও ছবি রোগ নির্ণয়</button>
            <button onclick="openTab('dict')" id="tab-btn-dict" class="tab-btn px-3 py-2 rounded-xl border border-amber-400 bg-amber-50 text-amber-950">🔒 মেডিসিন ডিকশনারি (Dr.)</button>
            <button onclick="openTab('calc')" id="tab-btn-calc" class="tab-btn px-3 py-2 rounded-xl border">⚖️ ওজন, ডোজ ও ভ্যাকসিন</button>
            <button onclick="openTab('rx')" id="tab-btn-rx" class="tab-btn px-3 py-2 rounded-xl border">📄 PDF প্রেসক্রিপশন ও অ্যালার্ম</button>
            <button onclick="openTab('ehr')" id="tab-btn-ehr" class="tab-btn px-3 py-2 rounded-xl border">🧪 রোগীর অ্যাকাউন্ট ও রিপোর্ট</button>
            <button onclick="openTab('tele')" id="tab-btn-tele" class="tab-btn px-3 py-2 rounded-xl border">📹 ভিডিও কল ও সিরিয়াল</button>
            <button onclick="openTab('med')" id="tab-btn-med" class="tab-btn px-3 py-2 rounded-xl border">🚚 ওষুধ ডেলিভারি ও রিভিউ</button>
            <button onclick="openTab('dlo')" id="tab-btn-dlo" class="tab-btn px-3 py-2 rounded-xl border">🏥 নারায়ণগঞ্জ DLO</button>
        </div>
    </nav>

    <main id="app-root" class="max-w-6xl mx-auto p-4 mt-2"></main>

    <div class="hidden">
        <div id="pdf-box" class="p-8 bg-white text-gray-900 border-2 border-emerald-800">
            <h1 class="text-2xl font-bold text-emerald-800 border-b-2 border-emerald-700 pb-2 mb-3">VET-A² ডিজিটাল ভেটেরিনারি চেম্বার</h1>
            <p id="p-vet" class="font-bold text-sm"></p><p id="p-farmer" class="text-xs mb-2"></p>
            <p id="p-diag" class="text-xs bg-gray-100 p-2 rounded mb-3"></p><h3 class="font-bold text-emerald-800">Rx:</h3>
            <pre id="p-meds" class="whitespace-pre-wrap font-sans text-sm min-h-[150px]"></pre>
            <p class="text-right text-xs border-t pt-3 mt-4">ডাক্তারের স্বাক্ষর | VET-A² Bangladesh</p>
        </div>
    </div>

    <script src="app1.js"></script>
    <script src="app2.js"></script>
</body>
</html>
let db = null, imgBase64 = null, imgMime = null;
let alarms = JSON.parse(localStorage.getItem('vet_a2_alarms') || '[]');

window.onload = () => {
    const k = localStorage.getItem('vet_a2_key');
    if (k) document.getElementById('gemini-key').value = k;
    document.getElementById('custom-dr-pass').value = localStorage.getItem('vet_a2_pass') || 'VET2026';
    const fb = localStorage.getItem('vet_a2_fb');
    if (fb) { document.getElementById('firebase-config').value = fb; initFB(fb); }
    if (sessionStorage.getItem('vet_a2_dr')) document.getElementById('dr-badge').classList.remove('hidden');
    openTab('ai');
    setInterval(checkAlarms, 15000);
};

function toggleSettings() { document.getElementById('settings-modal').classList.toggle('hidden'); }

function saveSettings() {
    const k = document.getElementById('gemini-key').value.trim();
    const p = document.getElementById('custom-dr-pass').value.trim();
    const fb = document.getElementById('firebase-config').value.trim();
    if (k) localStorage.setItem('vet_a2_key', k);
    if (p) localStorage.setItem('vet_a2_pass', p);
    if (fb) { localStorage.setItem('vet_a2_fb', fb); initFB(fb); }
    alert('✅ সেটিংস সেভ হয়েছে!'); toggleSettings();
}

function initFB(str) {
    try {
        if (!firebase.apps.length) firebase.initializeApp(JSON.parse(str));
        db = firebase.firestore();
        document.getElementById('db-status').innerText = '☁️ Firebase';
    } catch (e) {}
}

function openTab(t) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-btn-' + t).classList.add('active');
    const root = document.getElementById('app-root');

    if (t === 'ai') {
        root.innerHTML = `<div class="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div class="bg-emerald-50 p-3.5 border-b flex justify-between items-center"><span class="font-bold text-emerald-950">AI রোগ নির্ণয় (ছবি ও লক্ষণ)</span><select id="animal" class="border rounded-lg px-2 py-1 text-xs bg-white"><option>🐄 গরু/বাছুর</option><option>🐐 ছাগল/ভেড়া</option><option>🐔 মুরগি/হাঁস</option><option>🐕 কুকুর/বিড়াল</option></select></div>
            <div id="chat" class="p-4 h-72 overflow-y-auto space-y-3 bg-gray-50 text-sm"><div class="bg-white border p-3 rounded-xl">আসসালামু আলাইকুম! ক্যামেরা বাটনে ছবি দিন অথবা লক্ষণ লিখুন।</div></div>
            <div id="prev-bar" class="hidden px-4 py-2 bg-emerald-50 text-xs flex justify-between"><span>✅ ছবি যুক্ত হয়েছে</span><button onclick="imgBase64=null;document.getElementById('prev-bar').classList.add('hidden')" class="text-red-600 font-bold">মুছুন</button></div>
            <form onsubmit="askAI(event)" class="p-3 border-t flex gap-2"><label class="bg-emerald-100 text-emerald-800 p-2.5 rounded-xl cursor-pointer">📷<input type="file" accept="image/*" class="hidden" onchange="loadImg(event)"></label><input id="prompt" required placeholder="সমস্যার কথা বাংলায় লিখুন..." class="flex-1 border rounded-xl px-3 py-2 text-sm"><button id="ai-btn" class="bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-bold">বিশ্লেষণ</button></form></div>`;
    } else if (t === 'dict') {
        if (!sessionStorage.getItem('vet_a2_dr')) {
            root.innerHTML = `<div class="bg-white p-6 rounded-2xl border-2 border-amber-300 max-w-md mx-auto text-center space-y-3"><div class="text-3xl">🔒</div><h2 class="font-bold text-lg">মেডিসিন ডিকশনারি (ডাক্তারদের জন্য)</h2><p class="text-xs text-gray-600">সাধারণ খামারিদের জন্য লক করা। BVC নম্বর ও পাসকোড দিন।</p><input id="bvc" placeholder="BVC রেজিঃ নং (যেমন: BVC-4512)" class="w-full border rounded-lg px-3 py-2 text-sm"><input type="password" id="dpass" placeholder="পাসকোড (টেস্ট: VET2026)" class="w-full border rounded-lg px-3 py-2 text-sm"><button onclick="unlockDict()" class="w-full bg-amber-500 font-bold py-2.5 rounded-xl">আনলক করুন</button></div>`;
        } else renderDict();
    } else if (t === 'calc') {
        root.innerHTML = `<div class="grid md:grid-cols-2 gap-4"><div class="bg-white p-5 rounded-2xl border space-y-3"><h3 class="font-bold text-emerald-900">গরুর ওজন ও ডোজ ক্যালকুলেটর</h3><div class="grid grid-cols-2 gap-2"><input type="number" id="girth" placeholder="বুকের বেড় (ইঞ্চি)" class="border rounded-lg p-2 text-sm"><input type="number" id="len" placeholder="দৈর্ঘ্য (ইঞ্চি)" class="border rounded-lg p-2 text-sm"></div><select id="mtype" class="w-full border rounded-lg p-2 text-sm"><option value="alb">কৃমিনাশক (Albendazole 10mg/kg)</option><option value="ivm">আইভারমেকটিন (1ml/50kg SC)</option><option value="vit">ভিটামিন ও মিনারেল</option></select><button onclick="calcWt()" class="w-full bg-emerald-700 text-white py-2 rounded-xl font-bold text-sm">হিসাব করুন</button><div id="wt-res" class="hidden bg-emerald-50 p-3 rounded-xl text-xs border"></div></div><div class="bg-white p-5 rounded-2xl border space-y-2 text-xs"><div class="flex justify-between"><h3 class="font-bold text-sm text-emerald-900">জাতীয় ভ্যাকসিন চার্ট</h3><button onclick="addVac()" class="bg-blue-600 text-white px-2.5 py-1 rounded">+ রিমাইন্ডার</button></div><p class="p-2 bg-gray-50 rounded"><strong>ক্ষুরারোগ (FMD):</strong> ৪ মাস+ — প্রতি ৬ মাস পরপর</p><p class="p-2 bg-gray-50 rounded"><strong>লাম্পি স্কিন (LSD):</strong> ৩ মাস+ — বছরে ১ বার</p><p class="p-2 bg-gray-50 rounded"><strong>তড়কা (Anthrax):</strong> ৬ মাস+ — বছরে ১ বার</p><p class="p-2 bg-gray-50 rounded"><strong>পিপিআর (PPR):</strong> ছাগল/ভেড়া — বছরে ১ বার</p><div id="vac-list" class="text-emerald-800 font-semibold"></div></div></div>`;
    } else if (t === 'rx') {
        root.innerHTML = `<div class="grid md:grid-cols-3 gap-4"><div class="md:col-span-2 bg-white p-5 rounded-2xl border space-y-2.5 text-sm"><h3 class="font-bold text-emerald-900">PDF প্রেসক্রিপশন মেকার</h3><div class="grid grid-cols-2 gap-2"><input id="rx-doc" placeholder="ডাক্তারের নাম ও BVC নং" class="border rounded-lg p-2"><input id="rx-frm" placeholder="খামারির নাম ও মোবাইল" class="border rounded-lg p-2"></div><input id="rx-dia" placeholder="রোগ নির্ণয় (Diagnosis)" class="w-full border rounded-lg p-2"><textarea id="rx-med" rows="4" placeholder="Rx (ওষুধের নাম, মাত্রা ও নিয়ম)" class="w-full border rounded-lg p-2"></textarea><div class="flex gap-2"><button onclick="makePDF()" class="bg-red-600 text-white px-4 py-2 rounded-xl font-bold">PDF ডাউনলোড</button><button onclick="saveRx()" class="bg-emerald-700 text-white px-4 py-2 rounded-xl font-bold">অ্যাকাউন্টে সেভ</button></div></div><div class="bg-white p-5 rounded-2xl border space-y-2.5 text-sm"><h3 class="font-bold text-emerald-900">ওষুধ খাওয়ানোর অ্যালার্ম</h3><input id="al-name" placeholder="ওষুধের নাম" class="w-full border rounded-lg p-2"><input type="time" id="al-time" class="w-full border rounded-lg p-2"><button onclick="addAlarm()" class="w-full bg-amber-500 font-bold py-2 rounded-xl">অ্যালার্ম সেট</button><div id="al-list" class="space-y-1 text-xs"></div></div></div>`;
        renderAlarms();
    } else if (t === 'ehr') {
        root.innerHTML = `<div class="bg-white p-5 rounded-2xl border space-y-4 text-sm"><div class="flex gap-2"><input id="srch-ph" placeholder="রোগীর মোবাইল নম্বর খুঁজুন..." class="border rounded-lg px-3 py-1.5 flex-1"><button onclick="loadEHR()" class="bg-emerald-700 text-white px-4 rounded-lg">খুঁজুন</button></div><form onsubmit="saveEHR(event)" class="grid sm:grid-cols-2 gap-2 bg-emerald-50 p-3.5 rounded-xl border"><input id="e-ph" required placeholder="রোগী/খামারির মোবাইল নম্বর *" class="border rounded-lg p-2 bg-white"><select id="e-tp" class="border rounded-lg p-2 bg-white"><option>🧪 ল্যাব টেস্ট রিপোর্ট</option><option>📄 আগের প্রেসক্রিপশন</option><option>🩻 আল্ট্রাসনোগ্রাম/এক্স-রে</option></select><input id="e-nt" required placeholder="রিপোর্টের বিবরণ ও ফলাফল *" class="sm:col-span-2 border rounded-lg p-2 bg-white"><input type="file" id="e-fl" accept="image/*,.pdf" class="sm:col-span-2 text-xs bg-white p-1.5 border rounded-lg"><button class="sm:col-span-2 bg-emerald-700 text-white py-2 rounded-xl font-bold">রোগীর অ্যাকাউন্টে টেস্ট রিপোর্ট যুক্ত করুন</button></form><div id="ehr-list" class="grid md:grid-cols-2 gap-3"></div></div>`;
        loadEHR();
    } else if (t === 'tele') {
        root.innerHTML = `<div class="grid md:grid-cols-2 gap-4 text-sm"><div class="bg-white p-5 rounded-2xl border space-y-3 text-center"><h3 class="font-bold text-emerald-900">লাইভ ভিডিও ও অডিও কনসালটেশন</h3><div class="flex justify-center gap-2"><button onclick="startCall(false)" class="bg-purple-700 text-white px-4 py-2 rounded-xl font-bold">ভিডিও কল</button><button onclick="startCall(true)" class="bg-emerald-700 text-white px-4 py-2 rounded-xl font-bold">অডিও কল</button></div><div id="call-box" class="hidden"></div></div><div class="bg-white p-5 rounded-2xl border space-y-2.5"><h3 class="font-bold text-emerald-900">ডাক্তারের সিরিয়াল বুকিং</h3><select id="ap-doc" class="w-full border rounded-lg p-2"><option>ডাঃ তানভীর আহমেদ (সকাল ১০টা-১টা)</option><option>ডাঃ সুমাইয়া আক্তার (বিকাল ৪টা-৮টা)</option></select><div class="grid grid-cols-2 gap-2"><input type="date" id="ap-dt" class="border rounded-lg p-2"><select id="ap-sl" class="border rounded-lg p-2"><option>সকাল ১০:৩০</option><option>বিকাল ০৫:০০</option><option>সন্ধ্যা ০৭:৩০</option></select></div><input id="ap-pt" placeholder="আপনার নাম ও মোবাইল" class="w-full border rounded-lg p-2"><button onclick="bookAppt()" class="w-full bg-emerald-700 text-white py-2 rounded-xl font-bold">সিরিয়াল নিশ্চিত করুন</button><div id="ap-list" class="text-xs space-y-1"></div></div></div>`;
    } else if (t === 'med') {
