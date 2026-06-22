    const ADMIN_USER = 'Sebas admin';
    const ADMIN_PASS = 'sebas2808';
    function login() {
        const u = document.getElementById('usuario').value.trim();
        const p = document.getElementById('password').value.trim();
        if (u === ADMIN_USER && p === ADMIN_PASS) {
        sessionStorage.setItem('ns_admin', 'true');
        window.location.href = 'admin.html';
        } else {
        document.getElementById('error').classList.add('show');
    }
    }
    // Si ya está logueado, redirigir directo
    if (sessionStorage.getItem('ns_admin') === 'true') {
        window.location.href = 'admin.html';
    }