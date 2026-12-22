const navmenuToggle = document.querySelector('.navmenu-toggle');
const navmenu = document.querySelector('.navmenu');
navmenuToggle.addEventListener('click', () => {
    navmenuToggle.classList.toggle('active');
    navmenu.classList.toggle('active');
});