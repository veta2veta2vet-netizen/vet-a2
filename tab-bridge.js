(function() {
  const oldOpenTab = window.openTab;
  window.openTab = function(tab) {
    if (typeof oldOpenTab === 'function') {
      try { oldOpenTab(tab); } catch (e) {}
    }
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('tab-btn-' + tab);
    if (btn) btn.classList.add('active');

    setTimeout(() => {
      if (tab === 'ehr' && typeof renderEhrTab === 'function') renderEhrTab();
      if (tab === 'tele' && typeof renderTeleTab === 'function') renderTeleTab();
      if (tab === 'pharmacy' && typeof renderPharmacyTab === 'function') renderPharmacyTab();
      if (tab === 'dlo' && typeof renderDloTab === 'function') renderDloTab();
    }, 50);
  };
})();
