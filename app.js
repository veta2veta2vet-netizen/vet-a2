let imgBase64 = null, imgMime = null;

window.onload = () => {
  openTab('ai');
  const k = localStorage.getItem('vet_a2_key');
  if (k && document.getElementById('api-input')) {
    document.getElementById('api-input').value = k;
  }
};

function saveKeyDirect() {
  const k = document.getElementById('api-input').value.trim();
  if (!k) return alert('⚠️ আগে API Key পেস্ট করুন!');
  localStorage.setItem('vet_a2_key', k);
  alert('✅ API Key সেভ হয়েছে! এবার নিচে লক্ষণ লিখে বিশ্লেষণ করুন।');
}
function saveKeyDirect() {
  const k = document.getElementById('api-input').value.trim();
  if (!k) return alert('⚠️ আগে API Key পেস্ট করুন!');
  localStorage.setItem('vet_a2_key', k);
  alert('✅ API Key সেভ হয়েছে! এবার নিচে লক্ষণ লিখে বিশ্লেষণ করুন।');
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
  const root = document.getElementById('app-root');
  if (t === 'ai') {
    const savedKey = localStorage.getItem('vet_a2_key') || '';
    root.innerHTML = `
      <div style="background:#ecfdf5; padding:12px; border:1px solid #10b981; border-radius:8px; margin-bottom:15px;">
        <label style="font-weight:bold; font-size:13px; display:block; margin-bottom:5px;">🔑 ১. Gemini API Key এখানে বসিয়ে সেভ করুন:</label>
        <input type="text" id="api-input" value="${savedKey}" placeholder="AIzaSy... বা AQ.Ab..." style="width:70%; padding:6px; border:1px solid #ccc; border-radius:5px;">
        <button onclick="saveKeyDirect()" style="background:#059669; color:white; padding:6px 12px; border:none; border-radius:5px; font-weight:bold;">সেভ</button>
      </div>
      <h2 style="font-size:18px; font-weight:bold; color:#065f46; margin-bottom:10px;">🤖 AI ভেটেরিনারি রোগ নির্ণয়</h2>
      <input type="file" accept="image/*" onchange="handleImg(event)" style="margin-bottom:10px; display:block;">
      <textarea id="ai-prompt" rows="3" placeholder="পশুর ধরন ও লক্ষণ লিখুন (যেমন: গরুর জ্বর, মুখ দিয়ে লালা পড়ছে)..." style="width:100%; padding:8px; border:1px solid #ccc; border-radius:6px; margin-bottom:10px;"></textarea>
      <button onclick="runAI()" style="background:#047857; color:white; padding:10px 20px; border:none; border-radius:6px; font-weight:bold;">🔍 বিশ্লেষণ করুন</button>
      <div id="ai-result" style="margin-top:15px; padding:12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; white-space:pre-wrap; display:none;"></div>`;
  } else {
    root.innerHTML = `<p>এই ট্যাবের কোড এরপর যুক্ত করা হবে।</p>`;
  }
}
async function runAI() {
  const key = localStorage.getItem('vet_a2_key');
  const prompt = document.getElementById('ai-prompt').value.trim();
  const resBox = document.getElementById('ai-result');
  if (!key) return alert('⚠️ আগে উপরে Gemini API Key বসিয়ে সেভ চাপুন!');
  if (!prompt && !imgBase64) return alert('⚠️ ছবি দিন অথবা লক্ষণ লিখুন!');
  resBox.style.display = 'block';
  resBox.innerText = '⏳ AI বিশ্লেষণ করছে, অপেক্ষা করুন...';
  const parts = [{ text: "তুমি বাংলাদেশের একজন অভিজ্ঞ ভেটেরিনারি ডাক্তার। বাংলায় সম্ভাব্য রোগ ও প্রাথমিক করণীয় লেখো: " + prompt }];
  if (imgBase64) parts.push({ inline_data: { mime_type: imgMime, data: imgBase64 } });
  const apiUrl = "https://googleapis.com" + encodeURIComponent(key);
  try {
    const res = await fetch(apiUrl, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await res.json();
    resBox.innerText = data.candidates?.[0]?.content?.parts?.[0]?.text || ('Error: ' + JSON.stringify(data.error));
  } catch (err) { resBox.innerText = '❌ নেটওয়ার্ক সমস্যা: ' + err.message; }
}
