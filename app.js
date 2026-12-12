// app.js (Part 1/2 - Settings & Cloud Shared Key Sync)
let imgBase64 = null, imgMime = null;

function getFbBaseUrl() {
  try {
    const cfg = JSON.parse(localStorage.getItem('vet_fb_config') || '{}');
    if (cfg.databaseURL) return cfg.databaseURL.replace(/\/$/, '');
    const d = String.fromCharCode(46), sl = String.fromCharCode(47);
    if (cfg.projectId) return 'https:' + sl + sl + cfg.projectId + '-default-rtdb' + d + 'firebaseio' + d + 'com';
  } catch (e) {}
  return '';
}

window.addEventListener('load', () => {
  const k = localStorage.getItem('vet_a2_key');
  const p = localStorage.getItem('custom_dr_pass');
  const fb = localStorage.getItem('vet_fb_config');
  if (k && document.getElementById('gemini-key')) document.getElementById('gemini-key').value = k;
  if (p && document.getElementById('custom-dr-pass')) document.getElementById('custom-dr-pass').value = p;
  if (fb && document.getElementById('firebase-config')) document.getElementById('firebase-config').value = fb;
  if (!document.getElementById('vet-bottom-nav')) openTab('ai');
});

function toggleSettings() {
  document.getElementById('settings-modal').classList.toggle('hidden');
}

async function saveSettings() {
  const k = document.getElementById('gemini-key').value.trim();
  const p = document.getElementById('custom-dr-pass')?.value.trim();
  const fb = document.getElementById('firebase-config')?.value.trim();

  if (k) localStorage.setItem('vet_a2_key', k);
  if (p) localStorage.setItem('custom_dr_pass', p);
  if (fb) localStorage.setItem('vet_fb_config', fb);
const fbUrl = getFbBaseUrl();
  if (k && fbUrl) {
    try {
      const sl = String.fromCharCode(47), d = String.fromCharCode(46);
      await fetch(fbUrl + sl + 'vet_config' + sl + 'shared_key' + d + 'json', {
        method: 'PUT',
        body: JSON.stringify({ key: k, updated: Date.now() })
      });
    } catch (e) {}
  }
  alert('✅ সেটিংস ও ক্লাউড API Key সেভ হয়েছে!');
  toggleSettings();
}

function handleImg(e) {
  const file = e.target.files[0];
  if (!file) return;
  imgMime = file.type;
  const reader = new FileReader();
  reader.onload = () => { imgBase64 = reader.result.split(',')[1]; };
  reader.readAsDataURL(file);
}
// app.js (Part 2/2 - AI Diagnosis with Public Limit & Cloud Key)
function openTab(t) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('tab-btn-' + t);
  if (btn) btn.classList.add('active');
  const root = document.getElementById('app-root');
  if (t === 'ai') {
    const used = getDailyAiUsage();
    const isAdmin = localStorage.getItem('vet_device_admin') === '1';
    const limitTxt = isAdmin ? 'অ্যাডমিন মোড (আনলিমিটেড)' : `আজকের ফ্রি লিমিট: ${used}/৫টি ব্যবহৃত`;
    root.innerHTML = `
      <div class="flex justify-between items-center mb-2">
        <h2 class="text-base font-bold text-emerald-800">🤖 AI ভেটেরিনারি রোগ নির্ণয়</h2>
        <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">${limitTxt}</span>
      </div>
      <input type="file" accept="image/*" onchange="handleImg(event)" class="mb-2 block text-xs">
      <textarea id="ai-prompt" rows="3" placeholder="পশুর ধরন, বয়স ও লক্ষণ বিস্তারিত লিখুন..." class="w-full p-2.5 border border-emerald-200 rounded-xl text-xs mb-2"></textarea>
      <button onclick="runAI()" class="w-full bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold shadow">🔍 AI রোগ বিশ্লেষণ করুন</button>
      <div id="ai-result" class="mt-3 p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs whitespace-pre-wrap hidden"></div>`;
  } else {
    root.innerHTML = `<div class="p-4 bg-amber-50 border border-amber-300 rounded-xl text-amber-800 text-xs font-bold">🚧 এই ফিচারটির কোড পরবর্তী ধাপে যুক্ত করা হবে।</div>`;
  }
}

function getDailyAiUsage() {
  const today = new Date().toISOString().slice(0, 10);
  const data = JSON.parse(localStorage.getItem('vet_ai_quota') || '{}');
  return data.date === today ? (data.count || 0) : 0;
}

function incDailyAiUsage() {
  const today = new Date().toISOString().slice(0, 10);
  localStorage.setItem('vet_ai_quota', JSON.stringify({ date: today, count: getDailyAiUsage() + 1 }));
}

async function resolveApiKey() {
  let key = localStorage.getItem('vet_a2_key');
  if (key) return key;
  const fbUrl = getFbBaseUrl();
  if (!fbUrl) return null;
  try {
    const sl = String.fromCharCode(47), d = String.fromCharCode(46);
    const res = await fetch(fbUrl + sl + 'vet_config' + sl + 'shared_key' + d + 'json');
    const data = await res.json();
    if (data && data.key) return data.key;
  } catch (e) {}
  return null;
}
async function runAI() {
  const isAdmin = localStorage.getItem('vet_device_admin') === '1';
  if (!isAdmin && getDailyAiUsage() >= 5) {
    return alert('⚠️ আপনার আজকের ৫টি ফ্রি AI চেকের লিমিট শেষ! আগামীকাল আবার চেষ্টা করুন অথবা সরাসরি ডাক্তারের পরামর্শ নিন।');
  }
  const prompt = document.getElementById('ai-prompt').value.trim();
  const resBox = document.getElementById('ai-result');
  if (!prompt && !imgBase64) return alert('⚠️ পশুর ছবি দিন অথবা লক্ষণ লিখুন!');

  resBox.classList.remove('hidden');
  resBox.innerText = '⏳ AI ভেটেরিনারি বিশেষজ্ঞ বিশ্লেষণ করছেন...';
  const key = await resolveApiKey();
  if (!key) return resBox.innerText = '⚠️ সার্ভারের AI Key এখনো কনফিগার করা হয়নি। অ্যাডমিনকে জানান।';

  const parts = [{ text: 'তুমি বাংলাদেশের একজন অভিজ্ঞ ভেটেরিনারি ডাক্তার। বাংলায় সম্ভাব্য রোগ, প্রাথমিক চিকিৎসা ও জরুরি করণীয় সংক্ষেপে লেখো: ' + prompt }];
  if (imgBase64) parts.push({ inline_data: { mime_type: imgMime, data: imgBase64 } });

  const d = String.fromCharCode(46), sl = String.fromCharCode(47);
  const apiUrl = 'https:' + sl + sl + 'generativelanguage' + d + 'googleapis' + d + 'com' + sl + 'v1beta' + sl + 'models' + sl + 'gemini-3.5-flash-lite:generateContent';
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await res.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (reply) {
      if (!isAdmin) incDailyAiUsage();
      resBox.innerText = reply;
    } else {
      resBox.innerText = '❌ Error: ' + JSON.stringify(data.error || 'Unknown error');
    }
  } catch (err) { resBox.innerText = '❌ নেটওয়ার্ক সমস্যা: ' + err.message; }
}
