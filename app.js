let imgBase64 = null, imgMime = null;

window.onload = () => {
  const k = localStorage.getItem('vet_a2_key');
  if (k && document.getElementById('gemini-key')) {
    document.getElementById('gemini-key').value = k;
  }
  openTab('ai');
};

function toggleSettings() {
  document.getElementById('settings-modal').classList.toggle('hidden');
}

function saveSettings() {
  const k = document.getElementById('gemini-key').value.trim();
  if (k) localStorage.setItem('vet_a2_key', k);
  alert('✅ API Key সেভ হয়েছে!');
  toggleSettings();
}
function openTab(t) {
  const root = document.getElementById('app-root');
  if (t === 'ai') {
    root.innerHTML = `
      <h2 class="text-lg font-bold text-emerald-800 mb-3">🤖 AI ভেটেরিনারি রোগ নির্ণয়</h2>
      <input type="file" accept="image/*" onchange="handleImg(event)" class="mb-3 block text-sm">
      <textarea id="ai-prompt" rows="3" placeholder="পশুর ধরন ও লক্ষণ লিখুন..." class="w-full border rounded-lg p-2.5 text-sm mb-3"></textarea>
      <button onclick="runAI()" class="bg-emerald-600 text-white px-5 py-2 rounded-lg font-bold text-sm">🔍 বিশ্লেষণ করুন</button>
      <div id="ai-result" class="mt-4 p-3 bg-emerald-50 rounded-lg text-sm whitespace-pre-wrap hidden"></div>`;
  }
}
async function runAI() {
  const key = localStorage.getItem('vet_a2_key');
  const prompt = document.getElementById('ai-prompt').value.trim();
  const resBox = document.getElementById('ai-result');
  if (!key) return alert('⚠️ আগে উপরে সেটিংস থেকে Gemini API Key সেভ করুন!');
  if (!prompt && !imgBase64) return alert('⚠️ ছবি দিন অথবা লক্ষণ লিখুন!');
  resBox.classList.remove('hidden');
  resBox.innerText = '⏳ AI বিশ্লেষণ করছে, অপেক্ষা করুন...';
  const parts = [{ text: "তুমি বাংলাদেশের একজন অভিজ্ঞ ভেটেরিনারি ডাক্তার। বাংলায় সম্ভাব্য রোগ ও প্রাথমিক করণীয় লেখো: " + prompt }];
  if (imgBase64) parts.push({ inline_data: { mime_type: imgMime, data: imgBase64 } });
  const host = "https://googleapis.com";
  const path = "/v1beta/models/gemini-2.5-flash:generateContent?key=";
  const apiUrl = "https://" + host + path + encodeURIComponent(key);
  try {
    const res = await fetch(apiUrl, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await res.json();
    resBox.innerText = data.candidates?.[0]?.content?.parts?.[0]?.text || ('Error: ' + JSON.stringify(data.error));
  } catch (err) { resBox.innerText = '❌ নেটওয়ার্ক সমস্যা: ' + err.message; }
}
