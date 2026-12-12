// dlo.js - Narayanganj District & Upazila Livestock Office Directory
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('tab-btn-dlo');
  if (btn) btn.addEventListener('click', renderDloTab);
});

const narayanganjOffices = [
  { title: 'জেলা প্রাণিসম্পদ দপ্তর (DLO), নারায়ণগঞ্জ', area: 'সদর / চাষাঢ়া সংলগ্ন, নারায়ণগঞ্জ', service: 'জেলা পর্যায়ের ভ্যাকসিন সরবরাহ, রোগ নির্ণয় ল্যাব ও জরুরি পরামর্শ', phone: '01700000000', map: 'District+Livestock+Office+Narayanganj' },
  { title: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, সদর', area: 'নারায়ণগঞ্জ সদর (ফতুল্লা / সিদ্ধিরগঞ্জ)', service: 'কৃত্রিম প্রজনন, গবাদিপশু ও হাঁস-মুরগির চিকিৎসা', phone: '01700000001', map: 'Upazila+Livestock+Office+Narayanganj+Sadar' },
  { title: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, বন্দর', area: 'বন্দর, নারায়ণগঞ্জ', service: 'টিকা প্রদান, কৃমিনাশক ও খামার নিবন্ধন সেবা', phone: '01700000002', map: 'Upazila+Livestock+Office+Bandar+Narayanganj' },
  { title: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, রূপগঞ্জ', area: 'রূপগঞ্জ, নারায়ণগঞ্জ', service: 'ডেইরি ও পোল্ট্রি রোগ চিকিৎসা এবং পরামর্শ', phone: '01700000003', map: 'Upazila+Livestock+Office+Rupganj+Narayanganj' },
  { title: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, সোনারগাঁও', area: 'সোনারগাঁও, নারায়ণগঞ্জ', service: 'ভেটেরিনারি চিকিৎসা, ভ্যাকসিন ও ঘাস চাষ প্রশিক্ষণ', phone: '01700000004', map: 'Upazila+Livestock+Office+Sonargaon+Narayanganj' },
  { title: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, আড়াইহাজার', area: 'আড়াইহাজার, নারায়ণগঞ্জ', service: 'জরুরি পশু চিকিৎসা ও কৃত্রিম প্রজনন কেন্দ্র', phone: '01700000005', map: 'Upazila+Livestock+Office+Araihazar+Narayanganj' }
];
function renderDloTab() {
  const cards = narayanganjOffices.map(o => `
    <div class="border border-emerald-200 rounded-xl p-3 bg-emerald-50/40 space-y-1.5">
      <h3 class="font-bold text-sm text-emerald-900">🏥 ${o.title}</h3>
      <p class="text-xs text-slate-600">📍 <b>অবস্থান:</b> ${o.area}</p>
      <p class="text-xs text-slate-600">🩺 <b>সেবা:</b> ${o.service}</p>
      <div class="flex gap-2 pt-1">
        <a href="tel:${o.phone}" class="flex-1 text-center bg-emerald-600 text-white py-1.5 rounded-lg text-xs font-bold">📞 কল করুন</a>
        <a href="https://google.com{o.map}" target="_blank" class="flex-1 text-center bg-sky-600 text-white py-1.5 rounded-lg text-xs font-bold">🗺️ ম্যাপে দেখুন</a>
      </div>
    </div>`).join('');

  document.getElementById('app-root').innerHTML = `
    <div class="space-y-3">
      <div class="border-b pb-2">
        <h2 class="text-lg font-bold text-emerald-800">🏥 নারায়ণগঞ্জ জেলা ও উপজেলা প্রাণিসম্পদ অফিস</h2>
        <p class="text-xs text-slate-500">সরকারি ভেটেরিনারি হাসপাতাল ও জরুরি হেল্পলাইন (১৬৩৫৮)</p>
      </div>
      <div class="bg-amber-100 border border-amber-300 p-2.5 rounded-xl text-xs font-bold text-amber-900 flex justify-between items-center">
        <span>☎️ জাতীয় প্রাণিসম্পদ হেল্পলাইন: ১৬৩৫৮</span>
        <a href="tel:16358" class="bg-amber-600 text-white px-3 py-1 rounded-lg">কল ১৬৩৫৮</a>
      </div>
      <div class="space-y-2.5">${cards}</div>
    </div>`;
}
// firebase-sync.js - Optional Firebase Cloud Sync via REST/SDK
document.addEventListener('DOMContentLoaded', initCloudSync);

function initCloudSync() {
  const rawConfig = localStorage.getItem('firebase_config') || document.getElementById('firebase-config')?.value;
  const statusEl = document.getElementById('db-status');
  if (!rawConfig || !statusEl) return;

  try {
    const cfg = JSON.parse(rawConfig);
    if (cfg && cfg.projectId) {
      statusEl.textContent = '☁️ ক্লাউড';
      statusEl.classList.replace('bg-emerald-900', 'bg-sky-600');
      window.vetCloudConfig = cfg;
      syncToFirestore();
    }
  } catch (e) {
    console.warn('Invalid Firebase JSON');
  }
}
async function syncToFirestore() {
  if (!window.vetCloudConfig?.projectId || !window.vetCloudConfig?.apiKey) return;
  const { projectId, apiKey } = window.vetCloudConfig;
  const payload = {
    fields: {
      updatedAt: { stringValue: new Date().toISOString() },
      ehrData: { stringValue: localStorage.getItem('vet_ehr_records') || '[]' },
      orders: { stringValue: localStorage.getItem('vet_med_orders') || '[]' },
      bookings: { stringValue: localStorage.getItem('vet_tele_bookings') || '[]' }
    }
  };
  try {
    await fetch(`https://googleapis.com{projectId}/databases/(default)/documents/veta2_backup/latest?key=${apiKey}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error('Cloud sync error:', err);
  }
}
