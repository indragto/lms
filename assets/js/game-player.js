document.addEventListener('DOMContentLoaded', () => {
    const gameTitle = document.getElementById('game-title');
    const gameBoard = document.getElementById('game-board');
    const gameStatus = document.getElementById('game-status');

    // Ambil data yang diperlukan dari sessionStorage
    const currentGameId = parseInt(sessionStorage.getItem('currentGameId'), 10);
    const currentUser = sessionStorage.getItem('currentUser');
    const currentChild = JSON.parse(sessionStorage.getItem('currentChild'));

    // Lindungi halaman: pastikan semua data ada
    if (!currentGameId || !currentUser || !currentChild) {
        alert('Sesi tidak valid. Silakan mulai lagi.');
        window.location.href = 'child-selector.html';
        return;
    }

    // Ambil database dari localStorage untuk menemukan detail game
    const db = JSON.parse(localStorage.getItem('lms_db')) || {};
    const parentGames = (db.games && db.games[currentUser]) ? db.games[currentUser] : [];
    const currentGame = parentGames.find(game => game.id === currentGameId);

    // Pastikan game ditemukan
    if (!currentGame) {
        alert('Game tidak ditemukan. Mungkin sudah dihapus.');
        window.location.href = 'child-portal.html';
        return;
    }

    // --- Logika Game: Mencocokkan Pasangan (Dinamis) ---
    if (currentGame.type === 'MATCHING_PAIRS') {
        gameTitle.textContent = currentGame.title; // Gunakan judul dari data game
        let firstCard = null;
        let secondCard = null;
        let lockBoard = false;
        let matchedPairs = 0;

        const items = currentGame.pairs; // Gunakan item dari data game
        const cards = [...items, ...items]; // Buat pasangan
        const totalPairs = items.length;

        // Acak kartu
        cards.sort(() => 0.5 - Math.random());

        // Buat elemen kartu
        cards.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('match-card');
            card.dataset.item = item; // Gunakan 'item' sebagai pengganti 'emoji'

            const cardInner = document.createElement('div');
            cardInner.classList.add('match-card-inner');

            const cardFront = document.createElement('div');
            cardFront.classList.add('match-card-front');

            const cardBack = document.createElement('div');
            cardBack.classList.add('match-card-back');
            cardBack.textContent = item;

            cardInner.appendChild(cardFront);
            cardInner.appendChild(cardBack);
            card.appendChild(cardInner);
            gameBoard.appendChild(card);

            card.addEventListener('click', flipCard);
        });

        function flipCard() {
            if (lockBoard) return;
            if (this === firstCard) return;

            this.classList.add('flipped');

            if (!firstCard) {
                firstCard = this;
                return;
            }

            secondCard = this;
            lockBoard = true;
            gameStatus.textContent = 'Mengecek...';

            checkForMatch();
        }

        function checkForMatch() {
            const isMatch = firstCard.dataset.item === secondCard.dataset.item;
            isMatch ? disableCards() : unflipCards();
        }

        function disableCards() {
            firstCard.removeEventListener('click', flipCard);
            secondCard.removeEventListener('click', flipCard);

            matchedPairs++;
            gameStatus.textContent = `Benar! ${matchedPairs} dari ${totalPairs} pasang ditemukan.`;

            if (matchedPairs === totalPairs) {
                setTimeout(() => {
                    gameStatus.textContent = 'Hore, kamu menang!';
                }, 500);
            }

            resetBoard();
        }

        function unflipCards() {
            setTimeout(() => {
                firstCard.classList.remove('flipped');
                secondCard.classList.remove('flipped');
                gameStatus.textContent = 'Coba lagi!';
                resetBoard();
            }, 1200);
        }

        function resetBoard() {
            [firstCard, secondCard, lockBoard] = [null, null, false];
        }
    }
    // --- End Game Logic ---
});
