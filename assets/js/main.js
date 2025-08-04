document.addEventListener('DOMContentLoaded', () => {
    const currentUser = sessionStorage.getItem('currentUser');

    // Lindungi halaman: jika tidak ada yang login, kembali ke halaman utama
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const db = JSON.parse(localStorage.getItem('lms_db')) || {};

    // Inisialisasi data anak jika belum ada
    if (!db.children) {
        db.children = {};
    }
    if (!db.children[currentUser]) {
        db.children[currentUser] = [];
    }

    const welcomeMessage = document.getElementById('welcome-message');
    const logoutBtn = document.getElementById('logout-btn');
    const childrenList = document.getElementById('children-list');
    const addChildForm = document.getElementById('add-child-form');

    // Tampilkan nama parent
    welcomeMessage.textContent = `Selamat Datang, ${currentUser}!`;

    // Fungsi untuk render daftar anak
    function renderChildren() {
        childrenList.innerHTML = ''; // Kosongkan daftar
        const parentChildren = db.children[currentUser];

        if (parentChildren.length === 0) {
            childrenList.innerHTML = '<li>Belum ada anak yang ditambahkan.</li>';
            return;
        }

        parentChildren.forEach(child => {
            const li = document.createElement('li');
            li.textContent = `${child.name} (Usia ${child.age})`;
            childrenList.appendChild(li);
        });
    }

    // Fungsi Logout
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });

    // Handle form tambah anak
    addChildForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const childNameInput = document.getElementById('child-name');
        const childAgeInput = document.getElementById('child-age');

        const newChild = {
            name: childNameInput.value.trim(),
            age: parseInt(childAgeInput.value, 10)
        };

        if (!newChild.name || !newChild.age) {
            alert('Nama dan usia anak harus diisi.');
            return;
        }

        // Tambahkan anak ke "database"
        db.children[currentUser].push(newChild);

        // Simpan perubahan ke localStorage
        localStorage.setItem('lms_db', JSON.stringify(db));

        // Render ulang daftar anak dan reset form
        renderChildren();
        addChildForm.reset();
    });

    // Render daftar anak saat halaman dimuat
    renderChildren();

    // --- Logika Pembuatan Game ---
    const createGameForm = document.getElementById('create-game-form');
    const gameTitleInput = document.getElementById('game-title-input');
    const gamePairsInput = document.getElementById('game-pairs-input');
    const createdGamesList = document.getElementById('created-games-list');

    // Inisialisasi data game jika belum ada
    if (!db.games) {
        db.games = {};
    }
    if (!db.games[currentUser]) {
        db.games[currentUser] = [];
    }

    // Fungsi untuk me-render daftar game
    function renderGames() {
        createdGamesList.innerHTML = ''; // Kosongkan daftar
        const parentGames = db.games[currentUser];

        if (parentGames.length === 0) {
            createdGamesList.innerHTML = '<li>Belum ada game yang dibuat.</li>';
            return;
        }

        parentGames.forEach(game => {
            const li = document.createElement('li');
            li.textContent = game.title;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.className = 'delete-game-btn';
            deleteBtn.addEventListener('click', () => deleteGame(game.id));

            li.appendChild(deleteBtn);
            createdGamesList.appendChild(li);
        });
    }

    // Fungsi untuk menghapus game
    function deleteGame(gameId) {
        // Hapus game dari array
        db.games[currentUser] = db.games[currentUser].filter(game => game.id !== gameId);
        // Simpan perubahan
        localStorage.setItem('lms_db', JSON.stringify(db));
        // Render ulang daftar
        renderGames();
    }

    // Handle form pembuatan game
    createGameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = gameTitleInput.value.trim();
        const pairsString = gamePairsInput.value.trim();

        // Pisahkan item, hapus spasi, dan saring item kosong
        const pairs = pairsString.split(',').map(item => item.trim()).filter(item => item !== '');

        if (!title || pairs.length < 2) {
            alert('Judul game harus diisi dan minimal harus ada 2 item untuk dicocokkan.');
            return;
        }

        const newGame = {
            id: Date.now(), // ID unik sederhana
            title: title,
            pairs: pairs,
            type: 'MATCHING_PAIRS' // Tipe game untuk masa depan
        };

        db.games[currentUser].push(newGame);
        localStorage.setItem('lms_db', JSON.stringify(db));

        renderGames();
        createGameForm.reset();
    });

    // Render daftar game saat halaman dimuat
    renderGames();
});
