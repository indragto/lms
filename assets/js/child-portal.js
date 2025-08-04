document.addEventListener('DOMContentLoaded', () => {
    const currentChildString = sessionStorage.getItem('currentChild');
    const currentUser = sessionStorage.getItem('currentUser'); // Diperlukan untuk mengambil game

    // Lindungi halaman
    if (!currentChildString || !currentUser) {
        window.location.href = 'child-selector.html';
        return;
    }

    const currentChild = JSON.parse(currentChildString);
    const welcomeMessage = document.getElementById('child-welcome-message');
    const gameListContainer = document.getElementById('game-list-container');

    // Sapa anak dengan namanya
    welcomeMessage.textContent = `Hai, ${currentChild.name}!`;

    // Ambil data game dari localStorage
    const db = JSON.parse(localStorage.getItem('lms_db')) || {};
    const parentGames = (db.games && db.games[currentUser]) ? db.games[currentUser] : [];

    // Render daftar game
    if (parentGames.length === 0) {
        gameListContainer.innerHTML = '<p>Orang tuamu belum membuat game. Minta mereka untuk membuatkanmu beberapa!</p>';
        return;
    }

    parentGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.textContent = game.title;

        card.addEventListener('click', () => {
            // Simpan ID game yang dipilih untuk digunakan oleh game player
            sessionStorage.setItem('currentGameId', game.id);
            window.location.href = 'game-player.html';
        });

        gameListContainer.appendChild(card);
    });
});
