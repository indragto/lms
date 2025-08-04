document.addEventListener('DOMContentLoaded', () => {
    const gameTitle = document.getElementById('game-title');
    const gameBoard = document.getElementById('game-board');
    const gameStatus = document.getElementById('game-status');

    const currentGameType = sessionStorage.getItem('currentGameType');
    const currentChild = JSON.parse(sessionStorage.getItem('currentChild'));

    if (!currentGameType || !currentChild) {
        window.location.href = 'child-selector.html';
        return;
    }

    // --- Game: Matching Pairs ---
    if (currentGameType === 'MATCHING_PAIRS') {
        gameTitle.textContent = 'Mencocokkan Gambar';
        let firstCard = null;
        let secondCard = null;
        let lockBoard = false;
        let matchedPairs = 0;

        const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊'];
        const cards = [...emojis, ...emojis]; // Create pairs
        const totalPairs = emojis.length;

        // Shuffle cards
        cards.sort(() => 0.5 - Math.random());

        // Create card elements
        cards.forEach(emoji => {
            const card = document.createElement('div');
            card.classList.add('match-card');
            card.dataset.emoji = emoji;

            const cardInner = document.createElement('div');
            cardInner.classList.add('match-card-inner');

            const cardFront = document.createElement('div');
            cardFront.classList.add('match-card-front');

            const cardBack = document.createElement('div');
            cardBack.classList.add('match-card-back');
            cardBack.textContent = emoji;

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
            lockBoard = true; // Lock the board while checking for a match
            gameStatus.textContent = 'Mengecek...';

            checkForMatch();
        }

        function checkForMatch() {
            const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;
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
    // --- End Game: Matching Pairs ---
});
