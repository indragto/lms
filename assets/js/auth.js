document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    // Cek jika pengguna sudah "login", langsung arahkan ke dasbor
    if (sessionStorage.getItem('currentUser')) {
        window.location.href = 'parent-dashboard.html';
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const parentNameInput = document.getElementById('parent-name');
        const parentName = parentNameInput.value.trim();

        if (parentName === '') {
            alert('Nama tidak boleh kosong!');
            return;
        }

        // Dapatkan data dari localStorage atau buat objek baru jika tidak ada
        let db = JSON.parse(localStorage.getItem('lms_db'));
        if (!db) {
            db = {
                parents: {},
                children: {},
                games: {}
            };
        }

        // Cek apakah parent sudah ada. Jika tidak, buat baru.
        if (!db.parents[parentName]) {
            console.log(`Parent baru "${parentName}" dibuat.`);
            db.parents[parentName] = {
                name: parentName,
                createdAt: new Date().toISOString()
            };
        } else {
            console.log(`Parent "${parentName}" sudah ada.`);
        }

        // Simpan nama pengguna saat ini di sessionStorage untuk menandakan sesi login
        sessionStorage.setItem('currentUser', parentName);

        // Simpan kembali seluruh "database" ke localStorage
        localStorage.setItem('lms_db', JSON.stringify(db));

        // Arahkan ke dasbor orang tua
        window.location.href = 'parent-dashboard.html';
    });
});
