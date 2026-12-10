// HEADER DINÂMICO

const navBar = document.querySelector('#header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        navBar.classList.add('rolar');
    } else {
        navBar.classList.remove('rolar');
    }
});


// MENU MOBILE

const btnMenu = document.querySelector('#btn-menu-mob');
const menuMobile = document.querySelector('#menu-mobile');

// ABRIR E FECHAR MENU

btnMenu.addEventListener('click', () => {

    const menuAberto = menuMobile.classList.toggle('abrir');

    btnMenu.classList.toggle('ativo', menuAberto);

    btnMenu.setAttribute('aria-expanded', menuAberto);

    btnMenu.setAttribute(
        'aria-label',
        menuAberto ? 'Fechar menu' : 'Abrir menu'
    );

});


// FECHAR AO CLICAR NOS LINKS

const linksMenu = menuMobile.querySelectorAll('a');

linksMenu.forEach((link) => {

    link.addEventListener('click', () => {

        menuMobile.classList.remove('abrir');
        btnMenu.classList.remove('ativo');

        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.setAttribute('aria-label', 'Abrir menu');

    });

});


// FECHAR AO PRESSIONAR ESC

document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {

        menuMobile.classList.remove('abrir');
        btnMenu.classList.remove('ativo');

        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.setAttribute('aria-label', 'Abrir menu');

    }

});