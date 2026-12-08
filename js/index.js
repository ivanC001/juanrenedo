//----------------------------------------------------------
// ---------------------- Menú móvil -----------------------
// Compatible con todas las páginas que usan .menu-button + nav
//----------------------------------------------------------

const menuButton = document.querySelector('.menu-button')
const menu = document.querySelector('header nav') || document.querySelector('nav')

if (menuButton && menu) {
    const setMenu = open => {
        menu.classList.toggle('menu-opened', open)
        menuButton.setAttribute('aria-expanded', String(open))
    }

    menuButton.addEventListener('click', () => {
        setMenu(!menu.classList.contains('menu-opened'))
    })

    menu.querySelectorAll('a, .cuadBtn, .cerrar-menu').forEach(item => {
        item.addEventListener('click', () => setMenu(false))
    })

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setMenu(false)
    })
}
