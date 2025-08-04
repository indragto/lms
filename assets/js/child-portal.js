document.addEventListener('DOMContentLoaded', () => {
    const currentChildString = sessionStorage.getItem('currentChild');

    // Lindungi halaman
    if (!currentChildString) {
        window.location.href = 'child-selector.html';
        return;
    }

    const currentChild = JSON.parse(currentChildString);
    const welcomeMessage = document.getElementById('child-welcome-message');
    const gameCards = document.querySelectorAll('.game-card');

    // Sapa anak dengan namanya
    welcomeMessage.textContent = `Hai, ${currentChild.name}!`;

    // Tambahkan event listener untuk setiap kartu game
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            const gameType = card.getAttribute('data-game-type');

            // Simpan game yang dipilih untuk digunakan di halaman pemain
            sessionStorage.setItem('currentGameType', gameType);

            // Arahkan ke halaman pemain game
            // (Kita akan membuat halaman ini di langkah selanjutnya)
            window.location.href = 'game-player.html';
        });
    });
});
