function openTab(tabId) {
    if (tabId === 'jatekosok') {
        window.location.href = 'jatekosok.html';
        return;
    }

    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    const target = document.getElementById(tabId);
    if (target) {
        target.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}