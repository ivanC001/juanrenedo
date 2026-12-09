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

//----------------------------------------------------------
// ---- Carruseles continuos (testimonios, beneficios) -----
// Duplica cada fila para que el desplazamiento sea infinito.
// Sin JS o con "movimiento reducido", las filas se desplazan a mano.
//----------------------------------------------------------

const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

document.querySelectorAll('.testimonialsContainer, .carrusel').forEach(contenedor => {
    if (reducirMovimiento) return
    contenedor.querySelectorAll('.testimonialGroup, .carrusel-fila').forEach(fila => {
        const originales = [...fila.children]
        originales.forEach(item => {
            const copia = item.cloneNode(true)
            copia.setAttribute('aria-hidden', 'true')
            fila.appendChild(copia)
        })
        fila.style.setProperty('--dur', (originales.length * 7) + 's')
    })
    contenedor.classList.add('animado')
})

//----------------------------------------------------------
// ---- Video de fondo del intro + "Activa el sonido" ------
// El video corre silenciado de fondo; el botón activa su audio
// desde el inicio y permite volver a silenciarlo.
//----------------------------------------------------------

const botonSonido = document.querySelector('.btn-sonido')
const presentacion = document.getElementById('video-presentacion')

if (botonSonido && presentacion) {
    const texto = botonSonido.querySelector('.btn-sonido-texto')
    const barra = botonSonido.querySelector('.btn-sonido-barra span')
    let escuchada = false

    const conSonido = () => !presentacion.muted && !presentacion.paused

    const actualizar = () => {
        botonSonido.setAttribute('aria-pressed', String(conSonido()))
        texto.textContent = conSonido() ? 'Silenciar presentación' : 'Activa el sonido'
    }

    botonSonido.addEventListener('click', () => {
        if (conSonido()) {
            presentacion.muted = true
        } else {
            if (!escuchada) {
                presentacion.currentTime = 0
                escuchada = true
            }
            presentacion.muted = false
            presentacion.play()
        }
        actualizar()
    })

    ;['play', 'pause', 'volumechange'].forEach(evento => presentacion.addEventListener(evento, actualizar))
    presentacion.addEventListener('timeupdate', () => {
        if (barra && presentacion.duration) {
            barra.style.width = (100 * presentacion.currentTime / presentacion.duration) + '%'
        }
    })
}
