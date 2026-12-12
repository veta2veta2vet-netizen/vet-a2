// ehr.js - Part 2: Save Lab Report & Display Records
function saveLabReport() {
  const phone = document.getElementById('lab-phone').value.trim();
  const title = document.getElementById('lab-title').value.trim();
  const fileInput = document.getElementById('lab-file');
  if (!phone || !title || !fileInput.files[0]) return alert('সব তথ্য ও ফাইল দিন!');

  const reader = new FileReader();
  reader.onload = function(e) {
    const labs = JSON.parse(localStorage.getItem('vet_lab_reports') || '[]');
    labs.unshift({ id: Date.now(), phone, title, date: new Date().toLocaleDateString('bn-BD'), fileData: e.target.result, fileName: fileInput.files[0].name });
    localStorage.setItem('vet_lab_reports', JSON.stringify(labs));
    alert('ল্যাব রিপোর্ট সফলভাবে সেভ হয়েছে!');
    renderEhrTab();
  };
  reader.readAsDataURL(fileInput.files[0]);
}
function searchEhrRecords() {
  const query = (document.getElementById('ehr-search-phone')?.value || '').trim();
  const rxList = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
  const labList = JSON.parse(localStorage.getItem('vet_lab_reports') || '[]');
  const container = document.getElementById('ehr-results-list');

  const filteredRx = query ? rxList.filter(r => (r.phone || '').includes(query)) : rxList;
  const filteredLab = query ? labList.filter(l => l.phone.includes(query)) : labList;

  let html = `<h4>💊 প্রেসক্রিপশন হিস্ট্রি (${filteredRx.length})</h4>`;
  html += filteredRx.length ? filteredRx.map(r => `<div style="border:1px solid #ddd; padding:8px; margin-bottom:6px; border-radius:6px;"><b>${r.ownerName || 'খামারি'}</b> (${r.phone || 'N/A'})<br><small>তারিখ: ${r.date || ''} | রোগ: ${r.diagnosis || 'উল্লেখ নেই'}</small></div>`).join('') : '<p><small>কোনো প্রেসক্রিপশন পাওয়া যায়নি।</small></p>';

  html += `<h4 style="margin-top:12px;">📄 ল্যাব টেস্ট রিপোর্ট (${filteredLab.length})</h4>`;
  html += filteredLab.length ? filteredLab.map(l => `<div style="border:1px solid #bae6fd; padding:8px; margin-bottom:6px; border-radius:6px; background:#f8fafc;"><b>${l.title}</b> - ${l.phone} (${l.date})<br><a href="${l.fileData}" download="${l.fileName}" style="color:#0284c7; font-size:13px;">📥 রিপোর্ট দেখুন / ডাউনলোড (${l.fileName})</a></div>`).join('') : '<p><small>কোনো ল্যাব রিপোর্ট নেই।</small></p>';
  container.innerHTML = html;
}
