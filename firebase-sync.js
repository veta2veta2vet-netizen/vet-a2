// firebase-sync.js (Part 1/2 - Auto Cloud Connector & Status)
(function() {
  var d = String.fromCharCode(46), sl = String.fromCharCode(47);
  var DEFAULT_FB_URL = 'https:' + sl + sl + 'vet-a2-default-rtdb' + d + 'asia-southeast1' + d + 'firebasedatabase' + d + 'app';

  window.getVetCloudUrl = function() {
    try {
      var cfg = JSON.parse(localStorage.getItem('vet_fb_config') || '{}');
      if (cfg.databaseURL) return cfg.databaseURL.replace(/\/$/, '');
    } catch (e) {}
    return DEFAULT_FB_URL;
  };

  function ensureDefaultConfig() {
    if (!localStorage.getItem('vet_fb_config')) {
      localStorage.setItem('vet_fb_config', JSON.stringify({ databaseURL: DEFAULT_FB_URL }));
    }
    var badge = document.getElementById('db-status');
    if (badge) {
      badge.innerText = '☁️ ক্লাউড';
      badge.className = 'text-xs bg-emerald-500 text-slate-950 font-bold px-2 py-1 rounded-full';
    }
  }

  window.syncVetKeyToCloud = async function(apiKey) {
    if (!apiKey) return;
    var url = window.getVetCloudUrl() + sl + 'vet_config' + sl + 'shared_key' + d + 'json';
    try {
      await fetch(url, { method: 'PUT', body: JSON.stringify({ key: apiKey, updated: Date.now() }) });
    } catch (e) {}
  };
  // firebase-sync.js (Part 2/2 - Cloud Sync for Doctors & EHR)
  window.pushDataToCloud = async function() {
    var base = window.getVetCloudUrl();
    var ehr = JSON.parse(localStorage.getItem('vet_ehr_records') || '[]');
    var govt = JSON.parse(localStorage.getItem('vet_govt_doctors_v1') || '[]');
    try {
      if (ehr.length) await fetch(base + sl + 'vet_data' + sl + 'ehr' + d + 'json', { method: 'PUT', body: JSON.stringify(ehr) });
      if (govt.length) await fetch(base + sl + 'vet_data' + sl + 'govt_docs' + d + 'json', { method: 'PUT', body: JSON.stringify(govt) });
    } catch (e) {}
  };

  window.pullDataFromCloud = async function() {
    var base = window.getVetCloudUrl();
    try {
      var resDoc = await fetch(base + sl + 'vet_data' + sl + 'govt_docs' + d + 'json');
      var cloudDocs = await resDoc.json();
      if (Array.isArray(cloudDocs) && cloudDocs.length) {
        localStorage.setItem('vet_govt_doctors_v1', JSON.stringify(cloudDocs));
      }
      var resEhr = await fetch(base + sl + 'vet_data' + sl + 'ehr' + d + 'json');
      var cloudEhr = await resEhr.json();
      if (Array.isArray(cloudEhr) && cloudEhr.length) {
        localStorage.setItem('vet_ehr_records', JSON.stringify(cloudEhr));
      }
    } catch (e) {}
  };

  window.addEventListener('load', function() {
    ensureDefaultConfig();
    window.pullDataFromCloud();
    setInterval(window.pushDataToCloud, 30000);
  });
})();
