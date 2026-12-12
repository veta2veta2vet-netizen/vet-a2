// tab-bridge.js - Master Router with Smart Home
(function() {
  const oldOpenTab = window.openTab;
  window.openTab = function(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('tab-btn-' + tab);
    if (btn) btn.classList.add('active');

    if (tab === 'home' && typeof renderSmartHome === 'function') return renderSmartHome();
    if (tab === 'rx' && typeof renderRxAlarmTab === 'function') return renderRxAlarmTab();
    if (tab === 'ehr' && typeof renderEhrTab === 'function') return renderEhrTab();
    if (tab === 'tele' && typeof renderTeleTab === 'function') return renderTeleTab();
    if (tab === 'pharmacy' && typeof renderPharmacyTab === 'function') return renderPharmacyTab();
    if (tab === 'dlo' && typeof renderDloTab === 'function') return renderDloTab();
    if (tab === 'govt' && typeof renderGovtVetTab === 'function') return renderGovtVetTab();
    if (tab === 'vets' && typeof renderPrivateVetsTab === 'function') return renderPrivateVetsTab();
    if (tab === 'patient' && typeof renderPatientAccountTab === 'function') return renderPatientAccountTab();

    if (typeof oldOpenTab === 'function') {
      try { oldOpenTab(tab); } catch (e) {}
    }
  };
})();
