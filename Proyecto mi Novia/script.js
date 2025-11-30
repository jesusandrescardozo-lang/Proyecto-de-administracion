// Manejo del menú desplegable en móviles (opcional, para toggle)
const navMenu = document.querySelector('.nav-menu');
document.querySelector('.logo').addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Modales de Login y Register
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const closeBtns = document.querySelectorAll('.close');

loginBtn.onclick = () => loginModal.style.display = 'block';
registerBtn.onclick = () => registerModal.style.display = 'block';

closeBtns.forEach(btn => {
    btn.onclick = () => {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
    };
});

window.onclick = (event) => {
    if (event.target === loginModal) loginModal.style.display = 'none';
    if (event.target === registerModal) registerModal.style.display = 'none';
};

// Validación y simulación de envío de formularios
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    // Simulación: En producción, envía a backend (e.g., fetch('/login', {method: 'POST', body: JSON.stringify({email, password})}))
    alert(`Login simulado para ${email}`);
    loginModal.style.display = 'none';
});

document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    // Simulación: En producción, envía a backend
    alert(`Registro simulado para ${username}`);
    registerModal.style.display = 'none';
});

// Animación suave al navegar entre secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

