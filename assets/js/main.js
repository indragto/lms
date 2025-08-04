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
});
