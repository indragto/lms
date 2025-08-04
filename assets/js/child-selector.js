document.addEventListener('DOMContentLoaded', () => {
    const currentUser = sessionStorage.getItem('currentUser');

    // Lindungi halaman
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const db = JSON.parse(localStorage.getItem('lms_db')) || {};
    const selectionContainer = document.getElementById('child-selection-container');
    const parentChildren = (db.children && db.children[currentUser]) ? db.children[currentUser] : [];

    if (parentChildren.length === 0) {
        selectionContainer.innerHTML = '<p>Anda belum menambahkan anak. Silakan kembali ke dasbor untuk menambahkan.</p>';
        return;
    }

    // Buat kartu untuk setiap anak
    parentChildren.forEach(child => {
        const card = document.createElement('div');
        card.className = 'child-card';
        card.textContent = child.name;
        card.addEventListener('click', () => {
            sessionStorage.setItem('currentChild', JSON.stringify(child));
            window.location.href = 'child-portal.html';
        });
        selectionContainer.appendChild(card);
    });
});
