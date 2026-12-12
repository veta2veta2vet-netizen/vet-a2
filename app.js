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
function saveSettings() {
  const k = document.getElementById('gemini-key').value.trim();
  if (k) localStorage.setItem('vet_a2_key', k);
  alert('✅ API Key সেভ হয়েছে!');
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
function openTab(t) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('tab-btn-' + t);
  if (btn) btn.classList.add('active');
const root = document.getElementById('app-root');
  if (t === 'ai') {
    root.innerHTML = `
      <h2 style="font-size:18px;font-weight:bold;color:#065f46;margin-bottom:10px;">🤖 AI ভেটেরিনারি রোগ নির্ণয়</h2>
      <input type="file" accept="image/*" onchange="handleImg(event)" style="margin-bottom:10px;display:block;">
      <textarea id="ai-prompt" rows="3" placeholder="পশুর ধরন ও লক্ষণ লিখুন..." style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:10px;"></textarea>
      <button onclick="runAI()" style="background:#059669;color:white;padding:10px 20px;border:none;border-radius:6px;font-weight:bold;">🔍 বিশ্লেষণ করুন</button>
      <div id="ai-result" style="margin-top:15px;padding:12px;background:#ecfdf5;border:1px solid #10b981;border-radius:6px;white-space:pre-wrap;display:none;"></div>`;
  } else {
    root.innerHTML = `<div style="padding:15px;background:#fefce8;border:1px solid #fde047;border-radius:8px;color:#854d0e;font-weight:bold;">🚧 এই ফিচারটির কোড পরবর্তী ধাপে যুক্ত করা হবে।</div>`;
  }
}
async function runAI() {
  const key = localStorage.getItem('vet_a2_key');
  const prompt = document.getElementById('ai-prompt').value.trim();
  const resBox = document.getElementById('ai-result');
  if (!key) return alert('⚠️ আগে উপরে সেটিংস থেকে Gemini API Key সেভ করুন!');
  if (!prompt && !imgBase64) return alert('⚠️ ছবি দিন অথবা লক্ষণ লিখুন!');
  resBox.style.display = 'block';
  resBox.innerText = '⏳ AI বিশ্লেষণ করছে, অপেক্ষা করুন...';
  const parts = [{ text: "তুমি বাংলাদেশের একজন অভিজ্ঞ ভেটেরিনারি ডাক্তার। বাংলায় সম্ভাব্য রোগ ও প্রাথমিক করণীয় লেখো: " + prompt }];
  if (imgBase64) parts.push({ inline_data: { mime_type: imgMime, data: imgBase64 } });
  const apiUrl = 'https:' + '//generativelanguage' + '.googleapis' + '.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await res.json();
    resBox.innerText = data.candidates?.[0]?.content?.parts?.[0]?.text || ('Error: ' + JSON.stringify(data.error));
  } catch (err) { resBox.innerText = '❌ নেটওয়ার্ক সমস্যা: ' + err.message; }
}
