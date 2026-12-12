let isDr = false;

const DRUG_DB = [
  { name: "Oxytetracycline (Renamycin)", dose: "5–10 mg/kg (IM/IV)", wp: "মাংস: ২১ দিন, দুধ: ৭ দিন", use: "ব্যাকটেরিয়াল সংক্রমণ, জ্বর, শ্বাসকষ্ট" },
  { name: "Ceftriaxone (Ceftron-Vet)", dose: "10–15 mg/kg (IM/IV)", wp: "মাংস: ১৪ দিন, দুধ: ৪ দিন", use: "তীব্র নিউমোনিয়া, ম্যাস্টাইটিস, সেপটিসেমিয়া" },
  { name: "Meloxicam (Mel-Vet)", dose: "0.5 mg/kg (SC/IM)", wp: "মাংস: ১৫ দিন, দুধ: ৫ দিন", use: "জ্বর, ব্যথা ও প্রদাহনাশক (NSAID)" },
  { name: "Ivermectin (Vermic)", dose: "0.2 mg/kg (1 ml / 50 kg SC)", wp: "মাংস: ২৮ দিন (দুগ্ধবতী গাভীতে নিষিদ্ধ)", use: "অন্তঃ ও বহিঃপরজীবী (কৃমি, উকুন, মাইট)" },
  { name: "Triclabendazole + Levamisole", dose: "1 Bolus / 75–100 kg (Oral)", wp: "মাংস: ১৪ দিন, দুধ: ৩ দিন", use: "কলিজা কৃমি ও গোলকৃমি নাশক" }
];
const VACCINES = [
  { name: "ক্ষুরারোগ (FMD)", age: "৪ মাস বয়স থেকে", interval: "প্রতি ৬ মাস পরপর", dose: "২-৩ মি.লি. (চামড়ার নিচে)" },
  { name: "লাম্পি স্কিন (LSD)", age: "৩ মাস বয়স থেকে", interval: "বছরে ১ বার", dose: "১-২ মি.লি. (চামড়ার নিচে)" },
  { name: "তড়কা (Anthrax)", age: "৬ মাস বয়স থেকে", interval: "বছরে ১ বার (বর্ষার আগে)", dose: "১ মি.লি. (চামড়ার নিচে)" },
  { name: "বাদলা (Black Quarter - BQ)", age: "৬ মাস - ২ বছর", interval: "প্রতি ৬ মাস পরপর", dose: "৫ মি.লি. (চামড়ার নিচে)" },
  { name: "পিপিআর (PPR - ছাগল/ভেড়া)", age: "৩ মাস বয়স থেকে", interval: "প্রতি ৩ বছর পরপর", dose: "১ মি.লি. (চামড়ার নিচে)" }
];
const baseOpenTab = window.openTab;
window.openTab = function(t) {
  if (t === 'dict' || t === 'calc') {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('tab-btn-' + t);
    if (btn) btn.classList.add('active');
    const root = document.getElementById('app-root');
    if (t === 'dict') renderDict(root);
    if (t === 'calc') renderCalc(root);
  } else {
    baseOpenTab(t);
  }
};
function renderDict(root) {
  if (!isDr) {
    root.innerHTML = `
      <div style="background:#fffbeb;border:1px solid #f59e0b;padding:15px;border-radius:8px;">
        <h2 style="font-size:17px;font-weight:bold;color:#92400e;margin-bottom:8px;">🔒 ডক্টর-অনলি মেডিসিন ডিকশনারি</h2>
        <p style="font-size:13px;margin-bottom:10px;">শুধুমাত্র রেজিস্টার্ড ডাক্তাররা BVC নম্বর ও পাসকোড দিয়ে আনলক করতে পারবেন।</p>
        <input type="text" id="bvc-no" placeholder="BVC রেজিস্ট্রেশন নম্বর (যেমন: 4512)" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:8px;">
        <input type="password" id="dr-pass" placeholder="পাসকোড লিখুন (ডিফল্ট: VET2026)" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:10px;">
        <button onclick="unlockDr()" style="background:#d97706;color:white;padding:8px 16px;border:none;border-radius:6px;font-weight:bold;">🔓 আনলক করুন</button>
      </div>`;
    return;
  }
  const listHtml = DRUG_DB.map(d => `
    <div style="border:1px solid #d1fae5;background:#f0fdf4;padding:10px;border-radius:6px;margin-bottom:8px;">
      <div style="font-weight:bold;color:#065f46;">💊 ${d.name}</div>
      <div style="font-size:13px;"><strong>ডোজ:</strong> ${d.dose} | <strong>কাজ:</strong> ${d.use}</div>
      <div style="font-size:12px;color:#b91c1c;"><strong>Withdrawal Period:</strong> ${d.wp}</div>
    </div>`).join('');
  root.innerHTML = `
  <h2 style="font-size:17px;font-weight:bold;color:#065f46;margin-bottom:10px;">👨‍⚕️ ড্রাগ ইনডেক্স ও রোগভিত্তিক ওষুধ সার্চ</h2>
    <div style="display:flex;gap:6px;margin-bottom:12px;">
      <input type="text" id="ai-drug-q" placeholder="ওষুধ বা রোগের নাম লিখুন (যেমন: Mastitis, Renamycin)..." style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;">
      <button onclick="searchDrugAI()" style="background:#059669;color:white;padding:8px 12px;border:none;border-radius:6px;font-weight:bold;">AI সার্চ</button>
    </div>
    <div id="ai-drug-res" style="display:none;padding:10px;background:#eff6ff;border:1px solid #93c5fd;border-radius:6px;margin-bottom:12px;white-space:pre-wrap;font-size:13px;"></div>
    ${listHtml}`;
}
function unlockDr() {
  const bvc = document.getElementById('bvc-no').value.trim();
  const pass = document.getElementById('dr-pass').value.trim();
  const savedPass = localStorage.getItem('vet_a2_pass') || 'VET2026';
  if (!bvc || pass !== savedPass) return alert('❌ ভুল BVC নম্বর বা পাসকোড! (ডিফল্ট: VET2026)');
  isDr = true;
  localStorage.setItem('vet_a2_bvc', bvc);
  document.getElementById('dr-badge').classList.remove('hidden');
  renderDict(document.getElementById('app-root'));
}
async function searchDrugAI() {
  const q = document.getElementById('ai-drug-q').value.trim();
  const key = localStorage.getItem('vet_a2_key');
  const box = document.getElementById('ai-drug-res');
  if (!q) return alert('⚠️ ওষুধ অথবা রোগের নাম লিখুন!');
  if (!key) return alert('⚠️ আগে সেটিংস থেকে API Key দিন!');
  box.style.display = 'block';
  box.innerText = '⏳ বাংলাদেশ ও আন্তর্জাতিক ওষুধের তালিকা খোঁজা হচ্ছে...';
  const promptText = `ভেটেরিনারি ফার্মাকোলজিস্ট হিসেবে "${q}" সম্পর্কে বাংলায় লেখো: ১. বাংলাদেশে প্রচলিত ব্র্যান্ডের ওষুধসমূহ (Renata, Square, ACI, Acme ইত্যাদি) ও ডোজ (mg/kg)। ২. আন্তর্জাতিকভাবে (Global/World) ব্যবহৃত আধুনিক সব ওষুধের জেনেরিক নাম ও ডোজ। ৩. Withdrawal Period।`;
  const apiUrl = 'https:' + '//generativelanguage' + '.googleapis' + '.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
  const res = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] }) });
  const data = await res.json();
  box.innerText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'তথ্য পাওয়া যায়নি';
}
function renderCalc(root) {
  const vList = VACCINES.map(v => `
    <div style="border-bottom:1px solid #e2e8f0;padding:8px 0;font-size:13px;">
      <strong style="color:#065f46;">💉 ${v.name}</strong> — বয়স: ${v.age} | মেয়াদ: ${v.interval} | ডোজ: ${v.dose}
    </div>`).join('');
  root.innerHTML = `
  <h2 style="font-size:17px;font-weight:bold;color:#065f46;margin-bottom:10px;">⚖️ গরুর লাইভ ওজন ও ডোজ ক্যালকুলেটর</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
      <input type="number" id="c-girth" placeholder="বুকের বেড় (ইঞ্চি)" style="padding:8px;border:1px solid #ccc;border-radius:6px;">
      <input type="number" id="c-len" placeholder="দৈর্ঘ্য (ইঞ্চি)" style="padding:8px;border:1px solid #ccc;border-radius:6px;">
    </div>
    <button onclick="calcCowWeight()" style="background:#059669;color:white;padding:8px 16px;border:none;border-radius:6px;font-weight:bold;margin-bottom:10px;">হিসাব করুন</button>
    <div id="weight-res" style="display:none;padding:12px;background:#ecfdf5;border:1px solid #10b981;border-radius:6px;margin-bottom:15px;font-size:14px;"></div>
    <h3 style="font-size:16px;font-weight:bold;color:#065f46;margin-top:15px;margin-bottom:8px;">📅 জাতীয় ভ্যাকসিন চার্ট ও রিমাইন্ডার</h3>
    <div style="background:#f8fafc;padding:10px;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:10px;">${vList}</div>
    <div style="display:flex;gap:6px;">
      <input type="text" id="vac-note" placeholder="টিকার নাম ও তারিখ লিখুন (যেমন: FMD - 20 Dec)" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;">
      <button onclick="saveVacRem()" style="background:#0284c7;color:white;padding:8px 12px;border:none;border-radius:6px;font-weight:bold;font-size:13px;">সেভ</button>
    </div>
    <div id="vac-rem-list" style="margin-top:8px;font-size:13px;color:#0369a1;">${localStorage.getItem('vet_vac_rem') || ''}</div>`;
}
function calcCowWeight() {
  const g = parseFloat(document.getElementById('c-girth').value);
  const l = parseFloat(document.getElementById('c-len').value);
  if (!g || !l) return alert('⚠️ বুকের বেড় ও দৈর্ঘ্য ইঞ্চিতে লিখুন!');
  const kg = ((g * g * l) / 660).toFixed(1);
  const mon = (kg / 40).toFixed(2);
  const meat = (kg * 0.55).toFixed(1);
  const bolus = Math.ceil(kg / 75);
  const box = document.getElementById('weight-res');
  box.style.display = 'block';
  box.innerHTML = `<strong>🐂 আনুমানিক লাইভ ওজন:</strong> ${kg} কেজি (${mon} মণ)<br><strong>🥩 সম্ভাব্য মাংস (৫৫%):</strong> ${meat} কেজি<br><strong>💊 কৃমিনাশক ডোজ:</strong> প্রায় ${bolus} টি বোলাস (৭৫ কেজিতে ১টি হিসেবে)`;
}
function saveVacRem() {
  const note = document.getElementById('vac-note').value.trim();
  if (!note) return;
  const old = localStorage.getItem('vet_vac_rem') || '';
  const updated = old + `<div>⏰ রিমাইন্ডার: ${note}</div>`;
  localStorage.setItem('vet_vac_rem', updated);
  document.getElementById('vac-rem-list').innerHTML = updated;
  document.getElementById('vac-note').value = '';
}
